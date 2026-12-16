import { useCallback, useRef, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Wave from './components/Wave.jsx';
import Inventions from './components/Inventions.jsx';
import MuggleTest from './components/MuggleTest.jsx';
import Reviews from './components/Reviews.jsx';
import JoinClub from './components/JoinClub.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import Confetti from './components/Confetti.jsx';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [bursts, setBursts] = useState([]);
  const [toast, setToast] = useState(null);
  const nextId = useRef(0);

  const celebrate = useCallback((count = 90) => {
    if (prefersReducedMotion()) return;
    const id = nextId.current++;
    setBursts((b) => [...b, { id, count }]);
  }, []);

  const removeBurst = useCallback((id) => {
    setBursts((b) => b.filter((burst) => burst.id !== id));
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, id: nextId.current++ });
  }, []);

  return (
    <>
      <Nav />
      <Hero />

      <Wave color="#ffd93d" variant="top" path="M0 50 Q150 0 300 30 T600 30 T900 30 T1200 20 V50 Z" />
      <Inventions />
      <Wave color="#ffd93d" variant="bottom" path="M0 0 Q150 50 300 20 T600 20 T900 20 T1200 30 V0 Z" />

      <MuggleTest onCelebrate={celebrate} />

      <Wave color="#4d96ff" variant="top" path="M0 50 Q200 0 400 25 T800 25 T1200 15 V50 Z" />
      <Reviews />
      <Wave color="#4d96ff" variant="bottom" path="M0 0 Q200 50 400 20 T800 25 T1200 30 V0 Z" />

      <JoinClub onCelebrate={celebrate} onToast={showToast} />
      <Footer />

      <Toast toast={toast} />
      {bursts.map((burst) => (
        <Confetti key={burst.id} id={burst.id} count={burst.count} onDone={removeBurst} />
      ))}
    </>
  );
}
