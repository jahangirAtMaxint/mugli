/**
 * The storybook Muggle (round taped glasses, burgundy cardigan and a trusty
 * rubber duck), drawn in soft ink lines.
 * `quacks` is a counter: every time it changes the duck <g> is remounted,
 * which restarts the quack wiggle animation.
 */
const INK = '#2b1a10';
const SKIN = '#f1c9a5';
const CARDIGAN = '#7a1f2b';
const CARDIGAN_LIGHT = '#9a2c3b';
const GOLD = '#d4a845';

export default function MuggleCharacter({ quacks = 0 }) {
  return (
    <svg
      className="muggle"
      viewBox="0 0 300 360"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Storybook Muggle holding a rubber duck"
    >
      <defs>
        <radialGradient id="muggle-rim" cx="0.3" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff3dc" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff3dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* shadow */}
        <ellipse cx="150" cy="348" rx="90" ry="9" fill="#000" opacity=".35" stroke="none" />
        {/* legs */}
        <rect x="110" y="290" width="30" height="52" rx="8" fill="#2e2a44" />
        <rect x="160" y="290" width="30" height="52" rx="8" fill="#2e2a44" />
        <ellipse cx="120" cy="342" rx="24" ry="9" fill="#4a2c1a" />
        <ellipse cx="180" cy="342" rx="24" ry="9" fill="#4a2c1a" />
        {/* body / cardigan */}
        <path d="M70 300 Q70 200 150 196 Q230 200 230 300 Z" fill={CARDIGAN} />
        {/* knit ribbing */}
        <path d="M74 290 H226" stroke={CARDIGAN_LIGHT} strokeWidth="3" />
        <path d="M76 282 H224" stroke={CARDIGAN_LIGHT} strokeWidth="2" opacity=".6" />
        {/* shirt */}
        <path d="M128 200 L150 290 L172 200 Z" fill="#f4ead2" />
        {/* tie (gold with burgundy stripes) */}
        <path d="M150 210 L141 222 L150 268 L159 222 Z" fill={GOLD} strokeWidth="3" />
        <path d="M144 230 L156 224 M146 244 L155 239 M147 256 L153 253" stroke={CARDIGAN} strokeWidth="2.5" />
        {/* buttons */}
        <circle cx="182" cy="240" r="5" fill={GOLD} strokeWidth="2.5" />
        <circle cx="182" cy="268" r="5" fill={GOLD} strokeWidth="2.5" />
        {/* pocket protector */}
        <rect x="88" y="232" width="28" height="24" rx="4" fill="#efe2c2" strokeWidth="3" />
        <line x1="96" y1="232" x2="96" y2="220" stroke="#1f3270" strokeWidth="5" />
        <line x1="107" y1="232" x2="107" y2="222" stroke={GOLD} strokeWidth="5" />
        {/* left arm (waving) */}
        <path d="M78 236 Q40 210 46 160" fill="none" strokeWidth="24" stroke={INK} />
        <path d="M78 236 Q40 210 46 160" fill="none" strokeWidth="17" stroke={CARDIGAN} />
        <circle cx="46" cy="152" r="15" fill={SKIN} />
        {/* right arm holding duck */}
        <path d="M222 236 Q250 250 236 282" fill="none" strokeWidth="24" stroke={INK} />
        <path d="M222 236 Q250 250 236 282" fill="none" strokeWidth="17" stroke={CARDIGAN} />
        {/* rubber duck */}
        <g className={quacks > 0 ? 'duck quacking' : 'duck'} key={quacks}>
          <ellipse cx="236" cy="290" rx="34" ry="22" fill="#f2c94c" />
          <circle cx="250" cy="262" r="17" fill="#f2c94c" />
          <path d="M265 262 L284 266 L265 272 Z" fill="#d9822b" strokeWidth="3" />
          <circle cx="253" cy="258" r="3" fill={INK} stroke="none" />
          <path d="M216 288 Q232 300 248 286" fill="none" strokeWidth="3" />
          <ellipse cx="226" cy="280" rx="12" ry="5" fill="#fff6c8" opacity=".5" stroke="none" />
        </g>
        <circle cx="228" cy="290" r="13" fill={SKIN} />
        {/* neck */}
        <rect x="135" y="176" width="30" height="26" fill={SKIN} />
        {/* head */}
        <circle cx="150" cy="120" r="70" fill={SKIN} />
        <circle cx="150" cy="120" r="66" fill="url(#muggle-rim)" stroke="none" />
        {/* ears */}
        <ellipse cx="80" cy="126" rx="12" ry="18" fill={SKIN} />
        <ellipse cx="220" cy="126" rx="12" ry="18" fill={SKIN} />
        {/* hair (messy tuft) */}
        <path
          d="M86 98 Q90 46 150 48 Q212 46 216 98 Q200 74 180 86 Q170 62 150 80 Q132 60 120 86 Q100 72 86 98 Z"
          fill="#5a3a22"
        />
        <path d="M146 52 Q150 26 168 30" fill="none" strokeWidth="4" />
        {/* cheeks */}
        <circle cx="104" cy="146" r="12" fill="#c7564f" opacity=".3" stroke="none" />
        <circle cx="196" cy="146" r="12" fill="#c7564f" opacity=".3" stroke="none" />
        {/* glasses */}
        <circle cx="122" cy="120" r="22" fill="#fff" fillOpacity=".35" stroke="#3a2618" />
        <circle cx="178" cy="120" r="22" fill="#fff" fillOpacity=".35" stroke="#3a2618" />
        <path d="M144 118 Q150 112 156 118" fill="none" />
        <line x1="100" y1="116" x2="86" y2="112" />
        <line x1="200" y1="116" x2="214" y2="112" />
        {/* tape on glasses */}
        <rect x="145" y="111" width="10" height="10" fill="#f4ead2" strokeWidth="2.5" transform="rotate(15 150 116)" />
        {/* eyes */}
        <ellipse className="eye" cx="124" cy="122" rx="6.5" ry="8.5" fill={INK} stroke="none" />
        <ellipse className="eye" cx="176" cy="122" rx="6.5" ry="8.5" fill={INK} stroke="none" />
        <circle cx="127" cy="118" r="2.5" fill="#fff" stroke="none" />
        <circle cx="179" cy="118" r="2.5" fill="#fff" stroke="none" />
        {/* eyebrows */}
        <path d="M106 92 Q122 84 138 92" fill="none" />
        <path d="M162 90 Q178 80 194 88" fill="none" />
        {/* nose */}
        <path d="M150 128 Q160 146 148 150" fill="none" strokeWidth="3.5" />
        {/* big grin */}
        <path d="M118 160 Q150 192 184 160 Z" fill="#fffaf0" />
        <path d="M126 166 Q150 186 176 166" fill="none" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
