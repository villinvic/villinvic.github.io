'use client';

import { useState } from 'react';

// Plays the clips back to back, muted, and loops over the whole list.
export function ClipPlaylist({ clips, poster, label }: { clips: string[]; poster?: string; label: string }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="clip-carousel" role="group" aria-label={`${label} clips`}>
      <div className="clip-frame">
        <video
          key={clips[index]}
          src={clips[index]}
          poster={index === 0 ? poster : undefined}
          autoPlay
          muted
          playsInline
          loop={clips.length === 1}
          preload="metadata"
          onEnded={() => setIndex((current) => (current + 1) % clips.length)}
          aria-label={`${label} clip ${index + 1} of ${clips.length}`}
        />
      </div>
      {clips.length > 1 && (
        <div className="clip-dots">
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
    </div>
  );
}
