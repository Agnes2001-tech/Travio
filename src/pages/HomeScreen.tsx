import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, IndianRupee, Compass, Sparkles, Calendar, PlaneTakeoff } from 'lucide-react';

const destinations = [
  { name: 'Paris', emoji: '🗼', sub: 'France', description: 'The City of Light is world-famous for the Eiffel Tower, world-class cuisine, and stunning art museums like the Louvre. Expect romance, fashion, and timeless architecture around every corner.' },
  { name: 'Dubai', emoji: '🏙️', sub: 'UAE', description: 'A futuristic desert metropolis known for record-breaking skyscrapers, luxury shopping malls, and golden desert safaris. Dubai blends ultramodern life with rich Arabian heritage.' },
  { name: 'Tokyo', emoji: '⛩️', sub: 'Japan', description: 'A city where ancient temples sit beside neon-lit skyscrapers. Tokyo is celebrated for its world-leading food culture, cherry blossoms, and the iconic Shibuya Crossing.' },
  { name: 'New York', emoji: '🗽', sub: 'USA', description: 'The city that never sleeps — home to Times Square, Central Park, and the Statue of Liberty. New York offers an unmatched mix of culture, food, fashion, and urban energy.' },
  { name: 'Bali', emoji: '🌴', sub: 'Indonesia', description: 'A tropical paradise of terraced rice fields, sacred Hindu temples, and pristine beaches. Bali is loved for its spiritual atmosphere, surf culture, and vibrant arts scene.' },
  { name: 'Rome', emoji: '🏛️', sub: 'Italy', description: 'The Eternal City is an open-air museum with the Colosseum, Vatican City, and the Trevi Fountain. Rome offers 3,000 years of history alongside incredible Italian food and coffee.' },
];

const fieldStyle = (focused: boolean, color = '#2251A3'): React.CSSProperties => ({
  width: '100%', padding: '0.9rem 1rem 0.9rem 2.7rem',
  borderRadius: 12, fontSize: '0.88rem',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  outline: 'none', transition: 'all 0.2s', color: '#1E293B',
  border: `2px solid ${focused ? color : '#E2E8F0'}`,
  background: focused ? '#F4F8FF' : '#F8FAFC',
});

