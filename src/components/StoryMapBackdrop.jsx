/**
 * Static cartography behind the road: organic contour lines and a patch of
 * water, with no survey grid so the sheet stays quiet. The contours are plain
 * concentric ellipses that an feTurbulence displacement bends into hand-drawn
 * terrain.
 */
const RINGS_A = [34, 66, 98, 130, 162, 194];
const RINGS_B = [28, 56, 84, 112, 140];

export default function StoryMapBackdrop() {
  return (
    <svg
      className="story__terrain"
      viewBox="0 0 520 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="story-terrain-warp" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.011 0.014"
            numOctaves="2"
            seed="7"
          />
          <feDisplacementMap in="SourceGraphic" scale="64" />
        </filter>
      </defs>

      <g filter="url(#story-terrain-warp)" fill="none">
        <ellipse cx="454" cy="560" rx="70" ry="44" fill="#c3d9e8" fillOpacity="0.55" stroke="rgba(26,22,20,0.16)" />
        <ellipse cx="454" cy="560" rx="50" ry="30" stroke="rgba(26,22,20,0.1)" />
        {RINGS_A.map((r) => (
          <ellipse key={`a${r}`} cx="410" cy="140" rx={r * 1.15} ry={r * 0.82} stroke="rgba(90,58,38,0.2)" />
        ))}
        {RINGS_B.map((r) => (
          <ellipse key={`b${r}`} cx="80" cy="470" rx={r * 1.1} ry={r * 0.78} stroke="rgba(90,58,38,0.2)" />
        ))}
      </g>
    </svg>
  );
}
