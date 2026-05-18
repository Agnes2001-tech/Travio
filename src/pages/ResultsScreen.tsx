import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, Bed, MapPin, Cloud, AlertTriangle, CalendarDays, ArrowLeft, Star, Clock, AlertCircle, Phone, Shield, Plus } from 'lucide-react';

const tabs = [
  { id: 'itinerary', label: 'Itinerary', icon: CalendarDays },
  { id: 'flights',   label: 'Flights',   icon: Plane },
  { id: 'hotels',    label: 'Hotels',    icon: Bed },
  { id: 'places',    label: 'Places',    icon: MapPin },
  { id: 'weather',   label: 'Weather',   icon: Cloud },
  { id: 'emergency', label: 'Help',      icon: AlertTriangle },
] as const;

const cs: React.CSSProperties = {
  background: 'white', borderRadius: 20, padding: '1.25rem',
  boxShadow: '0 2px 12px rgba(26,60,110,0.08)',
  border: '1px solid #EBF2FF', marginBottom: '0.75rem',
};

const font = "'Plus Jakarta Sans', sans-serif";

const SL = ({ t }: { t: string }) => (
  <p style={{ fontFamily: font, fontSize: '0.75rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>{t}</p>
);

function buildItinerary(places: any[], days: number, dest: string) {
  const slots = [
    { label: 'Morning',   icon: '🌅', time: '9:00 AM' },
    { label: 'Afternoon', icon: '☀️', time: '1:00 PM' },
    { label: 'Evening',   icon: '🌆', time: '6:00 PM' },
  ];
  const fb = [
    `Explore the local neighbourhood of ${dest}`,
    'Visit a local market or food street',
    'Try a traditional local meal',
    'Visit a local café or rooftop bar',
    'Evening stroll through the city centre',
    'Shopping at local stores',
    'Museum or cultural centre visit',
    'Relaxing day at a park or waterfront',
    'Day trip to a nearby attraction',
    'Last-minute shopping and packing',
  ];
  return Array.from({ length: days }, (_, d) => ({
    day: d + 1,
    title: d === 0 ? 'Arrival Day' : d === days - 1 ? 'Departure Day' : `Day ${d + 1}`,
    slots: slots.map((s, j) => {
      const p = places[d % Math.max(places.length, 1)];
      return {
        ...s,
        activity:    j === 0 && p ? `Visit ${p.name}` : fb[(d * 3 + j) % fb.length],
        description: j === 0 && p ? (p.description || `Explore this iconic attraction in ${dest}.`) : null,
      };
    }),
  }));
}

export default function ResultsScreen() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { data, from, destination, days } = (location.state as any) || {};
  const [activeTab,   setActiveTab]   = useState<typeof tabs[number]['id']>('itinerary');
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  useEffect(() => { if (!data) navigate('/home'); }, [data, navigate]);
  if (!data) return null;

  const flights:   any[] = data?.flights || [];
  const hotels:    any[] = data?.hotels  || [];
  const places:    any[] = data?.places  || data?.places_to_visit || [];
  const weather          = data?.weather || data?.current_typical_weather_forecast || {};
  const emergency        = data?.emergency || data?.emergency_info || {};
  const numDays          = parseInt(days) || 3;
  const itinerary        = buildItinerary(places, numDays, destination);

  let hasIssue = false, issueMsg = '';
  const obs = data?.obstruction || data?.travel_obstruction;
  if (typeof obs === 'string') {
    hasIssue = !obs.toLowerCase().includes('no currently') && !obs.toLowerCase().includes('no major');
    issueMsg = obs;
  } else {
    hasIssue = obs?.hasObstruction || false;
    issueMsg = obs?.message || '';
  }

  const eContacts = [
    { icon: <Plus size={18} />,   bg: '#FEF2F2', color: '#EF4444', title: 'Nearest Hospital',    val: emergency?.hospital || emergency?.major_hospital || 'Unavailable' },
    { icon: <Shield size={18} />, bg: '#EFF6FF', color: '#3B82F6', title: 'Police Station',       val: emergency?.police   || emergency?.police_station  || 'Unavailable' },
    { icon: <Phone size={18} />,  bg: '#F0FDF4', color: '#10B981', title: 'Emergency Helpline',   val: emergency?.helpline || emergency?.helplines?.police || '112' },
  ];

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F8FF', paddingBottom: '6rem' }}>

      {/* ── Header ── */}
      <div style={{ background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)', padding: '3rem 1.5rem 1.25rem', borderRadius: '0 0 28px 28px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <button onClick={() => navigate('/home')} style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 10, padding: '0.5rem', cursor: 'pointer', display: 'flex', color: 'white' }}>
            <ArrowLeft size={18} />
          </button>
          <div>
            <p style={{ fontFamily: font, fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>{from} → {destination} · {days} days</p>
            <h1 style={{ fontFamily: font, fontSize: '1.3rem', fontWeight: 800, color: 'white' }}>Your Trip Plan ✈️</h1>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem', overflowX: 'auto' }} className="hide-scrollbar">
          {tabs.map(tab => {
            const Icon   = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: '1 0 auto', background: active ? 'white' : 'rgba(255,255,255,0.12)', border: 'none', borderRadius: 10, padding: '0.55rem 0.6rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', color: active ? '#1A3C6E' : 'rgba(255,255,255,0.75)' }}>
                <Icon size={14} />
                <span style={{ fontFamily: font, fontSize: '0.58rem', fontWeight: 600, whiteSpace: 'nowrap' }}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ padding: '1.25rem 1.5rem' }}>

        {hasIssue && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 16, padding: '1rem', marginBottom: '1rem', display: 'flex', gap: '0.75rem' }}>
            <AlertCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontFamily: font, fontSize: '0.78rem', fontWeight: 700, color: '#EF4444', marginBottom: '0.25rem' }}>Travel Alert</p>
              <p style={{ fontFamily: font, fontSize: '0.75rem', color: '#7F1D1D', lineHeight: 1.5 }}>{issueMsg}</p>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>

            {/* ITINERARY */}
            {activeTab === 'itinerary' && (
              <div>
                <SL t={`${numDays}-Day Itinerary · ${destination}`} />
                {itinerary.map((day, i) => (
                  <div key={i} style={{ marginBottom: '0.75rem' }}>
                    <button onClick={() => setExpandedDay(expandedDay === i ? null : i)} style={{ width: '100%', background: expandedDay === i ? 'linear-gradient(135deg, #1A3C6E, #2251A3)' : 'white', border: expandedDay === i ? '2px solid transparent' : '2px solid #EBF2FF', borderRadius: expandedDay === i ? '16px 16px 0 0' : 16, padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 12px rgba(26,60,110,0.08)', transition: 'all 0.25s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: expandedDay === i ? 'rgba(255,255,255,0.2)' : '#EBF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font, fontSize: '0.78rem', fontWeight: 800, color: expandedDay === i ? 'white' : '#1A3C6E' }}>
                          {day.day}
                        </div>
                        <div style={{ textAlign: 'left' }}>
                          <p style={{ fontFamily: font, fontSize: '0.9rem', fontWeight: 700, color: expandedDay === i ? 'white' : '#1E293B' }}>{day.title}</p>
                          <p style={{ fontFamily: font, fontSize: '0.7rem', color: expandedDay === i ? 'rgba(255,255,255,0.65)' : '#94A3B8' }}>{day.slots.length} activities planned</p>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: expandedDay === i ? 'white' : '#94A3B8' }}>{expandedDay === i ? '▲' : '▼'}</span>
                    </button>
                    <AnimatePresence>
                      {expandedDay === i && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} style={{ background: 'white', borderRadius: '0 0 16px 16px', border: '2px solid #EBF2FF', borderTop: 'none', overflow: 'hidden' }}>
                          {day.slots.map((slot, j) => (
                            <div key={j} style={{ padding: '1rem 1.25rem', borderTop: j > 0 ? '1px solid #F1F5F9' : 'none', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                              <div style={{ flexShrink: 0, width: 52, textAlign: 'center' }}>
                                <div style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{slot.icon}</div>
                                <p style={{ fontFamily: font, fontSize: '0.6rem', fontWeight: 600, color: '#94A3B8' }}>{slot.time}</p>
                              </div>
                              <div style={{ width: 2, background: '#EBF2FF', borderRadius: 2, alignSelf: 'stretch', flexShrink: 0 }} />
                              <div style={{ flex: 1 }}>
                                <p style={{ fontFamily: font, fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: slot.description ? '0.3rem' : 0 }}>{slot.label}: {slot.activity}</p>
                                {slot.description && <p style={{ fontFamily: font, fontSize: '0.75rem', color: '#64748B', lineHeight: 1.5 }}>{slot.description}</p>}
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}

            {/* FLIGHTS */}
            {activeTab === 'flights' && (
              <div>
                <SL t={`${flights.length} Options · ${from} → ${destination}`} />
                {flights.length > 0 ? flights.map((f: any, i: number) => (
                  <div key={i} style={cs}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EBF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Plane size={18} style={{ color: '#2251A3', transform: 'rotate(-45deg)' }} />
                        </div>
                        <div>
                          <p style={{ fontFamily: font, fontSize: '0.9rem', fontWeight: 700, color: '#1E293B' }}>{f?.airline || 'Unknown'}</p>
                          <p style={{ fontFamily: font, fontSize: '0.72rem', color: '#94A3B8' }}>{f?.flightNumber || f?.flight_number || 'N/A'}</p>
                        </div>
                      </div>
                      <span style={{ background: '#EBF2FF', borderRadius: 8, padding: '0.25rem 0.6rem', fontFamily: font, fontSize: '0.65rem', fontWeight: 600, color: '#2251A3' }}>{f?.type || 'Standard'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} style={{ color: '#94A3B8' }} />
                        <span style={{ fontFamily: font, fontSize: '0.78rem', color: '#475569' }}>{f?.duration || '--'}</span>
                      </div>
                      <span style={{ fontFamily: font, fontSize: '1.2rem', fontWeight: 800, color: '#1A3C6E' }}>₹{(f?.price || f?.price_inr)?.toLocaleString() || 'N/A'}</span>
                    </div>
                  </div>
                )) : <p style={{ fontFamily: font, fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', padding: '2rem 0' }}>No flight data available.</p>}
              </div>
            )}

            {/* HOTELS */}
            {activeTab === 'hotels' && (
              <div>
                <SL t={`${hotels.length} Properties`} />
                {hotels.map((h: any, i: number) => {
                  const am = Array.isArray(h?.amenities) ? h.amenities : (typeof h?.amenities === 'string' ? h.amenities.split(',') : []);
                  return (
                    <div key={i} style={cs}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                        <p style={{ fontFamily: font, fontSize: '1rem', fontWeight: 700, color: '#1E293B' }}>{h?.name}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: '#FFFBEB', borderRadius: 8, padding: '0.2rem 0.5rem' }}>
                          <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                          <span style={{ fontFamily: font, fontSize: '0.75rem', fontWeight: 700, color: '#92400E' }}>{h?.rating}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.35rem', marginBottom: '0.75rem' }}>
                        {am.slice(0, 4).map((a: string, j: number) => (
                          <span key={j} style={{ background: '#F1F5F9', borderRadius: 8, padding: '0.2rem 0.6rem', fontFamily: font, fontSize: '0.65rem', color: '#475569', fontWeight: 500 }}>{a.trim()}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #F1F5F9' }}>
                        <span style={{ fontFamily: font, fontSize: '0.75rem', color: '#94A3B8' }}>per night</span>
                        <span style={{ fontFamily: font, fontSize: '1.2rem', fontWeight: 800, color: '#1A3C6E' }}>₹{(h?.pricePerNight || h?.price_per_night_inr)?.toLocaleString() || 'N/A'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* PLACES */}
            {activeTab === 'places' && (
              <div>
                <SL t={`${places.length} Experiences`} />
                {places.map((p: any, i: number) => (
                  <div key={i} style={cs}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={15} style={{ color: '#2251A3', flexShrink: 0 }} />
                        <p style={{ fontFamily: font, fontSize: '0.95rem', fontWeight: 700, color: '#1E293B' }}>{p?.name}</p>
                      </div>
                      {p?.rating && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                          <span style={{ fontFamily: font, fontSize: '0.75rem', fontWeight: 600, color: '#92400E' }}>{p.rating}</span>
                        </div>
                      )}
                    </div>
                    <p style={{ fontFamily: font, fontSize: '0.8rem', color: '#64748B', lineHeight: 1.6 }}>{p?.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* WEATHER */}
            {activeTab === 'weather' && (
              <div style={{ ...cs, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #EBF2FF, #DBEAFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', fontSize: '2.5rem' }}>🌤️</div>
                <SL t="Current Conditions" />
                <p style={{ fontFamily: font, fontSize: '3rem', fontWeight: 800, color: '#1A3C6E', lineHeight: 1, marginBottom: '0.5rem' }}>{weather?.temperature || '--°C'}</p>
                <p style={{ fontFamily: font, fontSize: '1.1rem', fontWeight: 600, color: '#2251A3', marginBottom: '0.75rem' }}>{weather?.condition || weather?.conditions || 'Unknown'}</p>
                <p style={{ fontFamily: font, fontSize: '0.82rem', color: '#64748B', lineHeight: 1.6, maxWidth: 280, margin: '0 auto' }}>{weather?.summary || weather?.wind || 'Weather data unavailable'}</p>
              </div>
            )}

            {/* EMERGENCY */}
            {activeTab === 'emergency' && (
              <div>
                <SL t="Emergency Contacts" />
                {eContacts.map((item, i) => (
                  <div key={i} style={{ ...cs, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 14, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: item.color }}>
                      {item.icon}
                    </div>
                    <div>
                      <p style={{ fontFamily: font, fontSize: '0.72rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.title}</p>
                      <p style={{ fontFamily: font, fontSize: '0.88rem', fontWeight: 500, color: '#1E293B', marginTop: '0.2rem' }}>{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
