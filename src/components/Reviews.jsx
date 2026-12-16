import SectionTitle from './SectionTitle.jsx';
import { reviews } from '../data.jsx';
import './Reviews.css';

const avatars = {
  barnaby: (
    <g stroke="#1d1a2f" strokeWidth="3.5" strokeLinejoin="round">
      <circle cx="30" cy="30" r="27" fill="#6bcb77" />
      <circle cx="30" cy="36" r="14" fill="#ffd1a6" />
      <path d="M12 28 L30 2 L48 28 Z" fill="#9b5de5" />
      <circle cx="25" cy="36" r="2" fill="#1d1a2f" />
      <circle cx="35" cy="36" r="2" fill="#1d1a2f" />
      <path d="M22 44 Q30 52 38 44 L38 54 Q30 58 22 54 Z" fill="#fff" />
    </g>
  ),
  prudence: (
    <g stroke="#1d1a2f" strokeWidth="3.5" strokeLinejoin="round">
      <circle cx="30" cy="30" r="27" fill="#ff6b9d" />
      <path d="M10 34 Q10 10 30 10 Q50 10 50 34 L50 50 L10 50 Z" fill="#ff9f43" />
      <circle cx="30" cy="34" r="13" fill="#ffd1a6" />
      <circle cx="25" cy="33" r="2" fill="#1d1a2f" />
      <circle cx="35" cy="33" r="2" fill="#1d1a2f" />
      <path d="M25 40 Q30 44 35 40" fill="none" />
    </g>
  ),
  grumbleton: (
    <g stroke="#1d1a2f" strokeWidth="3.5" strokeLinejoin="round">
      <circle cx="30" cy="30" r="27" fill="#ffd93d" />
      <circle cx="30" cy="30" r="14" fill="#ffd1a6" />
      <path d="M16 38 Q30 62 44 38 Q30 46 16 38 Z" fill="#fff" />
      <circle cx="25" cy="28" r="2" fill="#1d1a2f" />
      <circle cx="35" cy="28" r="2" fill="#1d1a2f" />
      <path d="M14 22 Q30 6 46 22" fill="none" stroke="#4d96ff" strokeWidth="5" />
    </g>
  ),
};

function ReviewCard({ stars, text, name, role, avatar }) {
  return (
    <figure className="quote">
      <div className="stars" aria-label={`${stars.split('★').length - 1} out of 5 stars`}>
        {stars}
      </div>
      <blockquote>
        <p>{text}</p>
      </blockquote>
      <figcaption className="who">
        <svg className="avatar" viewBox="0 0 60 60" aria-hidden="true">
          {avatars[avatar]}
        </svg>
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
    <section id="reviews" className="section-colored">
      <div className="wrap">
        <SectionTitle title="What Wizards Are Saying 🧙">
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
