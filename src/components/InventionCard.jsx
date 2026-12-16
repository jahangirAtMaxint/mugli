// Engraved gold line-art icons that sit inside a round medallion.
const G = '#f3d98b';

const icons = {
  phone: (
    <svg viewBox="0 0 60 60" stroke={G} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M10 26 Q10 12 30 12 Q50 12 50 26 L42 30 L38 24 L22 24 L18 30 Z" />
      <rect x="16" y="30" width="28" height="20" rx="4" fill={G} fillOpacity=".2" />
      <circle cx="30" cy="40" r="5" />
      <circle cx="30" cy="40" r="1.2" fill={G} />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 60 60" stroke={G} strokeWidth="2.6" strokeLinejoin="round" fill="none">
      <path d="M34 6 L14 34 H28 L24 54 L46 24 H32 Z" fill={G} fillOpacity=".25" />
      <path d="M8 14 l1.5 3 3 1.5 -3 1.5 -1.5 3 -1.5 -3 -3 -1.5 3 -1.5 z" fill={G} stroke="none" />
      <path d="M50 42 l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1 z" fill={G} stroke="none" />
    </svg>
  ),
  duck: (
    <svg viewBox="0 0 60 60" stroke={G} strokeWidth="2.6" strokeLinejoin="round" fill="none">
      <ellipse cx="28" cy="42" rx="20" ry="12" fill={G} fillOpacity=".25" />
      <circle cx="36" cy="24" r="11" fill={G} fillOpacity=".25" />
      <path d="M46 23 L56 26 L46 29 Z" fill={G} />
      <circle cx="38" cy="21" r="1.8" fill={G} stroke="none" />
      <path d="M16 40 Q26 48 36 40" />
    </svg>
  ),
  stairs: (
    <svg viewBox="0 0 60 60" stroke={G} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M6 50 H18 L42 16 H54 V24 H46 L22 56 H6 Z" fill={G} fillOpacity=".2" />
      <line x1="24" y1="44" x2="28" y2="44" />
      <line x1="32" y1="32" x2="36" y2="32" />
      <path d="M18 50 L42 16" />
    </svg>
  ),
  socket: (
    <svg viewBox="0 0 60 60" stroke={G} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <rect x="10" y="10" width="40" height="40" rx="8" fill={G} fillOpacity=".15" />
      <rect x="21" y="20" width="5" height="11" rx="1" fill={G} />
      <rect x="34" y="20" width="5" height="11" rx="1" fill={G} />
      <path d="M24 38 Q30 44 36 38" />
    </svg>
  ),
};

export default function InventionCard({ name, aka, color, sticker, icon, text, confusion }) {
  return (
    <article className="card parchment">
      {sticker && (
        <span className="sticker" style={{ '--ribbon': sticker.color }}>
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
