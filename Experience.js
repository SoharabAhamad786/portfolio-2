import React from 'react';
import { motion } from 'framer-motion';

const EXP = [
  {
    role: 'Data Science Intern',
    company: 'Skillcraft Technology',
    year: '2025',
    col: '#ff6b00',
    project: 'Weather & Road Condition Impact Study on Accidents',
    bullets: [
      'Conducted EDA on 10,000+ traffic accident records, engineered 8 time-based and weather-based features',
      'Delivered safety insights identifying peak accident windows and top 3 contributing road-condition factors',
      'Built Power BI visualisations presented to a 5-member technical team, translating findings into actionable safety recommendations',
    ],
  },
  {
    role: 'Innovation & Design Thinking',
    company: 'Comed Kares Innovation Hub',
    year: '2024',
    col: '#ffaa00',
    project: 'Fog Detection & Obstacle Alert System',
    bullets: [
      'Prototyped the Fog Detection system through 4 design sprints using human-centred design principles',
      'Refined sensor placement and alert thresholds across iterative testing cycles',
      'Presented working hardware prototype to panel of 8 industry mentors — commended for real-world road safety applicability',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '8rem 5vw', background: 'radial-gradient(ellipse at 10% 50%, rgba(255,107,0,0.04) 0%, transparent 60%)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em' }}>04</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,107,0,0.2)' }} />
          </div>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#fff', letterSpacing: '0.04em', lineHeight: 0.9, margin: 0 }}>
            WORK &<br /><span style={{ WebkitTextStroke: '1.5px rgba(255,107,0,0.5)', color: 'transparent' }}>EXPERIENCE</span>
          </h2>
        </motion.div>

        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, #ff6b00, #ffaa00, transparent)' }} />

          {EXP.map((e, i) => (
            <motion.div key={e.company}
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.2 }}
              style={{ paddingLeft: '3.5rem', marginBottom: '4rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: -6, top: 8, width: 13, height: 13, borderRadius: '50%', background: e.col, boxShadow: `0 0 20px ${e.col}70` }} />
              <div
                style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, background: 'rgba(255,255,255,0.01)', transition: 'all 0.3s' }}
                onMouseEnter={ev => { ev.currentTarget.style.borderColor = e.col + '30'; ev.currentTarget.style.background = `${e.col}05`; }}
                onMouseLeave={ev => { ev.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; ev.currentTarget.style.background = 'rgba(255,255,255,0.01)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.8rem' }}>
                  <div>
                    <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, color: '#fff', margin: 0, fontSize: '1.1rem' }}>{e.role}</h3>
                    <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', margin: '0.3rem 0 0' }}>{e.company}</p>
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', padding: '0.3rem 0.8rem', border: `1px solid ${e.col}40`, borderRadius: 4, color: e.col }}>{e.year}</span>
                </div>

                <div style={{ margin: '1rem 0', padding: '0.8rem 1rem', background: `${e.col}08`, borderRadius: 6, borderLeft: `2px solid ${e.col}50` }}>
                  <p style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.82rem', color: '#fff', margin: 0 }}>📌 {e.project}</p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {e.bullets.map((b, bi) => (
                    <li key={bi} style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, padding: '0.25rem 0', display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                      <span style={{ color: e.col, flexShrink: 0, marginTop: 2 }}>→</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
