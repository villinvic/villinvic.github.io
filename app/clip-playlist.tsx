'use client';

import { useEffect, useRef, useState } from 'react';

const STILL_SECONDS = 5;

// Card backdrop: plays the clips back to back, muted, then shows the stills, and loops.
export function ClipPlaylist({ clips, stills = [], poster, label }: { clips: string[]; stills?: string[]; poster?: string; label: string }) {
  const slides = [...clips, ...stills];
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const isStill = index >= clips.length;
  const count = slides.length;

  useEffect(() => {
    // Visitors who ask for reduced motion get a still frame and no automatic changes.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!isStill) {
      video.current?.play().catch(() => {});
      return;
    }
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), STILL_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [index, isStill, count]);

  return (
    <div className="clip-backdrop">
      {isStill ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="clip-still" key={slides[index]} src={slides[index]} alt="" />
      ) : (
        <video
          aria-hidden="true"
          ref={video}
          key={slides[index]}
          src={slides[index]}
          poster={index === 0 ? poster : undefined}
          muted
          playsInline
          loop={count === 1}
          preload="metadata"
          onEnded={() => setIndex((current) => (current + 1) % count)}
        />
      )}
      {count > 1 && (
        <div className="clip-dots" role="group" aria-label={`${label} clips and screenshots`}>
          {slides.map((slide, dot) => (
            <button
              type="button"
              key={slide}
              className={dot === index ? 'is-active' : undefined}
              onClick={() => setIndex(dot)}
              aria-label={`Show ${dot < clips.length ? 'clip' : 'screenshot'} ${dot < clips.length ? dot + 1 : dot - clips.length + 1}`}
              aria-current={dot === index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
