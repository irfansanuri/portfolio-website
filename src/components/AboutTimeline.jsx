import { useCallback, useEffect, useRef, useState } from "react";

import { aboutTimeline } from "@/src/data/aboutTimeline";
import StoryPin from "@/src/components/StoryPin";
import StoryMapBackdrop from "@/src/components/StoryMapBackdrop";

/* Checkpoint x (% of the map sheet) and which side its card sits on. The road
   is drawn through these, so alternating them is what makes the S-curve. */
const CHECKPOINTS = [
  { x: 22, side: "right" },
  { x: 76, side: "left" },
  { x: 26, side: "right" },
  { x: 74, side: "left" },
  { x: 34, side: "right" },
];

/**
 * Road geometry: a cubic through each checkpoint pair. Control points sit 45%
 * of the way down each segment, which keeps the tangent vertical at every
 * checkpoint — that is what turns the alternating x positions into a smooth
 * S-curve instead of a straight cut across.
 */
function buildRoadPath(points) {
  const first = points[0];

  // Dot to dot: a stub hanging above the first checkpoint reads as a broken
  // line rather than a road.
  let d = `M ${first.x} ${first.y}`;

  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const dy = b.y - a.y;
    d += ` C ${a.x} ${a.y + dy * 0.45} ${b.x} ${b.y - dy * 0.45} ${b.x} ${b.y}`;
  }

  return d;
}

/**
 * Arc length of the road closest to a point.
 *
 * SVG paths have no "length at this coordinate" API, so each checkpoint is
 * matched to the nearest sampled point on the curve.
 */
function lengthAtPoint(path, target) {
  const total = path.getTotalLength();
  const samples = 700;
  let best = 0;
  let bestDistance = Infinity;

  for (let i = 0; i <= samples; i += 1) {
    const length = (total * i) / samples;
    const point = path.getPointAtLength(length);
    const dx = point.x - target.x;
    const dy = point.y - target.y;
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = length;
    }
  }

  return best;
}

/**
 * Scroll-driven storytelling for the About section.
 *
 * The whole journey lives in a single sticky, full-viewport grid: a standalone
 * ABOUT title and vertically-centred chapter on the left, a continuous map on
 * the right. A spacer below the grid provides the runway — the pin and the road
 * reveal are scrubbed directly from scroll progress, so they track every pixel
 * rather than jumping at checkpoints. The active chapter is derived from the
 * same progress, crossfading as the pin passes each milestone.
 */
