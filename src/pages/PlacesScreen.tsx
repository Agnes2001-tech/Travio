import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Star, Search } from 'lucide-react';

const staticPlaces = [
  { name: 'Eiffel Tower', location: 'Paris, France', rating: 4.8, emoji: '🗼', description: 'Iconic iron lattice tower on the Champ de Mars, offering breathtaking views of Paris.' },
  { name: 'Burj Khalifa', location: 'Dubai, UAE', rating: 4.7, emoji: '🏙️', description: "The world's tallest skyscraper with stunning panoramic views of the desert cityscape." },
  { name: 'Shibuya Crossing', location: 'Tokyo, Japan', rating: 4.6, emoji: '🚦', description: "The world's busiest pedestrian crossing, a vibrant symbol of modern Tokyo." },
  { name: 'Statue of Liberty', location: 'New York, USA', rating: 4.5, emoji: '🗽', description: 'Neoclassical sculpture on Liberty Island, an enduring symbol of freedom.' },
];

export default function PlacesScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const filtered = staticPlaces.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F8FF', paddingBottom: '6rem' }}>
      <div style={{
        background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)',
        padding: '3rem 1.5rem 1.5rem', borderRadius: '0 0 28px 28px',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 10, padding: '0.5rem', cursor: 'pointer', display: 'flex', color: 'white' }}>
          <ArrowLeft size={18} />
        </button>
        <div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Explore</p>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>Top Attractions</h1>
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
          <Search size={15} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: focused ? '#2251A3' : '#94A3B8' }} />
          <input type="text" placeholder="Search places..." value={query} onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.8rem', border: `2px solid ${focused ? '#2251A3' : '#E2E8F0'}`, borderRadius: 12, fontSize: '0.88rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', background: focused ? '#F4F8FF' : 'white', color: '#1E293B' }} />
        </div>

        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
          {filtered.length} Attractions
        </p>

        {filtered.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: '0 2px 12px rgba(26,60,110,0.08)', border: '1px solid #EBF2FF', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{p.emoji}</span>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#1E293B' }}>{p.name}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.15rem' }}>
                    <MapPin size={11} style={{ color: '#94A3B8' }} />
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.68rem', color: '#94A3B8' }}>{p.location}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: '#FFFBEB', borderRadius: 8, padding: '0.2rem 0.5rem', flexShrink: 0 }}>
                <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 700, color: '#92400E' }}>{p.rating}</span>
              </div>
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.8rem', color: '#64748B', lineHeight: 1.6, marginTop: '0.5rem' }}>{p.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}