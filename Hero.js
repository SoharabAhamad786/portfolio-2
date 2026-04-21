import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Scene3D from './Scene3D';

const ROLES = [
  'Data Scientist',
  'Data Engineer',
  'MLOps Builder',
  'AI Systems Developer',
  'LLM Pipeline Architect',
];

const STATS = [
  { n: '7', label: 'End-to-End Projects' },
  { n: '10K+', label: 'Records Analyzed' },
  { n: '18+', label: 'GE Rules Auto-Generated' },
  { n: '4', label: 'Certifications' },
];

export default function Hero() {
  const [ri, setRi] = useState(0);
  const [shown, setShown] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const cur = ROLES[ri];
    if (isTyping) {
      if (shown.length < cur.length) {
        const t = setTimeout(() => setShown(cur.slice(0, shown.length + 1)), 70);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (shown.length > 0) {
        const t = setTimeout(() => setShown(shown.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRi(i => (i + 1) % ROLES.length);
        setIsTyping(true);
      }
    }
  }, [shown, isTyping, ri]);

  return (
    <section id="home" style={{
      position: 'relative', height: '100vh',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
    }}>
      <Scene3D />

      {/* Scanline overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
      }} />

      {/* Left gradient fade */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '55%',
        background: 'linear-gradient(90deg, rgba(5,5,8,0.97) 0%, rgba(5,5,8,0.85) 60%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '0 5vw', maxWidth: 680 }}>
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
            <div style={{ width: 28, height: 1, background: '#ff6b00' }} />
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#ff6b00', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Aspiring Data Scientist & Engineer
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(4rem, 10vw, 8rem)', lineHeight: 0.9, color: '#fff', letterSpacing: '0.03em', margin: 0 }}
        >
          SOHARAB<br />
          <span style={{ WebkitTextStroke: '2px #ff6b00', color: 'transparent' }}>AHAMAD</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          style={{ fontFamily: 'JetBrains Mono', fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)', color: '#ffaa00', margin: '1.5rem 0', minHeight: '1.8em' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>&gt; </span>{shown}
          <span style={{ animation: 'blink 0.9s step-end infinite', color: '#ff6b00' }}>█</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.6 }}
          style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.55)', maxWidth: 500, marginBottom: '2.5rem' }}>
          3rd-year AI & DS student building production-grade ML pipelines, MLOps platforms, and LLM-powered data systems with real-world impact.
        </motion.p>

        {/* Stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.8rem', marginBottom: '2.5rem' }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{ borderLeft: `2px solid ${i === 0 ? '#ff6b00' : 'rgba(255,255,255,0.08)'}`, paddingLeft: '0.8rem' }}>
              <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', color: '#ff6b00', lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', marginTop: '0.2rem', lineHeight: 1.4 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <motion.a href="mailto:sohrabahmadahmad60@gmail.com"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,107,0,0.5)' }}
            whileTap={{ scale: 0.96 }}
            style={{ padding: '0.8rem 2rem', background: '#ff6b00', color: '#050508', fontFamily: 'Outfit', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '3px', textDecoration: 'none', display: 'inline-block' }}>
            Hire Me
          </motion.a>
          <motion.a href="https://github.com/SoharabAhamad786" target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.05, borderColor: '#ff6b00', color: '#ff6b00' }}
            style={{ padding: '0.8rem 2rem', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)', fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '3px', textDecoration: 'none', display: 'inline-block', transition: 'all 0.2s' }}>
            GitHub →
          </motion.a>
          <motion.a href="https://linkedin.com/in/soharabahamad786" target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.05, borderColor: '#ffaa00', color: '#ffaa00' }}
            style={{ padding: '0.8rem 2rem', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)', fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '3px', textDecoration: 'none', display: 'inline-block', transition: 'all 0.2s' }}>
            LinkedIn →
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}
          style={{ width: 1, height: 50, background: 'linear-gradient(to bottom, #ff6b00, transparent)' }} />
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>scroll</span>
      </motion.div>
    </section>
  );
}
