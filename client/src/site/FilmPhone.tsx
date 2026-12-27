import { useEffect, useRef } from "react";

/** A film on a phone turned sideways. It plays while it is on screen. */
export default function FilmPhone({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.4 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <span className="filmphone">
      <span className="filmphone-screen">
        <video ref={video} src={src} poster={poster} muted loop playsInline controls preload="none" aria-label={label} />
      </span>
    </span>
  );
}
