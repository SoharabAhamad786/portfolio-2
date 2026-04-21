import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CONTACTS = [
  { label: 'Email', val: 'sohrabahmadahmad60@gmail.com', href: 'mailto:sohrabahmadahmad60@gmail.com', col: '#ff6b00', copy: true },
  { label: 'Phone', val: '+91 8310267805', href: 'tel:8310267805', col: '#ffaa00', copy: true },
  { label: 'LinkedIn', val: 'linkedin.com/in/soharabahamad786', href: 'https://linkedin.com/in/soharabahamad786', col: '#00d4ff', copy: false },
  { label: 'GitHub', val: 'github.com/SoharabAhamad786', href: 'https://github.com/SoharabAhamad786', col: '#a78bfa', copy: false },
];

const INTERESTS = ['Data Storytelling', 'Hackathons', 'Open-Source', 'New Languages', 'Photo Editing'];

export default function Contact() {
  const [copied, setCopied] = useState('');

  const doCopy = (val, label) => {
    navigator.clipboard.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section id="contact" style={{ padding: '8rem 5vw 5rem', background: 'radial-gradient(ellipse at 50% 100%, rgba(255,107,0,0.08) 0%, transparent 65%)', position: 'relative' }}>
      {/* Grid bg */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(255,107,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.025) 1px, transparent 1px)', backgroundSize: '70px 70px' }} />

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', justifyContent: 'center' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,107,0,0.2)' }} />
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em' }}>05 — Contact</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,107,0,0.2)' }} />
          </div>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(3rem, 8vw, 6.5rem)', color: '#fff', letterSpacing: '0.04em', lineHeight: 0.9, margin: '0 0 1rem' }}>
            LET'S BUILD<br /><span style={{ WebkitTextStroke: '2px #ff6b00', color: 'transparent' }}>TOGETHER</span>
          </h2>
          <p style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '0.95rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.9, maxWidth: 480, margin: '0 auto 3rem' }}>
            Open to internships, collaborations, and interesting data problems. I reply fast.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '4rem', textAlign: 'left' }}>
          {CONTACTS.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <motion.a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                whileHover={{ scale: 1.03, y: -3 }}
                style={{ display: 'block', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, background: 'rgba(255,255,255,0.02)', textDecoration: 'none', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = c.col + '35'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: c.col, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 0.5rem' }}>{c.label}</p>
                <p style={{ fontFamily: 'Outfit', fontWeight: 500, fontSize: '0.8rem', color: '#fff', margin: 0, wordBreak: 'break-all', lineHeight: 1.5 }}>{c.val}</p>
              </motion.a>
              {c.copy && (
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => doCopy(c.val, c.label)}
                  style={{ marginTop: '0.4rem', width: '100%', padding: '0.45rem', background: 'none', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 6, cursor: 'pointer', fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '0.1em', color: copied === c.label ? c.col : 'rgba(255,255,255,0.25)', transition: 'color 0.2s' }}>
                  {copied === c.label ? '✓ Copied!' : 'Copy'}
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Interests</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem' }}>
            {INTERESTS.map(t => (
              <motion.span key={t} whileHover={{ borderColor: 'rgba(255,107,0,0.4)', color: 'rgba(255,255,255,0.7)' }}
                style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', padding: '0.35rem 0.9rem', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 100, color: 'rgba(255,255,255,0.35)', transition: 'all 0.2s' }}>
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,107,0,0.08)' }}>
        <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.05em' }}>
          © 2025 <span style={{ color: '#ff6b00' }}>Soharab Ahamad</span> · Built with React + Three.js + Framer Motion
        </p>
      </div>
    </section>
  );
}
