import { useState } from 'react';
import MuggleCharacter from './MuggleCharacter.jsx';
import { muggleJokes } from '../data.jsx';
import './Hero.css';

function pickNewJoke(current) {
  let next = current;
  while (next === current) {
    next = Math.floor(Math.random() * muggleJokes.length);
  }
  return next;
}

export default function Hero() {
  const [jokeIdx, setJokeIdx] = useState(0);
  const [quacks, setQuacks] = useState(0);

  const tellJoke = () => {
    setJokeIdx((i) => pickNewJoke(i));
    setQuacks((q) => q + 1);
  };

  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="tag">✨ 0% magic · 100% vibes</span>
          <h1>
            <span className="big">Mugli</span>
            <br />
            Proudly <span className="hl">Non-Magical</span> Since Forever
          </h1>
          <p className="lead">
            We can't fly on broomsticks. We can't turn teacups into tortoises. But we <em>did</em>{' '}
            invent the toaster, and honestly? That's pretty magical.
          </p>
          <div className="ctas">
            <a href="#quiz" className="btn">
              Am I a Muggle? 🤔
            </a>
            <a href="#inventions" className="btn blue">
              See Our "Spells" ⚡
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="blob" />
          <span className="star" style={{ top: '2%', left: '4%' }}>⭐</span>
          <span className="star" style={{ bottom: '10%', left: '-2%', animationDelay: '.6s' }}>✨</span>
          <span className="star" style={{ top: '40%', right: '-4%', animationDelay: '1.1s' }}>💫</span>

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
