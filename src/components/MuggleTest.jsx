import { useEffect, useRef, useState } from 'react';
import SectionTitle from './SectionTitle.jsx';
import { spells, spellOutcomes } from '../data.jsx';
import './MuggleTest.css';

const CAST_DELAY_MS = 950;

function Wand({ waving }) {
  return (
    <svg className={waving ? 'wand wave-it' : 'wand'} viewBox="0 0 200 40" aria-hidden="true">
      <g stroke="#1d1a2f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M6 16 L190 12 L190 24 L6 26 Z" fill="#7a4b2a" />
        <rect x="6" y="12" width="44" height="16" rx="6" fill="#4d4a6e" />
        <line x1="20" y1="14" x2="20" y2="26" strokeWidth="3" />
        <line x1="32" y1="14" x2="32" y2="26" strokeWidth="3" />
        <path d="M120 13 L120 24" strokeWidth="3" />
        <rect x="112" y="6" width="16" height="26" rx="3" fill="#fff" strokeWidth="3" opacity=".9" />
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
        <SectionTitle title="Am I a Muggle? 🧪">
          The world's most scientific test. Pick a spell, wave the wand, see what happens.
        </SectionTitle>

        <div className="quiz-box">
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
            {casting && <span className="fizzle go">💨</span>}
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
