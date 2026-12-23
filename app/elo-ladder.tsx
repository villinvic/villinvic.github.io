// Population snapshot from the Georges repository's example figure (Elo read off that figure).
const players: [name: string, character: string, elo: number][] = [
  ['Sltrash', 'falco', 1702], ['La LunawU', 'luigi', 1826], ['bobbyewPewU', 'marth', 1914], ['Kevin Maz', 'marth', 1934],
  ['Jeemwi', 'marth', 2116], ['Jeipainfenpud', 'marth', 2033], ['Lmwi', 'marth', 2034], ['Sqob', 'fox', 1928],
  ['bobsaint', 'fox', 1768], ['bobbyihevrier', 'marth', 2114], ['randoe', 'mario', 1752], ['Hackemwi', 'marth', 2067],
  ['Miboh bnem', 'luigi', 2036], ['Sl0ne', 'mario', 1695], ['bob', 'marth', 2183], ['MarioLul', 'luigi', 1961],
  ['bop', 'falcon', 2070], ['Soonh bnem', 'roy', 1786], ['bobbyipainko', 'marth', 2144], ['bz', 'marth', 2100],
  ['Bimboh bnem', 'luigi', 2008], ['Banana', 'luigi', 1631], ['daime', 'marth', 1866], ['Nickemwi', 'marth', 2134],
  ['Ma A', 'doc', 1762], ['boif', 'marth', 2143], ['bobbyge', 'marth', 2107], ['Sh bnem', 'luigi', 2033],
];

const ranked = [...players].sort((a, b) => b[2] - a[2]);
const W = 690, H = 216, LEFT = 40, TOP = 26, BOTTOM = 8, ICON = 20;
const MIN = 1500, MAX = 2200;
const pitch = (W - LEFT) / ranked.length;
const y = (elo: number) => TOP + ((MAX - elo) / (MAX - MIN)) * (H - TOP - BOTTOM);

export function EloLadder() {
  return (
    <figure className="elo-ladder">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Elo of the ${ranked.length} players in a Georges population, from ${ranked[0][2]} down to ${ranked[ranked.length - 1][2]}.`}>
        {[1600, 1800, 2000, 2200].map((tick) => (
          <g key={tick}>
            <line x1={LEFT} x2={W} y1={y(tick)} y2={y(tick)} className="elo-grid" />
            <text x={LEFT - 8} y={y(tick)} dy=".32em" textAnchor="end" className="elo-tick">{tick}</text>
          </g>
        ))}
        {ranked.map(([name, character, elo], rank) => {
          const x = LEFT + pitch * (rank + 0.5);
          return (
            <g key={name} className="elo-player">
              <title>{`#${rank + 1} ${name} · Elo ${elo}`}</title>
              <rect x={x - pitch / 2} y={0} width={pitch} height={H} fill="transparent" />
              <rect x={x - 3} y={y(elo)} width={6} height={H - BOTTOM - y(elo)} rx={3} className="elo-bar" />
              <rect x={x - 3} y={H - BOTTOM - 4} width={6} height={4} className="elo-bar" />
              <image href={`/projects/georges-icons/${character}.png`} x={x - ICON / 2} y={y(elo) - ICON - 3} width={ICON} height={ICON} />
            </g>
          );
        })}
      </svg>
      <figcaption>Elo ladder of one Georges population. Each bar is a player, topped by its main character.</figcaption>
    </figure>
  );
}
