/**
 * Leather-framed portrait — the hero's signature object.
 * Frame profile: solid saddle-leather border + cream mat + saddle stitching.
 * Falls back to a labelled placeholder at 4:5 until a photo is supplied.
 */
export default function PortraitCard({ src, srcSet, sizes, alt, tag }) {
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        <div className="portrait__mat">
          {src ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className="portrait__img"
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt={alt}
              width={1000}
              height={1250}
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          ) : (
            <div className="portrait__img portrait__img--empty" role="img" aria-label="Portrait placeholder">
              <span className="label">Portrait · 4:5</span>
            </div>
          )}
        </div>
        <span className="portrait__stitch" aria-hidden="true" />
      </div>

      {tag && (
        <figcaption className="portrait__tag">
          <span className="portrait__tag-top">{tag.top}</span>
          <span className="portrait__tag-bot">{tag.bottom}</span>
        </figcaption>
      )}
    </figure>
  );
}
