import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, AlertTriangle, Search, Loader2, Plus, Shield, Phone } from 'lucide-react';

export default function EmergencyScreen() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [emergency, setEmergency] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    setLoading(true);
    try {
      const { getEmergencyInfo } = await import('../lib/gemini');
      const data = await getEmergencyInfo(location);
      setEmergency(data && Object.keys(data).length > 0 ? data : null);
    } catch { setEmergency(null); }
    finally { setLoading(false); }
  };

  const contacts = emergency ? [
    { icon: <Plus size={20} />, bg: '#FEF2F2', color: '#EF4444', title: 'Nearest Hospital', value: emergency.hospital || 'Unavailable' },
    { icon: <Shield size={20} />, bg: '#EFF6FF', color: '#3B82F6', title: 'Police Station', value: emergency.police || 'Unavailable' },
    { icon: <Phone size={20} />, bg: '#F0FDF4', color: '#10B981', title: 'Emergency Helpline', value: emergency.helpline || '112' },
  ] : [];

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F8FF', paddingBottom: '6rem' }}>
      <div style={{
        background: 'linear-gradient(145deg, #7F1D1D 0%, #DC2626 100%)',
        padding: '3rem 1.5rem 1.5rem', borderRadius: '0 0 28px 28px',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 10, padding: '0.5rem', cursor: 'pointer', display: 'flex', color: 'white' }}>
          <ArrowLeft size={18} />
        </button>
        <div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Safety First</p>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>Emergency Info</h1>
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <input type="text" value={location} onChange={e => setLocation(e.target.value)}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            placeholder="Enter city or country"
            style={{ flex: 1, padding: '0.9rem 1rem', border: `2px solid ${focused ? '#DC2626' : '#E2E8F0'}`, borderRadius: 12, fontSize: '0.88rem', fontFamily: "'Plus Jakarta Sans', sans-serif", outline: 'none', background: focused ? '#FFF5F5' : 'white', color: '#1E293B' }} />
          <motion.button whileTap={{ scale: 0.97 }} type="submit" disabled={loading}
            style={{ background: 'linear-gradient(135deg, #7F1D1D, #DC2626)', border: 'none', borderRadius: 12, padding: '0 1.25rem', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'white', boxShadow: '0 4px 12px rgba(220,38,38,0.3)' }}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
          </motion.button>
        </form>

        {loading && <div style={{ textAlign: 'center', padding: '3rem' }}><Loader2 size={32} style={{ color: '#DC2626', animation: 'spin 1s linear infinite' }} /></div>}

        {emergency && !loading && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
              Contacts for {location}
            </p>
            {contacts.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: '0 2px 12px rgba(26,60,110,0.08)', border: '1px solid #EBF2FF', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: item.color }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.7rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.title}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.92rem', fontWeight: 600, color: '#1E293B', marginTop: '0.2rem' }}>{item.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!emergency && !loading && (
          <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <AlertTriangle size={32} style={{ color: '#EF4444' }} />
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.4rem' }}>Stay Prepared</p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.82rem', color: '#94A3B8' }}>Search a location to view emergency contacts</p>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}