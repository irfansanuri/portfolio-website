/**
 * The map pin that travels the road.
 *
 * A filled espresso head with a cream location dot, a short stem, and a tip
 * that sits exactly on the road line. Placement is applied by the parent via
 * transform; the pin itself is a static, decorative SVG.
 */
export default function StoryPin() {
  return (
    <svg
      className="story__pin"
      viewBox="0 0 24 32"
      focusable="false"
      aria-hidden="true"
    >
      <path className="story__pin-stem" d="M12 19.5 V 27" />
      <circle className="story__pin-tip" cx="12" cy="28.4" r="1.8" />
      <circle className="story__pin-head" cx="12" cy="10.5" r="8.5" />
      <circle className="story__pin-dot" cx="12" cy="10.5" r="2.7" />
    </svg>
  );
}
