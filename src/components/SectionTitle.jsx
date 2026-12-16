export default function SectionTitle({ title, children }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <svg className="flourish" viewBox="0 0 320 24" aria-hidden="true">
        <g fill="none" stroke="#d4a845" strokeWidth="1.4" strokeLinecap="round">
          <path d="M10 12 H120 Q135 2 150 12" />
          <path d="M310 12 H200 Q185 2 170 12" />
          <path d="M60 16 H118" strokeWidth="0.8" />
          <path d="M260 16 H202" strokeWidth="0.8" />
        </g>
        <path d="M160 3 L163 10 L170 12 L163 14 L160 21 L157 14 L150 12 L157 10 Z" fill="#f3d98b" />
      </svg>
      {children && <p>{children}</p>}
    </div>
  );
}
