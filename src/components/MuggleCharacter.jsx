/**
 * The cartoon Muggle (with glasses, cardigan and a trusty rubber duck).
 * `quacks` is a counter: every time it changes the duck <g> is remounted,
 * which restarts the quack wiggle animation.
 */
export default function MuggleCharacter({ quacks = 0 }) {
  return (
    <svg
      className="muggle"
      viewBox="0 0 300 360"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cartoon Muggle holding a rubber duck"
    >
      <g stroke="#1d1a2f" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        {/* shadow */}
        <ellipse cx="150" cy="348" rx="90" ry="10" fill="#1d1a2f" opacity=".25" stroke="none" />
        {/* legs */}
        <rect x="110" y="290" width="30" height="52" rx="10" fill="#4d4a6e" />
        <rect x="160" y="290" width="30" height="52" rx="10" fill="#4d4a6e" />
        <ellipse cx="120" cy="342" rx="24" ry="10" fill="#7a4b2a" />
        <ellipse cx="180" cy="342" rx="24" ry="10" fill="#7a4b2a" />
        {/* body / cardigan */}
        <path d="M70 300 Q70 200 150 196 Q230 200 230 300 Z" fill="#ff9f43" />
        {/* shirt */}
        <path d="M128 200 L150 290 L172 200 Z" fill="#fff" />
        {/* tie */}
        <path d="M150 210 L141 222 L150 268 L159 222 Z" fill="#ff6b9d" strokeWidth="4" />
        {/* buttons */}
        <circle cx="182" cy="240" r="5" fill="#ffd93d" strokeWidth="3" />
        <circle cx="182" cy="268" r="5" fill="#ffd93d" strokeWidth="3" />
        {/* pocket protector */}
        <rect x="88" y="232" width="28" height="24" rx="4" fill="#fff6e5" strokeWidth="4" />
        <line x1="96" y1="232" x2="96" y2="220" stroke="#4d96ff" strokeWidth="5" />
        <line x1="107" y1="232" x2="107" y2="222" stroke="#ff6b9d" strokeWidth="5" />
        {/* left arm (waving) */}
        <path d="M78 236 Q40 210 46 160" fill="none" strokeWidth="26" stroke="#1d1a2f" />
        <path d="M78 236 Q40 210 46 160" fill="none" strokeWidth="16" stroke="#ff9f43" />
        <circle cx="46" cy="152" r="16" fill="#ffd1a6" />
        {/* right arm holding duck */}
        <path d="M222 236 Q250 250 236 282" fill="none" strokeWidth="26" stroke="#1d1a2f" />
        <path d="M222 236 Q250 250 236 282" fill="none" strokeWidth="16" stroke="#ff9f43" />
        {/* rubber duck */}
        <g className={quacks > 0 ? 'duck quacking' : 'duck'} key={quacks}>
          <ellipse cx="236" cy="290" rx="34" ry="22" fill="#ffd93d" />
          <circle cx="250" cy="262" r="17" fill="#ffd93d" />
          <path d="M265 262 L284 266 L265 272 Z" fill="#ff9f43" strokeWidth="4" />
          <circle cx="253" cy="258" r="3" fill="#1d1a2f" stroke="none" />
          <path d="M216 288 Q232 300 248 286" fill="none" strokeWidth="4" />
        </g>
        <circle cx="228" cy="290" r="14" fill="#ffd1a6" />
        {/* neck */}
        <rect x="135" y="176" width="30" height="26" fill="#ffd1a6" />
        {/* head */}
        <circle cx="150" cy="120" r="70" fill="#ffd1a6" />
        {/* ears */}
        <ellipse cx="80" cy="126" rx="12" ry="18" fill="#ffd1a6" />
        <ellipse cx="220" cy="126" rx="12" ry="18" fill="#ffd1a6" />
        {/* hair (messy tuft) */}
        <path
          d="M86 98 Q90 46 150 48 Q212 46 216 98 Q200 74 180 86 Q170 62 150 80 Q132 60 120 86 Q100 72 86 98 Z"
          fill="#7a4b2a"
        />
        <path d="M146 52 Q150 26 168 30" fill="none" strokeWidth="6" />
        {/* cheeks */}
        <circle cx="104" cy="146" r="12" fill="#ff6b9d" opacity=".45" stroke="none" />
        <circle cx="196" cy="146" r="12" fill="#ff6b9d" opacity=".45" stroke="none" />
        {/* glasses */}
        <circle cx="122" cy="120" r="22" fill="#fff" fillOpacity=".6" />
        <circle cx="178" cy="120" r="22" fill="#fff" fillOpacity=".6" />
        <path d="M144 118 Q150 112 156 118" fill="none" />
        <line x1="100" y1="116" x2="86" y2="112" />
        <line x1="200" y1="116" x2="214" y2="112" />
        {/* tape on glasses */}
        <rect x="145" y="111" width="10" height="10" fill="#fff" strokeWidth="3" transform="rotate(15 150 116)" />
        {/* eyes */}
        <ellipse className="eye" cx="124" cy="122" rx="7" ry="9" fill="#1d1a2f" stroke="none" />
        <ellipse className="eye" cx="176" cy="122" rx="7" ry="9" fill="#1d1a2f" stroke="none" />
        <circle cx="127" cy="118" r="2.5" fill="#fff" stroke="none" />
        <circle cx="179" cy="118" r="2.5" fill="#fff" stroke="none" />
        {/* eyebrows */}
        <path d="M106 92 Q122 84 138 92" fill="none" />
        <path d="M162 90 Q178 80 194 88" fill="none" />
        {/* nose */}
        <path d="M150 128 Q160 146 148 150" fill="none" strokeWidth="5" />
        {/* big grin */}
        <path d="M118 160 Q150 192 184 160 Z" fill="#fff" />
        <path d="M126 166 Q150 186 176 166" fill="none" strokeWidth="3" />
      </g>
    </svg>
  );
}