export default function HomeScreen() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [destination, setDestination] = useState('');
  const [budget, setBudget] = useState('');
  const [days, setDays] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const selectedDest = destinations.find(d => d.name === destination);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (from && destination && budget && days) {
      navigate('/loading', { state: { from, destination, budget, days } });
    }
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F8FF', paddingBottom: '6rem' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)',
        padding: '3.5rem 1.5rem 2rem',
        borderRadius: '0 0 32px 32px',
      }}>
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500, marginBottom: '0.3rem' }}>
            Good day, Traveller 👋
          </p>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(1.8rem, 6vw, 2.4rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            Where are you<br />headed next?
          </h1>
        </motion.div>
      </div>

      <div style={{ padding: '1.5rem' }}>

        {/* Destination Chips */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Popular Destinations
          </p>
          <div style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '0.25rem' }} className="hide-scrollbar">
            {destinations.map((d, i) => (
              <motion.button key={i} onClick={() => setDestination(d.name)} whileTap={{ scale: 0.95 }}
                style={{
                  flexShrink: 0,
                  background: destination === d.name ? 'linear-gradient(135deg, #1A3C6E, #2251A3)' : 'white',
                  border: destination === d.name ? '2px solid transparent' : '2px solid #E2E8F0',
                  borderRadius: 16, padding: '0.75rem 1rem', cursor: 'pointer', textAlign: 'left',
                  boxShadow: destination === d.name ? '0 4px 16px rgba(34,81,163,0.3)' : '0 2px 8px rgba(26,60,110,0.06)',
                  transition: 'all 0.2s', minWidth: 90,
                }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{d.emoji}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8rem', fontWeight: 600, color: destination === d.name ? 'white' : '#1E293B' }}>{d.name}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.65rem', color: destination === d.name ? 'rgba(255,255,255,0.65)' : '#94A3B8', marginTop: '0.1rem' }}>{d.sub}</div>
              </motion.button>
            ))}
          </div>

          {/* Destination description */}
          <AnimatePresence mode="wait">
            {selectedDest && (
              <motion.div
                key={selectedDest.name}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'white', borderRadius: 16,
                  padding: '1rem 1.1rem', marginTop: '0.75rem',
                  border: '1px solid #EBF2FF',
                  boxShadow: '0 2px 10px rgba(26,60,110,0.07)',
                  display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: '1.8rem', lineHeight: 1, flexShrink: 0 }}>{selectedDest.emoji}</span>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.82rem', fontWeight: 700, color: '#1A3C6E', marginBottom: '0.25rem' }}>
                    {selectedDest.name}, {selectedDest.sub}
                  </p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.78rem', color: '#64748B', lineHeight: 1.6 }}>
                    {selectedDest.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: 'white', borderRadius: 24, padding: '1.5rem',
            boxShadow: '0 4px 24px rgba(26,60,110,0.1)',
            marginTop: '1.25rem', border: '1px solid #EBF2FF',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Sparkles size={16} color="#2251A3" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#1E293B' }}>
              Plan with AI
            </span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* From */}
            <div>
              <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>
                Flying From
              </label>
              <div style={{ position: 'relative' }}>
                <PlaneTakeoff size={15} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: focused === 'from' ? '#2251A3' : '#94A3B8', transition: 'color 0.2s' }} />
                <input type="text" value={from} onChange={e => setFrom(e.target.value)}
                  onFocus={() => setFocused('from')} onBlur={() => setFocused(null)}
                  placeholder="e.g. Mumbai, Delhi, Bangalore..."
                  required style={fieldStyle(focused === 'from')} />
              </div>
            </div>

            {/* Destination */}
            <div>
              <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>
                Destination
              </label>
              <div style={{ position: 'relative' }}>
                <MapPin size={15} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: focused === 'dest' ? '#2251A3' : '#94A3B8', transition: 'color 0.2s' }} />
                <input type="text" value={destination} onChange={e => setDestination(e.target.value)}
                  onFocus={() => setFocused('dest')} onBlur={() => setFocused(null)}
                  placeholder="e.g. Paris, Tokyo, Dubai..."
                  required style={fieldStyle(focused === 'dest')} />
              </div>
            </div>

            {/* Budget + Days */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>
                  Budget (INR)
                </label>
                <div style={{ position: 'relative' }}>
                  <IndianRupee size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: focused === 'budget' ? '#2251A3' : '#94A3B8', transition: 'color 0.2s' }} />
                  <input type="number" value={budget} onChange={e => setBudget(e.target.value)}
                    onFocus={() => setFocused('budget')} onBlur={() => setFocused(null)}
                    placeholder="150000" required
                    style={{ width: '100%', padding: '0.9rem 0.6rem 0.9rem 2.3rem', borderRadius: 12, fontSize: '0.85rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', transition: 'all 0.2s', color: '#1E293B', border: `2px solid ${focused === 'budget' ? '#2251A3' : '#E2E8F0'}`, background: focused === 'budget' ? '#F4F8FF' : '#F8FAFC' }} />
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>
                  No. of Days
                </label>
                <div style={{ position: 'relative' }}>
                  <Calendar size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: focused === 'days' ? '#2251A3' : '#94A3B8', transition: 'color 0.2s' }} />
                  <input type="number" value={days} onChange={e => setDays(e.target.value)}
                    onFocus={() => setFocused('days')} onBlur={() => setFocused(null)}
                    placeholder="5" min="1" max="30" required
                    style={{ width: '100%', padding: '0.9rem 0.6rem 0.9rem 2.3rem', borderRadius: 12, fontSize: '0.85rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', transition: 'all 0.2s', color: '#1E293B', border: `2px solid ${focused === 'days' ? '#2251A3' : '#E2E8F0'}`, background: focused === 'days' ? '#F4F8FF' : '#F8FAFC' }} />
                </div>
              </div>
            </div>

            {/* Preview pill */}
            <AnimatePresence>
              {from && destination && days && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ background: '#EBF2FF', borderRadius: 10, padding: '0.65rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <span style={{ fontSize: '1rem' }}>✈️</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.78rem', fontWeight: 600, color: '#1A3C6E' }}>
                    {from} → {destination} · {days} days
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #1A3C6E, #2251A3)',
                border: 'none', borderRadius: 14, color: 'white',
                padding: '1rem', fontSize: '0.95rem', fontWeight: 600,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.5rem',
                boxShadow: '0 4px 16px rgba(34,81,163,0.35)', marginTop: '0.25rem',
              }}
            >
              <Compass size={18} />
              Craft My Itinerary
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}