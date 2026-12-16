import { useCallback, useRef, useState } from 'react';
import NightSky from './components/NightSky.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Divider from './components/Divider.jsx';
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
      <NightSky />
      <Nav />
      <Hero />

      <Inventions />
      <Divider />
      <MuggleTest onCelebrate={celebrate} />
      <Divider />
      <Reviews />
      <Divider />
      <JoinClub onCelebrate={celebrate} onToast={showToast} />
      <Footer />

      <Toast toast={toast} />
      {bursts.map((burst) => (
        <Confetti key={burst.id} id={burst.id} count={burst.count} onDone={removeBurst} />
      ))}
    </>
  );
}
