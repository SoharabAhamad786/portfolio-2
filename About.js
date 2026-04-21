import React from 'react';
import { motion } from 'framer-motion';

const FadeIn = ({ children, delay = 0, x = 0, y = 30 }) => (
  <motion.div initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true }} transition={{ duration: 0.7, delay }}>
    {children}
  </motion.div>
);

const SectionLabel = ({ n, text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em' }}>{n}</span>
    <div style={{ flex: 1, height: 1, background: 'rgba(255,107,0,0.2)' }} />
    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{text}</span>
  </div>
);

const langs = [
  { l: 'English', lv: 'Fluent', w: 90 },
  { l: 'Urdu', lv: 'Native', w: 100 },
  { l: 'Kannada', lv: 'Highly Proficient', w: 85 },
  { l: 'Hindi', lv: 'Highly Proficient', w: 85 },
];

const edu = [
  { yr: '2023 – 2027', deg: 'B.E. in AI & Data Science', inst: 'Sambhram Institute of Technology, Bengaluru', note: '3rd Year · 6th Sem · ML, Data Structures, DBMS, Stats, Deep Learning', col: '#ff6b00' },
  { yr: '2021 – 2023', deg: 'Pre-University Course (Science – PCME)', inst: 'BEL Comp PU College, Jalahalli', note: '', col: '#ffaa00' },
  { yr: '2018 – 2021', deg: 'Karnataka Secondary Education (KSEEB)', inst: 'Government Junior College, Bengaluru', note: '', col: '#ff4444' },
];

export default function About() {
  return (
    <section id="about" style={{ padding: '8rem 5vw', position: 'relative', background: 'radial-gradient(ellipse at 90% 50%, rgba(255,107,0,0.05) 0%, transparent 60%)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <FadeIn>
          <SectionLabel n="01" text="About" />
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#fff', letterSpacing: '0.04em', lineHeight: 0.95, margin: '0 0 4rem' }}>
            BUILDING INTELLIGENT<br />
            <span style={{ WebkitTextStroke: '1.5px rgba(255,107,0,0.5)', color: 'transparent' }}>DATA PRODUCTS</span>
          </h2>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '5rem', alignItems: 'start' }}>
          <div>
            <FadeIn delay={0.1}>
              <p style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '1rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>
                I'm a <span style={{ color: '#ff6b00', fontWeight: 600 }}>3rd-year AI & Data Science student</span> at Sambhram Institute of Technology, Bengaluru — building production-grade ML pipelines, MLOps platforms, and LLM-powered data quality systems.
              </p>
              <p style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '1rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>
                From auto-generating validation rules using <span style={{ color: '#ffaa00', fontWeight: 600 }}>Groq's Llama 3</span>, to building clinical AI with WHO-grounded RAG, to real-time crowd monitoring with YOLO — I thrive at the intersection of data engineering and intelligent systems.
              </p>
              <p style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '1rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)' }}>
                I'm passionate about <span style={{ color: '#ff6b00', fontWeight: 600 }}>data storytelling</span>, hackathons, open-source, and building tools that make a measurable real-world difference.
              </p>
            </FadeIn>

            {/* Quick facts */}
            <FadeIn delay={0.25}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', marginTop: '2.5rem', border: '1px solid rgba(255,107,0,0.12)', borderRadius: 8, overflow: 'hidden' }}>
                {[
                  { k: 'Location', v: 'Bengaluru, India' },
                  { k: 'Email', v: 'sohrabahmadahmad60\n@gmail.com' },
                  { k: 'Phone', v: '+91 8310267805' },
                  { k: 'Availability', v: 'Open to Internships' },
                ].map(({ k, v }) => (
                  <div key={k} style={{ padding: '1rem 1.2rem', background: 'rgba(255,255,255,0.02)', borderRight: '1px solid rgba(255,107,0,0.08)' }}>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: '#ff6b00', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{k}</div>
                    <div style={{ fontFamily: 'Outfit', fontWeight: 400, fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', whiteSpace: 'pre-line' }}>{v}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div>
            {/* Education */}
            <FadeIn delay={0.2} x={30}>
              <div style={{ marginBottom: '2.5rem' }}>
                <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Education</p>
                <div style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '1px solid rgba(255,107,0,0.2)' }}>
                  {edu.map((e, i) => (
                    <div key={e.yr} style={{ marginBottom: i < edu.length - 1 ? '2rem' : 0, position: 'relative' }}>
                      <div style={{ position: 'absolute', left: -22, top: 4, width: 9, height: 9, borderRadius: '50%', background: e.col, boxShadow: `0 0 12px ${e.col}80` }} />
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: e.col, letterSpacing: '0.08em' }}>{e.yr}</span>
                      <p style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.92rem', color: '#fff', margin: '0.3rem 0 0.1rem' }}>{e.deg}</p>
                      <p style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>{e.inst}</p>
                      {e.note && <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', margin: '0.4rem 0 0', lineHeight: 1.6 }}>{e.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Languages */}
            <FadeIn delay={0.35} x={30}>
              <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>Languages</p>
              {langs.map(({ l, lv, w }) => (
                <div key={l} style={{ marginBottom: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: '0.85rem', color: '#fff' }}>{l}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)' }}>{lv}</span>
                  </div>
                  <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${w}%` }} viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                      style={{ height: '100%', background: 'linear-gradient(90deg, #ff6b00, #ffaa00)', borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
