import React, { useState, FormEvent } from 'react';
import { ArrowLeft, Search, PlaneTakeoff, PlaneLanding, Calendar, Loader2, Plane, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const inputStyle = (focused: boolean): React.CSSProperties => ({
  width: '100%', padding: '0.9rem 1rem 0.9rem 2.8rem',
  border: `2px solid ${focused ? '#2251A3' : '#E2E8F0'}`,
  borderRadius: 12, fontSize: '0.88rem',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  outline: 'none', transition: 'all 0.2s',
  background: focused ? '#F4F8FF' : '#F8FAFC',
  color: '#1E293B',
});

export default function ManualSearchScreen() {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [flights, setFlights] = useState<any[] | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); setFlights(null);
    try {
      const { getFlights } = await import('../lib/gemini');
      const data = await getFlights(from, to, date);
      setFlights(Array.isArray(data) ? data : ((data as any)?.flights || []));
    } catch { setFlights([]); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F8FF', paddingBottom: '6rem' }}>
      <div style={{
        background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)',
        padding: '3rem 1.5rem 1.5rem', borderRadius: '0 0 28px 28px',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <button onClick={() => navigate(-1)} style={{
          background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: 10, padding: '0.5rem', cursor: 'pointer', display: 'flex', color: 'white',
        }}><ArrowLeft size={18} /></button>
        <div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Search</p>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>Flight Search</h1>
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: 'white', borderRadius: 24, padding: '1.5rem', boxShadow: '0 4px 24px rgba(26,60,110,0.1)', border: '1px solid #EBF2FF', marginBottom: '1.5rem' }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { key: 'from', label: 'From', icon: PlaneTakeoff, val: from, set: setFrom, placeholder: 'Origin city' },
              { key: 'to', label: 'To', icon: PlaneLanding, val: to, set: setTo, placeholder: 'Destination city' },
              { key: 'date', label: 'Date', icon: Calendar, val: date, set: setDate, placeholder: '', type: 'date' },
            ].map(({ key, label, icon: Icon, val, set, placeholder, type }) => (
              <div key={key}>
                <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                <div style={{ position: 'relative' }}>
                  <Icon size={15} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: focused === key ? '#2251A3' : '#94A3B8', transition: 'color 0.2s', zIndex: 1 }} />
                  <input type={type || 'text'} value={val} onChange={e => set(e.target.value)}
                    onFocus={() => setFocused(key)} onBlur={() => setFocused(null)}
                    placeholder={placeholder} required style={inputStyle(focused === key)} />
                </div>
              </div>
            ))}
            <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
              style={{
                background: loading ? '#94A3B8' : 'linear-gradient(135deg, #1A3C6E, #2251A3)',
                border: 'none', borderRadius: 14, color: 'white', padding: '1rem',
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9rem', fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                boxShadow: '0 4px 16px rgba(34,81,163,0.3)', marginTop: '0.25rem',
              }}>
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              {loading ? 'Searching...' : 'Search Flights'}
            </motion.button>
          </form>
        </motion.div>

        <AnimatePresence>
          {flights && flights.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                {flights.length} Flights Found
              </p>
              {flights.map((f: any, i: number) => (
                <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: '0 2px 12px rgba(26,60,110,0.08)', border: '1px solid #EBF2FF', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EBF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plane size={18} style={{ color: '#2251A3', transform: 'rotate(-45deg)' }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#1E293B' }}>{f?.airline || 'Unknown'}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.72rem', color: '#94A3B8' }}>{f?.flightNumber || f?.flight_number || 'N/A'}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} style={{ color: '#94A3B8' }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.78rem', color: '#475569' }}>{f?.duration || '--'}</span>
                    </div>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.2rem', fontWeight: 800, color: '#1A3C6E' }}>
                      ₹{(f?.price || f?.price_inr || 0).toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {flights?.length === 0 && !loading && (
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '2rem' }}>No flights found. Try a different date.</p>
        )}
        {!flights && !loading && (
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '2rem' }}>Search for available flights ✈️</p>
        )}
      </div>
    </div>
  );
}