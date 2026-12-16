/** Wobbly cartoon divider that sits above or below a coloured section. */
export default function Wave({ color, path, variant = 'top' }) {
  return (
    <svg
      className={`wave wave-${variant}`}
      viewBox="0 0 1200 50"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path} fill={color} stroke="#1d1a2f" strokeWidth="5" />
    </svg>
  );
}
