import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Plane, Phone } from 'lucide-react';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (phone.length > 0) navigate('/home');
  };

  return (
    <div style={{
      minHeight: '100dvh', background: 'white',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Top blue hero */}
      <div style={{
        background: 'linear-gradient(145deg, #1A3C6E 0%, #2251A3 100%)',
        padding: '4rem 2rem 3rem',
        borderRadius: '0 0 40px 40px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 200, height: 200, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', top: -50, right: -50,
        }} />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '1.5rem',
          }}>
            <Plane size={24} color="white" style={{ transform: 'rotate(-45deg)' }} />
          </div>
          <h1 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '2.2rem', fontWeight: 800, color: 'white',
            letterSpacing: '-0.02em', marginBottom: '0.5rem',
          }}>
            Welcome back ✈️
          </h1>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)', fontWeight: 400,
          }}>
            Your next adventure is just a tap away
          </p>
        </motion.div>
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{ flex: 1, padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column' }}
      >
        <h2 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '1.4rem', fontWeight: 700, color: '#1E293B',
          marginBottom: '0.4rem',
        }}>
          Enter your number
        </h2>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '0.85rem', color: '#94A3B8', marginBottom: '2rem',
        }}>
          We'll use this to keep your trips safe
        </p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Phone size={18} style={{
              position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
              color: focused ? '#2251A3' : '#94A3B8', transition: 'color 0.2s',
            }} />
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="+91 00000 00000"
              required
              style={{
                width: '100%', padding: '1rem 1rem 1rem 3rem',
                border: `2px solid ${focused ? '#2251A3' : '#E2E8F0'}`,
                borderRadius: 14, fontSize: '0.95rem',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                outline: 'none', transition: 'border-color 0.2s',
                background: focused ? '#F4F8FF' : 'white',
                color: '#1E293B',
              }}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #1A3C6E, #2251A3)',
              border: 'none', borderRadius: 14, color: 'white',
              padding: '1rem', fontSize: '0.95rem', fontWeight: 600,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '0.5rem',
              boxShadow: '0 4px 16px rgba(34,81,163,0.35)',
              marginTop: '0.5rem',
            }}
          >
            Continue
            <ArrowRight size={18} />
          </motion.button>
        </form>

        <p style={{
          textAlign: 'center', fontSize: '0.75rem', color: '#94A3B8',
          marginTop: 'auto', paddingTop: '2rem',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}>
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}