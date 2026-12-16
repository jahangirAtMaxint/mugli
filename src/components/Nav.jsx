import './Nav.css';

const links = [
  { href: '#inventions', label: 'Inventions' },
  { href: '#quiz', label: 'Muggle Test' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#join', label: 'Join' },
];

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap">
        <a href="#top" className="logo">
          🦆 <span className="badge">Mugli</span>
        </a>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#join" className="btn pink btn-small">
          Join Free*
        </a>
      </div>
    </nav>
  );
}
