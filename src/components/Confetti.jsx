import { useEffect, useMemo } from 'react';

const COLORS = ['#ffd93d', '#ff6b9d', '#4d96ff', '#6bcb77', '#9b5de5', '#ff9f43'];
const MAX_DURATION_MS = 3600;
const MAX_DELAY_MS = 300;

/** One burst of falling cartoon confetti. Removes itself when finished. */
export default function Confetti({ id, count, onDone }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        round: Math.random() > 0.6,
        drift: (Math.random() - 0.5) * 300,
        rot: (Math.random() - 0.5) * 1440,
        dur: 1800 + Math.random() * 1800,
        delay: Math.random() * MAX_DELAY_MS,
      })),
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
          className="confetti"
          style={{
            left: `${p.left}vw`,
            background: p.color,
            borderRadius: p.round ? '50%' : '3px',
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
