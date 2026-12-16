/**
 * An original storybook castle silhouette on a hill, with a few warmly lit
 * windows. Sits at the bottom of the hero, behind the content.
 */
const windows = [
  [236, 214], [252, 214], [318, 170], [330, 196], [470, 150], [486, 150], [478, 190],
  [560, 230], [600, 230], [640, 230], [700, 176], [712, 204], [848, 206], [862, 206],
  [940, 236], [408, 236], [420, 236],
];

export default function Castle() {
  return (
    <svg className="castle" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="castle-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1533" />
          <stop offset="1" stopColor="#060a1c" />
        </linearGradient>
        <radialGradient id="window-glow">
          <stop offset="0" stopColor="#ffd77a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd77a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* distant hills */}
      <path d="M0 270 Q200 230 400 255 T800 245 T1200 250 V320 H0 Z" fill="#111a3d" />

      <g fill="url(#castle-fill)">
        {/* left wing */}
        <rect x="200" y="200" width="80" height="80" />
        <path d="M196 200 h88 l-44 -44 z" />
        <rect x="300" y="150" width="46" height="130" />
        <path d="M294 150 h58 l-29 -70 z" />
        {/* curtain wall with battlements */}
        <path d="M280 230 h120 v-10 h10 v10 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 v-10 h10 v10 h14 v50 h-210 z" />
        <rect x="390" y="210" width="50" height="70" />
        <path d="M386 210 h58 l-29 -46 z" />
        {/* great keep */}
        <rect x="450" y="130" width="60" height="150" />
        <path d="M444 130 h72 l-36 -100 z" />
        <rect x="540" y="200" width="130" height="80" />
        <path d="M534 200 h142 l-71 -48 z" />
        {/* tall tower */}
        <rect x="686" y="150" width="44" height="130" />
        <path d="M680 150 h56 l-28 -110 z" />
        <rect x="730" y="230" width="100" height="50" />
        <path d="M730 230 h10 v-10 h10 v10 h12 v-10 h10 v10 h12 v-10 h10 v10 h12 v-10 h10 v10 h14 v10 h-100 z" />
        {/* right towers */}
        <rect x="830" y="190" width="54" height="90" />
        <path d="M824 190 h66 l-33 -60 z" />
        <rect x="910" y="220" width="60" height="60" />
        <path d="M904 220 h72 l-36 -38 z" />
        {/* hill under the castle */}
        <path d="M120 300 Q300 262 600 270 T1080 300 V320 H120 Z" />
      </g>

      {/* flags */}
      <g fill="#7a1f2b">
        <path d="M480 30 v-18 l18 5 l-18 5" />
        <path d="M708 40 v-20 l20 6 l-20 6" />
      </g>
      <g stroke="#0d1533" strokeWidth="2">
        <line x1="480" y1="30" x2="480" y2="10" />
        <line x1="708" y1="40" x2="708" y2="18" />
      </g>

      {/* lit windows */}
      {windows.map(([x, y], i) => (
        <g key={i} className="castle-window" style={{ animationDelay: `${(i % 5) * 0.7}s` }}>
          <circle cx={x + 3} cy={y + 6} r="14" fill="url(#window-glow)" />
          <path d={`M${x} ${y + 12} v-8 a3 3 0 0 1 6 0 v8 z`} fill="#ffd77a" />
        </g>
      ))}
    </svg>
  );
}
