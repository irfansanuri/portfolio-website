import { site } from "@/src/data/site";

/**
 * The traveller: a round portrait avatar on a map-pin tail. The parent places
 * the wrapper at the road point; the tail tip sits exactly on the line.
 */
export default function StoryPin() {
  const { portrait } = site.hero;
  return (
    <span className="story__pin" aria-hidden="true">
      <span className="story__pin-pulse" />
      <span className="story__pin-body">
        <span
          className="story__avatar"
          style={{ backgroundImage: `url(${portrait.srcSet ? "/portrait-640.jpg" : portrait.src})` }}
        />
      </span>
    </span>
  );
}
