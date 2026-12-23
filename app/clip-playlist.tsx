'use client';

import { useEffect, useRef, useState } from 'react';

// Card backdrop: plays the clips back to back, muted, and loops over the whole list.
export function ClipPlaylist({ clips, poster, label }: { clips: string[]; poster?: string; label: string }) {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Visitors who ask for reduced motion get a still frame instead of moving video.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.current?.play().catch(() => {});
  }, [index]);

  return (
    <>
      <div className="clip-backdrop" aria-hidden="true">
        <video
          ref={video}
          key={clips[index]}
          src={clips[index]}
          poster={index === 0 ? poster : undefined}
          muted
          playsInline
          loop={clips.length === 1}
          preload="metadata"
          onEnded={() => setIndex((current) => (current + 1) % clips.length)}
        />
      </div>
      {clips.length > 1 && (
        <div className="clip-dots" role="group" aria-label={`${label} clips`}>
          {clips.map((clip, dot) => (
            <button
              type="button"
              key={clip}
              className={dot === index ? 'is-active' : undefined}
              onClick={() => setIndex(dot)}
              aria-label={`Play clip ${dot + 1}`}
              aria-current={dot === index}
            />
          ))}
        </div>
      )}
    </>
  );
}
