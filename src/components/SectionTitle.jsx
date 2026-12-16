export default function SectionTitle({ title, children }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
