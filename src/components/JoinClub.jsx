import { useState } from 'react';
import { perks, joinMessages } from '../data.jsx';
import './JoinClub.css';

const STARTING_MEMBERS = 8000000001;

export default function JoinClub({ onCelebrate, onToast }) {
  const [joins, setJoins] = useState(0);

  const join = () => {
    onToast(joinMessages[Math.min(joins, joinMessages.length - 1)]);
    setJoins((j) => j + 1);
    onCelebrate(120);
  };

  return (
    <section id="join">
      <div className="wrap">
        <div className="cta-card">
          <h2>Join the Non-Magical Club 🎉</h2>
          <p>No wand required. No owl required. Literally no qualifications whatsoever.</p>
          <div className="perks">
            {perks.map((perk) => (
              <span key={perk}>{perk}</span>
            ))}
          </div>
          <button type="button" className="btn" onClick={join}>
            Sign Me Up (Non-Magically) →
          </button>
          <div className="members">
            🧑‍🤝‍🧑 {(STARTING_MEMBERS + joins).toLocaleString('en-US')} members and counting
          </div>
        </div>
      </div>
    </section>
  );
}
