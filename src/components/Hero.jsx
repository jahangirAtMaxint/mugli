import { useState } from 'react';
import MuggleCharacter from './MuggleCharacter.jsx';
import Castle from './Castle.jsx';
import { muggleJokes } from '../data.jsx';
import './Hero.css';

function pickNewJoke(current) {
  let next = current;
  while (next === current) {
    next = Math.floor(Math.random() * muggleJokes.length);
  }
  return next;
}

const SPARKLES = [
  { top: '6%', left: '8%', size: 22, delay: 0 },
  { top: '18%', right: '2%', size: 16, delay: 0.7 },
  { top: '48%', left: '-2%', size: 14, delay: 1.3 },
  { bottom: '22%', right: '4%', size: 24, delay: 0.4 },
  { top: '34%', right: '16%', size: 10, delay: 1.9 },
  { bottom: '34%', left: '12%', size: 12, delay: 2.4 },
];

export default function Hero() {
  const [jokeIdx, setJokeIdx] = useState(0);
  const [quacks, setQuacks] = useState(0);

  const tellJoke = () => {
    setJokeIdx((i) => pickNewJoke(i));
    setQuacks((q) => q + 1);
  };

  return (
    <header className="hero" id="top">
      <Castle />
      <div className="wrap">
        <div className="hero-copy">
          <span className="tag">✨ 0% magic · 100% vibes</span>
          <h1>
            <span className="big">Mugli</span>
            <span className="sub">
              Proudly <span className="hl">Non-Magical</span> Since Forever
            </span>
          </h1>
          <p className="lead">
            We can't fly on broomsticks. We can't turn teacups into tortoises. But we <em>did</em>{' '}
            invent the toaster, and honestly? That's pretty magical.
          </p>
          <div className="ctas">
            <a href="#quiz" className="btn">
              Am I a Muggle? 🤔
            </a>
            <a href="#inventions" className="btn ghost">
              See Our "Spells" ⚡
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="arch-window" />
          {SPARKLES.map((s, i) => {
            const { size, delay, ...pos } = s;
            return (
              <span
                key={i}
                className="sparkle"
                style={{ ...pos, width: size, height: size, animationDelay: `${delay}s` }}
              />
            );
          })}

          <div className="speech" aria-live="polite" key={jokeIdx}>
            {muggleJokes[jokeIdx]}
          </div>

          <button
            type="button"
            className="muggle-btn"
            onClick={tellJoke}
            aria-label="Click the Muggle to hear a new joke"
          >
            <MuggleCharacter quacks={quacks} />
          </button>
          <p className="click-hint">👆 Poke the Muggle for a joke</p>
        </div>
      </div>
    </header>
  );
}
