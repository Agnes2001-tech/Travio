import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { generateTripPlan, TripData } from '../lib/gemini';

const steps = [
  { icon: '🗺️', label: 'Analysing destination', sub: 'Gathering location data...' },
  { icon: '💰', label: 'Optimising your budget', sub: 'Finding best value options...' },
  { icon: '✈️', label: 'Sourcing flights', sub: 'Scanning available routes...' },
  { icon: '🏨', label: 'Curating hotels', sub: 'Selecting top properties...' },
  { icon: '📅', label: 'Building itinerary', sub: 'Crafting your perfect trip...' },
];

export default function LoadingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { from, destination, budget, days } = location.state || { from: 'Mumbai', destination: 'Paris', budget: '100000', days: '5' };
  const [stepIndex, setStepIndex] = useState(0);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const interval = setInterval(() => setStepIndex(i => (i + 1) % steps.length), 1600);

    generateTripPlan(destination, budget)
      .then((data: TripData) => {
        setTimeout(() => {
          clearInterval(interval);
          navigate('/results', { state: { data, from, destination, budget, days } });
        }, 800);
      })
      .catch(() => {
        clearInterval(interval);
        alert('Failed to generate plan. Please try again.');
        navigate('/home');
      });

    return () => clearInterval(interval);
  }, [from, destination, budget, days, navigate]);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '100dvh',
      background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)',
      padding: '2rem', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', top: -100, right: -100 }} />
      <div style={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', bottom: -50, left: -80 }} />

      {/* Route chip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 100, padding: '0.4rem 1.2rem',
          marginBottom: '3rem',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '0.8rem', fontWeight: 600, color: 'white',
          display: 'flex', alignItems: 'center', gap: '0.5rem',
        }}
      >
        <span>{from}</span>
        <span style={{ opacity: 0.5 }}>✈️</span>
        <span>{destination}</span>
        <span style={{ opacity: 0.4, margin: '0 0.25rem' }}>·</span>
        <span>{days} days</span>
      </motion.div>

      {/* Spinner */}
      <div style={{ position: 'relative', width: 90, height: 90, marginBottom: '2.5rem' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.15)' }} />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '3px solid transparent', borderTopColor: 'white', borderRightColor: 'rgba(255,255,255,0.4)' }}
        />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
          {steps[stepIndex].icon}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stepIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: 'white', marginBottom: '0.4rem' }}>
            {steps[stepIndex].label}
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
            {steps[stepIndex].sub}
          </p>
        </motion.div>
      </AnimatePresence>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '2.5rem' }}>
        {steps.map((_, i) => (
          <motion.div key={i}
            animate={{ width: i === stepIndex ? 24 : 8, opacity: i === stepIndex ? 1 : 0.35 }}
            transition={{ duration: 0.3 }}
            style={{ height: 8, borderRadius: 4, background: 'white' }}
          />
        ))}
      </div>
    </div>
  );
}