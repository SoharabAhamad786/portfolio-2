import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NAV = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '1rem 3rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: scrolled ? 'rgba(5,5,8,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,107,0,0.12)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <motion.div whileHover={{ scale: 1.05 }} onClick={() => go('home')}
        style={{ cursor: 'pointer', fontFamily: 'Bebas Neue, sans-serif', fontSize: '1.6rem', letterSpacing: '0.1em', color: '#fff' }}>
        SOHARAB<span style={{ color: '#ff6b00' }}>.</span>
      </motion.div>

      {/* Desktop */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desk-nav">
        {NAV.map(n => (
          <button key={n} onClick={() => go(n)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem',
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: active === n.toLowerCase() ? '#ff6b00' : 'rgba(255,255,255,0.55)',
              borderBottom: active === n.toLowerCase() ? '1px solid #ff6b00' : '1px solid transparent',
              paddingBottom: '2px', transition: 'color 0.2s',
            }}
            onMouseEnter={e => { if (active !== n.toLowerCase()) e.target.style.color = '#fff'; }}
            onMouseLeave={e => { if (active !== n.toLowerCase()) e.target.style.color = 'rgba(255,255,255,0.55)'; }}
          >{n}</button>
        ))}
      </div>

      {/* Mobile toggle */}
      <button className="mob-btn" onClick={() => setOpen(!open)}
        style={{ background: 'none', border: '1px solid rgba(255,107,0,0.3)', borderRadius: 4, padding: '0.4rem 0.6rem', cursor: 'pointer', display: 'none' }}>
        <div style={{ width: 20, height: 1.5, background: '#ff6b00', marginBottom: 5 }} />
        <div style={{ width: 20, height: 1.5, background: '#ff6b00', marginBottom: 5 }} />
        <div style={{ width: 20, height: 1.5, background: '#ff6b00' }} />
      </button>

      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'rgba(5,5,8,0.98)', borderBottom: '1px solid rgba(255,107,0,0.15)', padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {NAV.map(n => (
            <button key={n} onClick={() => go(n)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'JetBrains Mono', fontSize: '0.8rem', color: '#fff', textAlign: 'left', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {n}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
