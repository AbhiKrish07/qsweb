/** A desktop screen, shown whole on a laptop. */
export default function MacBook({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <span className="macbook">
      <span className="macbook-lid"><img src={src} alt={alt} loading="lazy" /></span>
      <span className="macbook-base" aria-hidden="true" />
    </span>
  );
}
