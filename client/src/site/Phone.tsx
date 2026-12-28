/** Screenshots taken on a phone. These are shown whole, inside the phone. */
export const isPhone = (src: string) => /capture-(home|context|stuff)|tivex-(bots|home)|wrenote-(phone|coach)|reel-poster/.test(src);

/** Screens saved without a status bar get one, so the island does not sit on their words. */
const barFor = (src: string) => (/tivex-/.test(src) ? "#f1f2ea" : /wrenote-/.test(src) ? "#fbfae6" : undefined);

export default function Phone({ src, alt = "" }: { src: string; alt?: string }) {
  const bar = barFor(src);
  return (
    <span className={/reel-poster/.test(src) ? "iphone is-reel" : "iphone"}>
      <span className="iphone-screen" style={{ background: bar }}>
        {bar && <span className="iphone-bar" />}
        <img src={src} alt={alt} loading="lazy" />
      </span>
    </span>
  );
}
