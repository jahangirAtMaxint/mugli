/** Gold filigree line with a little star, used between sections. */
export default function Divider() {
  return (
    <svg className="divider" viewBox="0 0 760 40" aria-hidden="true">
      <defs>
        <linearGradient id="divider-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#d4a845" stopOpacity="0" />
          <stop offset="0.3" stopColor="#d4a845" />
          <stop offset="0.7" stopColor="#d4a845" />
          <stop offset="1" stopColor="#d4a845" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#divider-gold)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M20 20 H320" />
        <path d="M440 20 H740" />
        <path d="M110 26 H310" strokeWidth="0.8" />
        <path d="M450 26 H650" strokeWidth="0.8" />
      </g>
      <g fill="none" stroke="#d4a845" strokeWidth="1.5" strokeLinecap="round">
        <path d="M320 20 Q336 6 350 20 Q336 34 320 20" />
        <path d="M440 20 Q424 6 410 20 Q424 34 440 20" />
        <path d="M300 20 q10 -12 20 0" />
        <path d="M460 20 q-10 -12 -20 0" />
      </g>
      <path
        d="M380 4 L385 15 L396 20 L385 25 L380 36 L375 25 L364 20 L375 15 Z"
        fill="#f3d98b"
        stroke="#9c7424"
        strokeWidth="1"
      />
      <circle cx="356" cy="20" r="2.5" fill="#d4a845" />
      <circle cx="404" cy="20" r="2.5" fill="#d4a845" />
    </svg>
  );
}
