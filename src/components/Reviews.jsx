import SectionTitle from './SectionTitle.jsx';
import { reviews } from '../data.jsx';
import './Reviews.css';

const INK = '#2b1a10';
const SKIN = '#f1c9a5';

// Little painted portraits; each sits inside a gold oval frame (see CSS).
const avatars = {
  barnaby: (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <rect width="60" height="60" fill="#1f3270" stroke="none" />
      <path d="M8 60 Q30 44 52 60 Z" fill="#14224d" />
      <circle cx="30" cy="38" r="12" fill={SKIN} />
      <path d="M12 30 L30 2 L48 30 Z" fill="#7a1f2b" />
      <path d="M10 30 H50" strokeWidth="3" />
      <path d="M28 12 l1.3 2.6 2.6 1.2 -2.6 1.2 -1.3 2.6 -1.2 -2.6 -2.6 -1.2 2.6 -1.2 z" fill="#f3d98b" stroke="none" />
      <circle cx="26" cy="37" r="1.6" fill={INK} stroke="none" />
      <circle cx="34" cy="37" r="1.6" fill={INK} stroke="none" />
      <path d="M21 44 Q30 52 39 44 L38 58 Q30 62 22 58 Z" fill="#efe7da" />
    </g>
  ),
  prudence: (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <rect width="60" height="60" fill="#7a1f2b" stroke="none" />
      <path d="M8 60 Q30 46 52 60 Z" fill="#14224d" />
      <path d="M12 38 Q12 14 30 14 Q48 14 48 38 L48 54 L12 54 Z" fill="#a0522d" />
      <circle cx="30" cy="36" r="12" fill={SKIN} />
      <circle cx="26" cy="35" r="1.6" fill={INK} stroke="none" />
      <circle cx="34" cy="35" r="1.6" fill={INK} stroke="none" />
      <path d="M26 41 Q30 44 34 41" fill="none" />
      <path d="M44 10 L50 52" stroke="#8a5a34" strokeWidth="3" />
      <path d="M46 46 l-4 12 h12 z" fill="#d4a845" />
    </g>
  ),
  grumbleton: (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
      <rect width="60" height="60" fill="#14224d" stroke="none" />
      <path d="M8 60 Q30 46 52 60 Z" fill="#4a0f18" />
      <circle cx="30" cy="32" r="12" fill={SKIN} />
      <path d="M17 38 Q30 62 43 38 Q30 46 17 38 Z" fill="#efe7da" />
      <circle cx="25" cy="30" r="1.6" fill={INK} stroke="none" />
      <circle cx="35" cy="30" r="1.6" fill={INK} stroke="none" />
      <path d="M22 25 L28 27 M38 25 L32 27" />
      <path d="M15 24 Q30 8 45 24" fill="none" stroke="#d4a845" strokeWidth="3.5" />
      {/* a worried little owl on his shoulder */}
      <ellipse cx="49" cy="46" rx="6" ry="7" fill="#8a6a4a" />
      <circle cx="47" cy="44" r="1.8" fill="#f3d98b" stroke="none" />
      <circle cx="51" cy="44" r="1.8" fill="#f3d98b" stroke="none" />
    </g>
  ),
};

function ReviewCard({ stars, text, name, role, avatar }) {
  return (
    <figure className="quote parchment">
      <span className="wax-seal" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <path
            d="M20 2 C25 3 27 1 30 5 C34 6 36 9 36 13 C39 17 38 21 37 24 C38 29 34 32 31 34 C28 38 24 37 20 38 C16 38 12 38 9 34 C5 32 3 28 3 24 C1 20 2 16 4 13 C5 8 8 5 11 4 C14 1 17 2 20 2 Z"
            fill="#7a1f2b"
          />
          <circle cx="20" cy="20" r="11" fill="none" stroke="#5a1520" strokeWidth="2" />
          <path d="M20 12 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 z" fill="#4a0f18" />
        </svg>
      </span>
      <div className="stars" aria-label={`${stars.split('★').length - 1} out of 5 stars`}>
        {stars}
      </div>
      <blockquote>
        <p>{text}</p>
      </blockquote>
      <figcaption className="who">
        <span className="portrait">
          <svg className="avatar" viewBox="0 0 60 60" aria-hidden="true">
            {avatars[avatar]}
          </svg>
        </span>
        <div>
          <strong>{name}</strong>
          <small>{role}</small>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="wrap">
        <SectionTitle title="What Wizards Are Saying">
          Real*, verified**, totally unbiased*** reviews.
        </SectionTitle>
        <div className="quotes">
          {reviews.map((r) => (
            <ReviewCard key={r.name} {...r} />
          ))}
        </div>
        <p className="disclaimer">
          *Not real. **Not verified. ***Extremely biased, they all love toasters.
        </p>
      </div>
    </section>
  );
}
