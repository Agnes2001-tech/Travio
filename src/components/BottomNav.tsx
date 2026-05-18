import { NavLink } from 'react-router-dom';
import { Home, Hotel, Map, AlertCircle } from 'lucide-react';

const navItems = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/hotels', icon: Hotel, label: 'Hotels' },
  { to: '/places', icon: Map, label: 'Places' },
  { to: '/emergency', icon: AlertCircle, label: 'Help', emergency: true },
];

export default function BottomNav() {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
      background: 'rgba(255,255,255,0.95)',
      borderTop: '1px solid #E2E8F0',
      backdropFilter: 'blur(20px)',
      display: 'flex',
      boxShadow: '0 -4px 20px rgba(26,60,110,0.08)',
    }}>
      {navItems.map(({ to, icon: Icon, label, emergency }) => (
        <NavLink key={to} to={to} style={{ flex: 1, textDecoration: 'none' }}>
          {({ isActive }) => (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '0.75rem 0.5rem 0.6rem', position: 'relative',
            }}>
              {isActive && (
                <div style={{
                  position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                  width: 28, height: 3, borderRadius: '0 0 4px 4px',
                  background: emergency ? '#EF4444' : '#2251A3',
                }} />
              )}
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: isActive ? (emergency ? '#FEF2F2' : '#EBF2FF') : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}>
                <Icon size={20} style={{
                  color: isActive ? (emergency ? '#EF4444' : '#2251A3') : '#94A3B8',
                  transition: 'color 0.2s',
                }} />
              </div>
              <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.62rem', fontWeight: isActive ? 700 : 500,
                color: isActive ? (emergency ? '#EF4444' : '#2251A3') : '#94A3B8',
                marginTop: '0.2rem', transition: 'all 0.2s',
              }}>{label}</span>
            </div>
          )}
        </NavLink>
      ))}
    </div>
  );
}