'use client';

import { useEffect, useRef } from 'react';
import { prefersStill } from './light-mode';

// Faint screens behind the hero where the agents play, each game on its own kind of display. It is a single small video,
// tilted in CSS, that melts into the section below. Slow devices keep the still picture.
// Browsers freeze for a moment when a video loops, so two players take turns: the next one waits, ready, on its first frame.
export function HeroFootage() {
  const wall = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = wall.current;
    if (!box || prefersStill()) return;
    const players = [...box.querySelectorAll('video')];
    let current = 0;
    let visible = false;
    const play = () => { players[current].play().catch(() => {}); };
    const prepare = () => { players[1 - current].preload = 'auto'; };
    const swap = () => {
      const done = players[current];
      current = 1 - current;
      if (visible) play();
      players[current].style.visibility = 'visible';
      done.style.visibility = 'hidden';
      done.currentTime = 0;
    };
    players.forEach((player) => player.addEventListener('ended', swap));
    // The second player loads only once the first one runs.
    players[0].addEventListener('playing', prepare, { once: true });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else players[current].pause();
    });
    observer.observe(box);
    return () => {
      observer.disconnect();
      players.forEach((player) => { player.pause(); player.removeEventListener('ended', swap); });
      players[0].removeEventListener('playing', prepare);
    };
  }, []);

  return (
    <div className="hero-footage" ref={wall} aria-hidden="true">
      <div className="hero-wall">
        <video src="/clips/hero-wall.mp4" poster="/clips/hero-wall.jpg" width="1360" height="800" muted playsInline preload="none" tabIndex={-1} />
        <video src="/clips/hero-wall.mp4" width="1360" height="800" muted playsInline preload="none" tabIndex={-1} />
      </div>
    </div>
  );
}
