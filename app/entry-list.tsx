'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ProjectMedia, type MediaItem } from './project-media';

export type Entry = {
  name: string;
  // The year first, then the venue or status.
  meta: string[];
  highlight?: string;
  description?: string;
  details?: string;
  steps?: string[];
  links: { label: string; href: string; download?: boolean }[];
  // What slides in on the right: an abstract, clips and screenshots, or a chart.
  abstract?: string;
  clips?: MediaItem[];
  // Clips showing a console next to a dashboard: phones only get the console half.
  framed?: boolean;
  shots?: { src: string; alt: string }[];
  chart?: ReactNode;
  chartLabel?: string;
};

const SWITCH_MS = 110;
const LEAVE_MS = 220;
const isWide = () => window.matchMedia('(min-width: 821px)').matches;

const cueOf = ({ abstract, chartLabel, clips, shots }: Entry) =>
  abstract ? 'Abstract' : chartLabel ?? [clips && `${clips.length} clips`, shots && `${shots.length} screens`].filter(Boolean).join(' · ');

// The one list used for papers and projects. On wide screens, pointing at a row slides its extra in on the right,
// level with the row; the extra belongs to the row, so moving onto it keeps it open. Elsewhere a tap unfolds it.
export function EntryList({ entries }: { entries: Entry[] }) {
  const [open, setOpen] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Level the extra with its row, without leaving the list.
  const place = (row: HTMLElement) => {
    const aside = row.querySelector<HTMLElement>('.entry-aside');
    if (!aside || !list.current) return;
    const middle = row.offsetTop + row.offsetHeight / 2 - aside.offsetHeight / 2;
    const top = Math.max(0, Math.min(middle, list.current.offsetHeight - aside.offsetHeight));
    aside.style.setProperty('--top', `${Math.round(top)}px`);
  };
  const load = (name: string) => setLoaded((names) => (names.includes(name) ? names : [...names, name]));
  const show = (name: string, row: HTMLElement) => {
    load(name);
    place(row);
    setOpen([name]);
  };
  const enter = (name: string, row: HTMLElement) => {
    clearTimeout(timer.current);
    if (!isWide() || open.includes(name)) return;
    // A short delay when another one is open, so crossing a row on the way does not switch.
    timer.current = window.setTimeout(() => show(name, row), open.length ? SWITCH_MS : 40);
  };
  const leave = () => {
    clearTimeout(timer.current);
    if (isWide()) timer.current = window.setTimeout(() => setOpen([]), LEAVE_MS);
  };
  const toggle = (name: string, row: HTMLElement) => {
    if (isWide()) { show(name, row); return; }
    load(name);
    setOpen((names) => (names.includes(name) ? names.filter((entry) => entry !== name) : [...names, name]));
  };

  return (
    <div
      className={`entry-list${open.length ? ' has-open' : ''}`}
      ref={list}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') leave(); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) leave(); }}
    >
      {entries.map((entry) => {
        const { name, links } = entry;
        const channels = [
          ...(entry.clips ? [{ label: 'Gameplay', items: entry.clips }] : []),
          ...(entry.shots ? [{ label: 'Interface', items: entry.shots.map(({ src, alt }) => ({ src, label: alt, image: true })) }] : []),
        ];
        const cue = cueOf(entry);
        const isOpen = open.includes(name);
        return (
          <article
            className={`entry${isOpen ? ' is-open' : ''}`}
            key={name}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') enter(name, event.currentTarget); }}
            onFocus={(event) => { if (event.target.matches(':focus-visible')) enter(name, event.currentTarget); }}
          >
            <div className="entry-text">
              <h3>{links[0] ? <a href={links[0].href}>{name}</a> : name}</h3>
              <p className="entry-meta">
                {entry.meta.join(' · ')}
                {entry.highlight && <> · <strong>{entry.highlight}</strong></>}
              </p>
              {entry.description && <p className="entry-description">{entry.description}</p>}
              {(links.length > 0 || cue) && (
                <div className="entry-links">
                  {links.map(({ label, href, download }) => (
                    <a href={href} download={download} key={href}>{label} <span aria-hidden="true">{download ? '↓' : '↗'}</span></a>
                  ))}
                  {cue && (
                    <button
                      type="button"
                      className="entry-cue"
                      aria-expanded={isOpen}
                      onClick={(event) => toggle(name, event.currentTarget.closest('article')!)}
                    >
                      {cue}
                    </button>
                  )}
                </div>
              )}
              {(entry.details || entry.steps) && (
                <details className="entry-details">
                  <summary>Details</summary>
                  {entry.details && <p>{entry.details}</p>}
                  {entry.steps && <ol>{entry.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
                </details>
              )}
            </div>
            {cue && (
              <div className="entry-aside" inert={!isOpen}>
                <div>
                  {entry.abstract && <p className="entry-abstract"><span>Abstract</span>{entry.abstract}</p>}
                  {channels.length > 0 && loaded.includes(name) && <ProjectMedia channels={channels} name={name} framed={entry.framed} active={isOpen} />}
                  {entry.chart}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
