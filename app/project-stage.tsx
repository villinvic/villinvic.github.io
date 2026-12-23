'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export type Channel = { label: string; clips?: string[]; images?: { src: string; alt: string }[] };

// The visual of a project card: a fixed-size stage, with its controls in a bar under it.
// Children (the project details) are laid over the visual while it is hovered.
// Clips play back to back. Screenshots are browsed by hand and open full size on click.
export function ProjectStage({ channels, poster, label, children }: { channels: Channel[]; poster?: string; label: string; children?: ReactNode }) {
  const [channel, setChannel] = useState(0);
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const { clips, images } = channels[channel];
  const count = clips?.length ?? images?.length ?? 0;

  useEffect(() => {
    // Visitors who ask for reduced motion get a still frame instead of moving video.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (clips) video.current?.play().catch(() => {});
  }, [channel, index, clips]);

  return (
    <>
      <div className="stage-view">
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
          <button type="button" className="stage-shot" onClick={() => zoom.current?.showModal()} aria-label={`Enlarge: ${images[index].alt}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={images[index].src} src={images[index].src} alt={images[index].alt} />
          </button>
        )}
      </div>
      {children}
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
        {images && <button type="button" className="stage-enlarge" onClick={() => zoom.current?.showModal()}>Enlarge ⤢</button>}
        {count > 1 && (
          <div className="stage-pager">
            <button type="button" onClick={() => setIndex((current) => (current - 1 + count) % count)} aria-label="Previous">←</button>
            <span>{index + 1} / {count}</span>
            <button type="button" onClick={() => setIndex((current) => (current + 1) % count)} aria-label="Next">→</button>
          </div>
        )}
      </div>
      {images && (
        <dialog className="stage-zoom" ref={zoom} onClick={() => zoom.current?.close()} aria-label={images[index].alt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[index].src} alt={images[index].alt} />
        </dialog>
      )}
    </>
  );
}
