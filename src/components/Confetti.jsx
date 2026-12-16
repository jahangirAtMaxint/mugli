import { useEffect, useMemo } from 'react';

// Gold, burgundy, moonlight and a hint of night-sky blue.
const COLORS = ['#f3d98b', '#d4a845', '#9a2c3b', '#f4ead2', '#7a1f2b', '#8fb3ff', '#e2bb5c'];
const SHAPES = ['star', 'star', 'round', 'ribbon'];
const MAX_DURATION_MS = 3600;
const MAX_DELAY_MS = 300;

/** One burst of falling gold stars and ribbons. Removes itself when finished. */
export default function Confetti({ id, count, onDone }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const color = COLORS[i % COLORS.length];
        const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        return {
          left: Math.random() * 100,
          color,
          shape,
          glow: color === '#f3d98b' || color === '#d4a845',
          drift: (Math.random() - 0.5) * 300,
          rot: (Math.random() - 0.5) * 1440,
          dur: 1800 + Math.random() * 1800,
          delay: Math.random() * MAX_DELAY_MS,
        };
      }),
    [count]
  );

  useEffect(() => {
    const t = setTimeout(() => onDone(id), MAX_DURATION_MS + MAX_DELAY_MS + 100);
    return () => clearTimeout(t);
  }, [id, onDone]);

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`confetti ${p.shape}${p.glow ? ' glow' : ''}`}
          style={{
            left: `${p.left}vw`,
            background: p.color,
            animationDuration: `${p.dur}ms`,
            animationDelay: `${p.delay}ms`,
            '--drift': `${p.drift}px`,
            '--rot': `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}
