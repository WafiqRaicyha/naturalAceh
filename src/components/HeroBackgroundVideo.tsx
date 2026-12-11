"use client";

import { useEffect, useState } from "react";

interface HeroBackgroundVideoProps {
  videoId?: string;
}

export default function HeroBackgroundVideo({
  videoId = "T5nupVYYQ5o",
}: HeroBackgroundVideoProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncWithReducedMotion = () => {
      setPrefersReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        setIframeLoaded(false);
      }
    };

    syncWithReducedMotion();
    motionQuery.addEventListener("change", syncWithReducedMotion);

    return () => {
      motionQuery.removeEventListener("change", syncWithReducedMotion);
    };
  }, []);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0`;

  return (
    /* Full-bleed background container strictly clipped to Hero bounds */
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 isolate overflow-hidden bg-[#1B4332] [clip-path:inset(0)]"
    >
      {/* Static fallback thumbnail always present behind iframe / when reduced motion is active */}
      <img
        src={thumbSrc}
        alt=""
        onError={() =>
          setThumbSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)
        }
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-center"
      />

      {/* Privacy-enhanced muted YouTube embed scaled for full-bleed cover without black bars */}
      {!prefersReducedMotion && (
        <iframe
          src={embedUrl}
          title="Natural Aceh hero background video"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setIframeLoaded(true)}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className={`pointer-events-none absolute top-1/2 left-1/2 z-[2] h-[max(100%,56.25vw)] w-[max(100%,177.78svh)] -translate-x-1/2 -translate-y-1/2 scale-[1.12] border-0 transition-opacity duration-700 ${
            iframeLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Forest Green WCAG 2.2 AA contrast overlay */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#1B4332]/85 via-[#1B4332]/55 to-[#1B4332]/40" />
    </div>
  );
}