export default function AboutTimeline() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [road, setRoad] = useState(null);

  const storyRef = useRef(null);
  const mapRef = useRef(null);
  const spacerRef = useRef(null);
  const basePathRef = useRef(null);
  const progressPathRef = useRef(null);
  const pinRef = useRef(null);
  const dotRefs = useRef([]);

  const stopLengths = useRef([]);
  const fractions = useRef([]);
  const totalLength = useRef(0);
  const activeRef = useRef(0);
  const stagedRef = useRef(false);
  const sectionTopRef = useRef(0);
  const runwayRef = useRef(0);

  const registerDot = useCallback(
    (index) => (node) => {
      dotRefs.current[index] = node;
    },
    []
  );

  useEffect(() => {
    setReady(true);
  }, []);

  /* Imperative — this runs on every scroll frame, so it must not go through
     React state. */
  const paint = useCallback((length) => {
    const path = basePathRef.current;
    const pin = pinRef.current;
    if (!path || !pin) return;

    const point = path.getPointAtLength(length);
    pin.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;

    if (progressPathRef.current) {
      progressPathRef.current.style.strokeDashoffset = `${
        totalLength.current - length
      }`;
    }
  }, []);

  /* Map scroll position -> arc length + active milestone, continuously. */
  const applyScroll = useCallback(() => {
    if (!stagedRef.current || !runwayRef.current) return;

    const progress = Math.min(
      Math.max((window.scrollY - sectionTopRef.current) / runwayRef.current, 0),
      1
    );
    paint(progress * totalLength.current);
    storyRef.current?.style.setProperty("--p", progress.toFixed(4));

    let next = 0;
    for (let i = 0; i < fractions.current.length; i += 1) {
      if (progress >= fractions.current[i] - 1e-6) next = i;
    }
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  }, [paint]);

  /* Measure checkpoint dots and build the road. Re-runs on resize. */
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return undefined;

    let frame = 0;
    const measure = () => {
      const mapRect = map.getBoundingClientRect();
      if (!mapRect.width || !mapRect.height) return;

      const points = [];
      dotRefs.current.forEach((dot) => {
        if (!dot) return;
        const rect = dot.getBoundingClientRect();
        points.push({
          x: rect.left - mapRect.left + rect.width / 2,
          y: rect.top - mapRect.top + rect.height / 2,
        });
      });
      if (points.length < 2) return;

      setRoad({
        d: buildRoadPath(points),
        width: mapRect.width,
        height: mapRect.height,
      });
    };

    measure();
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(map);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  /* Once the path exists: fractions + cached geometry + initial paint. */
  useEffect(() => {
    const path = basePathRef.current;
    const map = mapRef.current;
    const spacer = spacerRef.current;
    const section = storyRef.current?.closest(".about-story");
    if (!path || !map || !spacer || !section || !road) return;

    totalLength.current = path.getTotalLength();
    if (progressPathRef.current) {
      progressPathRef.current.style.strokeDasharray = `${totalLength.current}`;
    }

    const mapRect = map.getBoundingClientRect();
    const lengths = [];
    dotRefs.current.forEach((dot) => {
      if (!dot) return;
      const rect = dot.getBoundingClientRect();
      lengths.push(
        lengthAtPoint(path, {
          x: rect.left - mapRect.left + rect.width / 2,
          y: rect.top - mapRect.top + rect.height / 2,
        })
      );
    });

    stopLengths.current = lengths;
    fractions.current = lengths.map((l) =>
      totalLength.current ? l / totalLength.current : 0
    );

    sectionTopRef.current = section.getBoundingClientRect().top + window.scrollY;
    runwayRef.current = spacer.offsetHeight;

    stagedRef.current = true;
    setPlaced(true);
    applyScroll();
  }, [road, paint, applyScroll]);

  /* Drive the pin continuously from scroll position. */
  useEffect(() => {
    window.addEventListener("scroll", applyScroll, { passive: true });
    window.addEventListener("resize", applyScroll, { passive: true });
    applyScroll();
    return () => {
      window.removeEventListener("scroll", applyScroll);
      window.removeEventListener("resize", applyScroll);
    };
  }, [applyScroll]);

  const total = aboutTimeline.length;
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <>
      <div
        className="story"
        ref={storyRef}
        data-ready={ready ? "true" : undefined}
      >
        <div className="container story__frame">
          <header className="story__head">
            <div className="story__head-main">
              <p className="label story__eyebrow">
                <span className="hero__dot" aria-hidden="true" />
                <span>The journey so far</span>
              </p>
              <h2 className="story__masthead" id="about-title">
                About
              </h2>
            </div>
            <p className="story__counter" aria-hidden="true">
              <span className="story__counter-now">{pad(active + 1)}</span>
              <span className="story__counter-total"> / {pad(total)}</span>
              <span className="story__counter-range label">
                {aboutTimeline[0].year} → {aboutTimeline[total - 1].year}
              </span>
            </p>
            <span className="story__rule" aria-hidden="true">
              <span className="story__rule-fill" />
            </span>
          </header>

          <div className="story__panel">
            <div className="story__stack">
              {aboutTimeline.map((milestone, index) => {
                const isActive = index === active;
                return (
                  <article
                    key={milestone.id}
                    className={`story__chapter ${
                      isActive ? "is-active" : ""
                    }`.trim()}
                    aria-labelledby={`${milestone.id}-title`}
                    aria-hidden={ready && !isActive ? "true" : undefined}
                  >
                    <p className="story__kicker">
                      <span className="story__year">{milestone.year}</span>
                      <span className="story__kicker-label">
                        {milestone.kicker}
                      </span>
                    </p>
                    <h3 className="story__title" id={`${milestone.id}-title`}>
                      {milestone.title}
                    </h3>
                    <div className="story__body">
                      {milestone.body.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>
                    <ul className="story__tags">
                      {milestone.tags.map((tag) => (
                        <li className="chip" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="story__map">
            <div className="story__sheet" ref={mapRef}>
              <StoryMapBackdrop />
              <p className="label story__sheet-cap story__sheet-cap--tl">
                Fig. 01 — Route
              </p>
              <span className="story__compass" aria-hidden="true">
                <svg viewBox="0 0 40 40" focusable="false">
                  <circle cx="20" cy="22" r="14" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M20 8 L24 22 L20 36 L16 22 Z" fill="currentColor" opacity="0.18" />
                  <path d="M20 8 L24 22 L16 22 Z" fill="currentColor" />
                </svg>
                <span>N</span>
              </span>
              <p className="label story__sheet-cap story__sheet-cap--bl">
                1 stop ≈ 1 chapter
              </p>

              {road && (
                <svg
                  className="story__road"
                  width={road.width}
                  height={road.height}
                  viewBox={`0 0 ${road.width} ${road.height}`}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path className="story__road-edge" d={road.d} />
                  <path className="story__road-bed" d={road.d} />
                  <path ref={basePathRef} className="story__road-base" d={road.d} />
                  <path
                    ref={progressPathRef}
                    className="story__road-progress"
                    d={road.d}
                  />
                </svg>
              )}

              <ol className="story__track">
                {aboutTimeline.map((milestone, index) => (
                  <li
                    key={milestone.id}
                    className={`story__step ${
                      index === active ? "is-active" : ""
                    } ${index < active ? "is-passed" : ""}`.trim()}
                    data-side={CHECKPOINTS[index].side}
                    style={{ "--cx": `${CHECKPOINTS[index].x}%` }}
                  >
                    <span className="story__link" aria-hidden="true" />
                    <span
                      className="story__checkpoint"
                      ref={registerDot(index)}
                      aria-hidden="true"
                    />
                    <div className="story__card">
                      <span className="story__card-year">{milestone.year}</span>
                      <span className="story__card-title">{milestone.title}</span>
                    </div>
                  </li>
                ))}
              </ol>

              <div
                ref={pinRef}
                className={`story__pin-wrap ${placed ? "is-placed" : ""}`.trim()}
                aria-hidden="true"
              >
                <StoryPin />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="story__spacer" ref={spacerRef} aria-hidden="true" />
    </>
  );
}
