import { useMemo } from 'react';
import './NightSky.css';

/** Small seeded random generator so the sky looks the same on every load. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const CANDLES = [
  { left: 6, top: 14, h: 64, dur: 7, delay: 0 },
  { left: 18, top: 6, h: 50, dur: 8.5, delay: -2, desktopOnly: true },
  { left: 31, top: 20, h: 72, dur: 6.5, delay: -4 },
  { left: 47, top: 8, h: 56, dur: 9, delay: -1, desktopOnly: true },
  { left: 62, top: 17, h: 66, dur: 7.5, delay: -3 },
  { left: 76, top: 5, h: 48, dur: 8, delay: -5, desktopOnly: true },
  { left: 89, top: 15, h: 60, dur: 6.8, delay: -2.5 },
  { left: 11, top: 52, h: 46, dur: 9.5, delay: -6, desktopOnly: true },
  { left: 93, top: 48, h: 52, dur: 8.2, delay: -1.5 },
];

/**
 * Fixed background layer: a starry midnight sky with a moon, the odd shooting
 * star and softly bobbing candles. Purely decorative and behind all content.
 */
export default function NightSky() {
  const stars = useMemo(() => {
    const rand = seeded(42);
    return Array.from({ length: 110 }, () => ({
      left: rand() * 100,
      top: rand() * 100,
      size: rand() < 0.85 ? 1 + rand() * 1.6 : 2.6 + rand() * 1.4,
      dur: 2 + rand() * 4,
      delay: -rand() * 6,
    }));
  }, []);

  return (
    <div className="night-sky" aria-hidden="true">
      <div className="nebula" />
      <div className="moon" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="sky-star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      <span className="shooting-star" />
      <span className="shooting-star late" />
      {CANDLES.map((c, i) => (
        <div
          key={i}
          className={c.desktopOnly ? 'candle desktop-only' : 'candle'}
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            '--h': `${c.h}px`,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <span className="candle-glow" />
          <span className="flame" style={{ animationDelay: `${c.delay / 3}s` }} />
          <span className="wax" />
        </div>
      ))}
    </div>
  );
}
