import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Search, Loader2, Star, Bed } from 'lucide-react';

export default function HotelsScreen() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [hotels, setHotels] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { getHotels } = await import('../lib/gemini');
      const data = await getHotels(location);
      setHotels(Array.isArray(data) ? data : (data as any)?.hotels || []);
    } catch { setHotels([]); }
    finally { setLoading(false); }
  };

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
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Accommodations</p>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>Find Hotels</h1>
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <MapPin size={15} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: focused ? '#2251A3' : '#94A3B8' }} />
            <input type="text" value={location} onChange={e => setLocation(e.target.value)}
              onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
              placeholder="City or destination"
              style={{ width: '100%', padding: '0.9rem 1rem 0.9rem 2.8rem', border: `2px solid ${focused ? '#2251A3' : '#E2E8F0'}`, borderRadius: 12, fontSize: '0.88rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', background: focused ? '#F4F8FF' : 'white', color: '#1E293B' }} />
          </div>
          <motion.button whileTap={{ scale: 0.97 }} type="submit" disabled={loading}
            style={{ background: 'linear-gradient(135deg, #1A3C6E, #2251A3)', border: 'none', borderRadius: 12, padding: '0 1.25rem', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'white', boxShadow: '0 4px 12px rgba(34,81,163,0.3)' }}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
          </motion.button>
        </form>

        {loading && <div style={{ textAlign: 'center', padding: '3rem' }}><Loader2 size={32} style={{ color: '#2251A3', animation: 'spin 1s linear infinite' }} /></div>}

        {hotels && !loading && hotels.map((h: any, i: number) => {
          const amenities = Array.isArray(h?.amenities) ? h.amenities : (typeof h?.amenities === 'string' ? h.amenities.split(',') : []);
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: '0 2px 12px rgba(26,60,110,0.08)', border: '1px solid #EBF2FF', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EBF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bed size={18} style={{ color: '#2251A3' }} />
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.95rem', fontWeight: 700, color: '#1E293B' }}>{h?.name}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: '#FFFBEB', borderRadius: 8, padding: '0.2rem 0.5rem' }}>
                  <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 700, color: '#92400E' }}>{h?.rating}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.35rem', marginBottom: '0.75rem' }}>
                {amenities.slice(0, 4).map((a: string, j: number) => (
                  <span key={j} style={{ background: '#F1F5F9', borderRadius: 8, padding: '0.2rem 0.6rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.65rem', color: '#475569', fontWeight: 500 }}>{a.trim()}</span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', color: '#94A3B8' }}>per night</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.2rem', fontWeight: 800, color: '#1A3C6E' }}>₹{(h?.pricePerNight || h?.price_per_night_inr)?.toLocaleString()}</span>
              </div>
            </motion.div>
          );
        })}

        {!hotels && !loading && <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '2rem' }}>Search for hotels at your destination 🏨</p>}
        {hotels?.length === 0 && !loading && <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '2rem' }}>No hotels found.</p>}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}