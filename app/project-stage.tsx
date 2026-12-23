'use client';

import { useEffect, useRef, useState } from 'react';

export type Channel = { label: string; clips?: string[]; images?: { src: string; alt: string }[] };

// The visual stage of a project card. Clips play back to back; screenshots are shown one at a time, large.
export function ProjectStage({ channels, poster, label }: { channels: Channel[]; poster?: string; label: string }) {
  const [channel, setChannel] = useState(0);
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const { clips, images } = channels[channel];
  const count = clips?.length ?? images?.length ?? 0;

  useEffect(() => {
    // Visitors who ask for reduced motion get a still frame and no automatic changes.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (clips) video.current?.play().catch(() => {});
  }, [channel, index, clips]);

  return (
    <>
      <div className={`stage-media${images ? ' is-shots' : ''}`}>
        {clips && (
          <video
            aria-label={`${label} clip ${index + 1} of ${count}`}
            ref={video}
            key={clips[index]}
            src={clips[index]}
            poster={index === 0 ? poster : undefined}
            muted
            playsInline
            loop={count === 1}
            preload="metadata"
            onEnded={() => setIndex((current) => (current + 1) % count)}
          />
        )}
        {images && (
          <a className="stage-shot" href={images[index].src} target="_blank" rel="noreferrer" title="Open full size">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={images[index].src} src={images[index].src} alt={images[index].alt} />
          </a>
        )}
      </div>
      <div className="stage-controls">
        {channels.length > 1 && (
          <div className="stage-channels" role="group" aria-label={`${label} media`}>
            {channels.map((item, position) => (
              <button
                type="button"
                key={item.label}
                className={position === channel ? 'is-active' : undefined}
                aria-pressed={position === channel}
                onClick={() => { setChannel(position); setIndex(0); }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        {count > 1 && (
          <div className="stage-dots" role="group" aria-label={`${channels[channel].label} items`}>
            {Array.from({ length: count }, (_, dot) => (
              <button
                type="button"
                key={dot}
                className={dot === index ? 'is-active' : undefined}
                onClick={() => setIndex(dot)}
                aria-label={`Show item ${dot + 1}`}
                aria-current={dot === index}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
