/** The product mascots, standing about on a page the way they do on the home island. */
export default function Crew({ names, className = "" }: { names: string[]; className?: string }) {
  return (
    <div className={`crew ${className}`.trim()} aria-hidden="true">
      {names.map((name, i) => (
        <img key={name} src={`/assets/mascots/${name}.svg`} alt="" loading="lazy" draggable={false} style={{ animationDelay: `${i * -0.7}s` }} />
      ))}
    </div>
  );
}
