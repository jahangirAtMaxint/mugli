const icons = {
  phone: (
    <svg viewBox="0 0 60 60" stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 26 Q10 12 30 12 Q50 12 50 26 L42 30 L38 24 L22 24 L18 30 Z" fill="#fff" />
      <rect x="16" y="30" width="28" height="20" rx="5" fill="#ffd93d" />
      <circle cx="30" cy="40" r="5" fill="#fff" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 60 60" stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round">
      <path d="M34 6 L14 34 H28 L24 54 L46 24 H32 Z" fill="#fff" />
    </svg>
  ),
  duck: (
    <svg viewBox="0 0 60 60" stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round">
      <ellipse cx="28" cy="42" rx="20" ry="12" fill="#ffd93d" />
      <circle cx="36" cy="24" r="11" fill="#ffd93d" />
      <path d="M46 23 L56 26 L46 29 Z" fill="#ff9f43" strokeWidth="3" />
      <circle cx="38" cy="21" r="1.8" fill="#1d1a2f" stroke="none" />
    </svg>
  ),
  stairs: (
    <svg viewBox="0 0 60 60" stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M6 50 H18 L42 16 H54" fill="none" />
      <path d="M6 50 H18 L42 16 H54 V24 H46 L22 56 H6 Z" fill="#fff" />
      <line x1="24" y1="44" x2="28" y2="44" />
      <line x1="32" y1="32" x2="36" y2="32" />
    </svg>
  ),
  socket: (
    <svg viewBox="0 0 60 60" stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <rect x="10" y="10" width="40" height="40" rx="8" fill="#fff" />
      <rect x="21" y="20" width="5" height="11" rx="1" fill="#1d1a2f" />
      <rect x="34" y="20" width="5" height="11" rx="1" fill="#1d1a2f" />
      <path d="M24 38 Q30 44 36 38" fill="none" />
    </svg>
  ),
};

export default function InventionCard({ name, aka, color, sticker, icon, text, confusion }) {
  return (
    <article className="card">
      {sticker && (
        <span className="sticker" style={{ background: sticker.color }}>
          {sticker.text}
        </span>
      )}
      <div className="icon" style={{ background: color }} aria-hidden="true">
        {icons[icon]}
      </div>
      <h3>{name}</h3>
      <div className="real">{aka}</div>
      <p>{text}</p>
      <div className="rating">Wizard confusion: {confusion}</div>
    </article>
  );
}
