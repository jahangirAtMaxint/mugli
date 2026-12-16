import { useEffect, useRef, useState } from 'react';
import SectionTitle from './SectionTitle.jsx';
import { spells, spellOutcomes } from '../data.jsx';
import './MuggleTest.css';

const CAST_DELAY_MS = 950;

function Wand({ waving }) {
  return (
    <svg className={waving ? 'wand wave-it' : 'wand'} viewBox="0 0 200 40" aria-hidden="true">
      <defs>
        <linearGradient id="wand-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a34" />
          <stop offset="1" stopColor="#4a2c1a" />
        </linearGradient>
      </defs>
      <g stroke="#1a0f08" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M6 16 L190 17 L190 21 L6 26 Z" fill="url(#wand-wood)" />
        <rect x="6" y="12" width="44" height="16" rx="6" fill="#2b1a10" />
        <line x1="18" y1="13" x2="18" y2="27" stroke="#d4a845" strokeWidth="2" />
        <line x1="38" y1="13" x2="38" y2="27" stroke="#d4a845" strokeWidth="2" />
        <circle cx="190" cy="19" r="2.5" fill="#f3d98b" stroke="none" />
        {/* the famous sticky tape */}
        <rect x="112" y="9" width="16" height="20" rx="2" fill="#f4ead2" strokeWidth="1.5" opacity=".85" />
        <path d="M115 12 L125 26" stroke="#c9b48a" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function MuggleTest({ onCelebrate }) {
  const [chosen, setChosen] = useState(spells[0]);
  const [casting, setCasting] = useState(false);
  const [casts, setCasts] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const cast = () => {
    setCasting(true);
    setOutcome(null);
    timer.current = setTimeout(() => {
      setOutcome(spellOutcomes[casts % spellOutcomes.length](chosen));
      setCasts((c) => c + 1);
      setCasting(false);
      onCelebrate(60);
    }, CAST_DELAY_MS);
  };

  let meterLabel = 'Muggle-ometer: awaiting results…';
  if (casting) meterLabel = 'Muggle-ometer: calculating… 🧮';
  else if (casts > 1)
    meterLabel = `Muggle-ometer: still 100%. (Attempt #${casts}. We admire the persistence.)`;
  else if (casts === 1) meterLabel = 'Muggle-ometer: 100% Muggle. Certified. Laminated. Framed.';

  const meterFull = !casting && outcome !== null;

  return (
    <section id="quiz">
      <div className="wrap">
        <SectionTitle title="Am I a Muggle?">
          The world's most scientific test. Pick a spell, wave the wand, see what happens.
        </SectionTitle>

        <div className="quiz-box">
          <span className="corner tl" aria-hidden="true" />
          <span className="corner tr" aria-hidden="true" />
          <span className="corner bl" aria-hidden="true" />
          <span className="corner br" aria-hidden="true" />
          <h3>Step 1: Choose your totally-real spell</h3>
          <div className="spell-row" role="radiogroup" aria-label="Choose a spell">
            {spells.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={s === chosen}
                className={s === chosen ? 'spell picked' : 'spell'}
                onClick={() => setChosen(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="wand-stage">
            {/* key remounts the wand + fizzle so the animation replays each cast */}
            <Wand key={`wand-${casts}-${casting}`} waving={casting} />
            {casting && (
              <>
                <span className="fizzle go">💨</span>
                <span className="wand-spark s1" />
                <span className="wand-spark s2" />
                <span className="wand-spark s3" />
              </>
            )}
          </div>
          <p className="wand-note">(Wand slightly held together with sticky tape. Do not ask.)</p>

          <div className="cast-row">
            <button type="button" className="btn" onClick={cast} disabled={casting}>
              {casts > 0 ? "🪄 Try Again (it won't work)" : '🪄 Cast the Spell!'}
            </button>
          </div>

          <div className="result" aria-live="polite">
            {outcome && (
              <>
                <div className="outcome">{outcome}</div>
                <span className="verdict">🎉 Congratulations, you're 100% Muggle!</span>
              </>
            )}
          </div>
          <div className="meter" aria-hidden="true">
            <div style={{ width: meterFull ? '100%' : '0' }} />
          </div>
          <div className="meter-label">{meterLabel}</div>
        </div>
      </div>
    </section>
  );
}
