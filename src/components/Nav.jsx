import './Nav.css';

const links = [
  { href: '#inventions', label: 'Inventions' },
  { href: '#quiz', label: 'Muggle Test' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#join', label: 'Join' },
];

/** Original Mugli crest: a burgundy shield with a gold rubber duck and a star. */
export function Crest({ className = 'crest' }) {
  return (
    <svg className={className} viewBox="0 0 48 56" aria-hidden="true">
      <path
        d="M24 2 L44 8 V26 C44 40 35 49 24 54 C13 49 4 40 4 26 V8 Z"
        fill="#7a1f2b"
        stroke="#d4a845"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M24 7 L39 11.5 V26 C39 37 32 44.5 24 48.5 C16 44.5 9 37 9 26 V11.5 Z" fill="none" stroke="#f3d98b" strokeWidth="0.8" opacity=".7" />
      <g fill="#f3d98b">
        <ellipse cx="22" cy="34" rx="10" ry="6" />
        <circle cx="27" cy="25" r="5.5" />
        <path d="M32 24 L37 25.5 L32 27 Z" fill="#e2a64a" />
      </g>
      <circle cx="28.5" cy="23.8" r="1" fill="#4a0f18" />
      <path d="M15 14 l1.2 2.6 2.6 1.2 -2.6 1.2 -1.2 2.6 -1.2 -2.6 -2.6 -1.2 2.6 -1.2 z" fill="#f3d98b" />
    </svg>
  );
}

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap">
        <a href="#top" className="logo">
          <Crest />
          <span className="logo-text">
            Mugli
            <small>School of Mundane Wonders</small>
          </span>
        </a>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#join" className="btn btn-small">
          Join Free*
        </a>
      </div>
    </nav>
  );
}
