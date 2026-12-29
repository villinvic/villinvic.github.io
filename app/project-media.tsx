'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersStill } from './light-mode';

export type MediaItem = { src: string; full?: string; poster?: string; label?: string; caption?: string; image?: boolean };
export type Channel = { label: string; items: MediaItem[] };

// The visual of a project: clips play back to back while on screen, screenshots are browsed by hand.
// One tick per item sits under the visual; clicking the visual opens it large.
export function ProjectMedia({ channels, name, framed, active }: { channels: Channel[]; name: string; framed?: boolean; active: boolean }) {
  const [channel, setChannel] = useState(0);
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const ticks = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const { items } = channels[channel];
  const item = items[index];
  const itemName = (position: number) => items[position].label ?? `${channels[channel].label} ${position + 1}`;

  useEffect(() => {
    const player = video.current;
    // Slow devices and visitors who ask for reduced motion keep the still frame; clicking it still plays the clip.
    if (!player || !active || zoomed || prefersStill()) return;
    // Where several visuals can be open, only the one crossing a line near the middle of the screen plays.
    const wide = window.matchMedia('(min-width: 821px)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player.play().catch(() => {});
      else player.pause();
    }, { rootMargin: wide ? '0px' : '-45% 0px -55% 0px' });
    observer.observe(player);
    return () => { observer.disconnect(); player.pause(); };
  }, [active, channel, index, zoomed]);

  const setProgress = (value: number) => ticks.current?.style.setProperty('--progress', String(value));
  const goTo = (position: number) => { setProgress(0); setIndex(position); };
  const openZoom = () => { setZoomed(true); zoom.current?.showModal(); };

  return (
    <div className={`media${framed ? ' is-framed' : ''}`}>
      <button type="button" className="media-view" onClick={openZoom} aria-label={`Enlarge ${name}: ${itemName(index)}`}>
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.src} src={item.src} alt={item.label ?? ''} />
        ) : (
          <video
            ref={video}
            key={item.src}
            src={item.src}
            poster={item.poster}
            muted
            playsInline
            preload="none"
            onTimeUpdate={({ currentTarget }) => currentTarget.duration && setProgress(currentTarget.currentTime / currentTarget.duration)}
            onEnded={() => goTo((index + 1) % items.length)}
          />
        )}
      </button>
      <div className={`media-ticks${item.image ? ' is-still' : ''}`} ref={ticks} role="group" aria-label={`${name} media`}>
        {items.map((entry, position) => (
          <button
            type="button"
            key={entry.src}
            className={position === index ? 'is-active' : undefined}
            aria-pressed={position === index}
            aria-label={itemName(position)}
            title={itemName(position)}
            onClick={() => goTo(position)}
          />
        ))}
      </div>
      <div className="media-caption">
        {item.label && <p><span>{item.label}</span>{item.caption}</p>}
        {channels.length > 1 && (
          <div className="media-channels" role="group" aria-label={`${name} views`}>
            {channels.map((entry, position) => (
              <button
                type="button"
                key={entry.label}
                className={position === channel ? 'is-active' : undefined}
                aria-pressed={position === channel}
                onClick={() => { setChannel(position); goTo(0); }}
              >
                {entry.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <dialog className="media-zoom" ref={zoom} onClose={() => setZoomed(false)} onClick={() => zoom.current?.close()} aria-label={`${name}: ${itemName(index)}`}>
        {zoomed && (item.image
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={item.src} alt={item.label ?? ''} />
          : <video src={prefersStill() ? item.src : item.full ?? item.src} poster={item.poster} autoPlay muted loop playsInline />)}
      </dialog>
    </div>
  );
}
