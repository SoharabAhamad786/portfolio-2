import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECTS = [
  {
    id: 1, year: '2025',
    title: 'AI-Powered Data Quality Monitor',
    sub: 'LLM + Great Expectations',
    cat: 'Data Engineering',
    col: '#ff6b00',
    icon: '🔬',
    stack: ['Python', 'Groq API', 'Llama 3', 'Great Expectations', 'FastAPI', 'Airflow', 'Streamlit', 'SQLite', 'Docker', 'Slack Webhooks'],
    bullets: [
      'Auto-generates 18+ GE validation rules from dataset schema using Groq API (Llama 3-8B) — 100% manual rule authoring eliminated',
      'Pandas schema profiler processes 5,000+ e-commerce records (26 columns) fed to LLM via engineered prompts',
      'Pure-Pandas fallback validator detected 9 critical issues: 55 null customer IDs, 40 negative prices, 464 missing categories',
      'FastAPI REST layer (4 endpoints) + Streamlit dashboard for on-demand pipeline triggering and AI incident reports',
      'Full pipeline orchestrated via Apache Airflow DAG with Slack/email alerting on configurable pass-rate threshold',
    ],
  },
  {
    id: 2, year: '2025',
    title: 'The Drifting Oracle',
    sub: 'Credit Risk MLOps Platform',
    cat: 'MLOps',
    col: '#ffaa00',
    icon: '⚖️',
    stack: ['Python', 'MLflow', 'Scikit-learn', 'Streamlit', 'Databricks', 'Unity Catalog', 'Delta Lake', 'PyYAML'],
    bullets: [
      '5-phase credit risk pipeline: baseline training on Home Credit data, MLflow experiment tracking, Model Registry',
      'PSI drift detector comparing training vs German Credit batch — auto-retrains when drift exceeds threshold',
      'Champion vs Challenger automatic promotion logic, reducing manual model governance overhead',
      'LLM loan rejection explanations evaluated with mlflow.evaluate() against curated RBI/SEBI reference rules',
      'Full governance lineage persisted to Unity Catalog Delta tables on Databricks',
      'Interactive Streamlit dashboard: drift viz, retraining outputs, RAG explanations, live monitoring',
    ],
  },
  {
    id: 3, year: '2024',
    title: 'HealthGuard AI',
    sub: 'Clinical Risk & Document Intelligence',
    cat: 'AI / ML',
    col: '#ff4444',
    icon: '🏥',
    stack: ['Python', 'Streamlit', 'Scikit-learn', 'RandomForest', 'Plotly', 'SQLite', 'PyPDF', 'Google Generative AI', 'TF-IDF RAG'],
    bullets: [
      'WHO-grounded rule engine + RandomForest hybrid health risk scores from 9 patient vitals (cardiovascular, diabetes, weight)',
      'Document AI pipeline: extracts HbA1c, LDL, creatinine, BP from PDF lab reports and reconciles against live risk analysis',
      'Empathic clinical chatbot with sentiment-aware responses, confidence scoring, and WHO-guided RAG (Gemini embedding fallback)',
      'Longitudinal health timeline via SQLite, tracking hybrid/WHO/ML scores with Plotly trends and 7-day action plans',
    ],
  },
  {
    id: 4, year: '2024',
    title: 'CrowdGuard AI',
    sub: 'Real-Time Crowd Monitoring',
    cat: 'Computer Vision',
    col: '#a78bfa',
    icon: '📡',
    stack: ['Python', 'YOLO (Ultralytics)', 'OpenCV', 'Streamlit', 'REST API'],
    bullets: [
      'YOLO-based real-time person detection on uploaded video streams and live camera input',
      'OpenCV pipeline handles pre-recorded video uploads and live webcam with configurable confidence thresholds',
      'Streamlit interface with real-time detection display and crowd density alerts on configurable count threshold',
    ],
  },
  {
    id: 5, year: '2024',
    title: 'AI Mental Health Chatbot',
    sub: 'NLP Student Support System',
    cat: 'AI / NLP',
    col: '#00d4ff',
    icon: '🧠',
    stack: ['Python', 'Flask', 'NLTK', 'spaCy', 'SQLite', 'MongoDB', 'HTML', 'CSS'],
    bullets: [
      'NLP chatbot for student mental health: NLTK + spaCy intent classification across 15+ conversational categories, sub-200ms response',
      'Full-stack app: HTML/CSS frontend, dual-database backend (SQLite sessions + MongoDB logs)',
      'Load-tested with 50+ concurrent users',
    ],
  },
  {
    id: 6, year: '2024',
    title: 'Fog Detection & Obstacle Alert',
    sub: 'Embedded Safety System',
    cat: 'Embedded Systems',
    col: '#10b981',
    icon: '🚗',
    stack: ['Arduino Uno', 'Ultrasonic Sensor', 'Servo Motor', 'C/C++', 'Processing (Java)'],
    bullets: [
      '180° servo scanning with ultrasonic sensor detecting obstacles up to 400 cm in real time',
      'Multi-alert system: buzzer + LED signals for immediate driver notification in low-visibility fog',
      'Processing (Java) simulation interface for sensor data visualisation and obstacle mapping',
    ],
  },
  {
    id: 7, year: '2025',
    title: 'Weather & Road Accident Study',
    sub: 'Data Analysis & BI',
    cat: 'Data Science',
    col: '#f59e0b',
    icon: '🌦️',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Power BI'],
    bullets: [
      'Analyzed 10,000+ traffic accident records across 5 weather conditions',
      'Identified 3 critical high-risk time windows responsible for 68% of accidents in low-visibility conditions',
      'Interactive Power BI dashboard with 6 visualisations: heatmaps, time-series, geo-scatter for non-technical stakeholders',
    ],
  },
];

const CATS = ['All', 'Data Engineering', 'MLOps', 'AI / ML', 'Computer Vision', 'AI / NLP', 'Embedded Systems', 'Data Science'];

function ProjectCard({ p, open, toggle }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={toggle}
      style={{
        border: `1px solid ${open ? p.col + '40' : 'rgba(255,255,255,0.05)'}`,
        borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
        background: open ? `${p.col}06` : 'rgba(255,255,255,0.01)',
        transition: 'border-color 0.3s, background 0.3s', position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: open ? `linear-gradient(90deg, transparent, ${p.col}, transparent)` : 'transparent', transition: 'all 0.3s' }} />
      <div style={{ padding: '1.8rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{p.icon}</span>
            <div>
              <div style={{ display: 'flex', gap: '0.7rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: p.col, letterSpacing: '0.1em', textTransform: 'uppercase', border: `1px solid ${p.col}40`, padding: '0.2rem 0.5rem', borderRadius: 3 }}>{p.cat}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)' }}>{p.year}</span>
              </div>
              <h3 style={{ fontFamily: 'Outfit', fontWeight: 700, color: '#fff', margin: 0, fontSize: '1.05rem' }}>{p.title}</h3>
              <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', margin: '0.2rem 0 0' }}>{p.sub}</p>
            </div>
          </div>
          <motion.span animate={{ rotate: open ? 45 : 0 }} style={{ color: p.col, fontSize: '1.5rem', fontWeight: 300, flexShrink: 0, lineHeight: 1 }}>+</motion.span>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }} style={{ overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', marginTop: '1.5rem', alignItems: 'start' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {p.bullets.map((b, i) => (
                    <li key={i} style={{ fontFamily: 'Outfit', fontWeight: 300, fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, padding: '0.3rem 0', display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                      <span style={{ color: p.col, flexShrink: 0, marginTop: 2 }}>→</span>{b}
                    </li>
                  ))}
                </ul>
                <div style={{ minWidth: 160 }}>
                  <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.6rem', color: p.col, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Stack</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {p.stack.map(t => (
                      <span key={t} style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', background: `${p.col}10`, border: `1px solid ${p.col}20`, padding: '0.2rem 0.6rem', borderRadius: 3, whiteSpace: 'nowrap' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(1);
  const [filter, setFilter] = useState('All');

  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <section id="projects" style={{ padding: '8rem 5vw', background: 'radial-gradient(ellipse at 80% 80%, rgba(255,107,0,0.05) 0%, transparent 60%)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', color: '#ff6b00', letterSpacing: '0.15em' }}>03</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,107,0,0.2)' }} />
          </div>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#fff', letterSpacing: '0.04em', lineHeight: 0.9, margin: '0 0 0.5rem' }}>
            7 PRODUCTION<br /><span style={{ WebkitTextStroke: '1.5px rgba(255,107,0,0.5)', color: 'transparent' }}>PROJECTS</span>
          </h2>
          <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)' }}>Click a project to expand details</p>
        </motion.div>

        {/* Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.5rem' }}>
          {CATS.map(c => (
            <motion.button key={c} whileHover={{ scale: 1.05 }} onClick={() => setFilter(c)}
              style={{
                fontFamily: 'JetBrains Mono', fontSize: '0.65rem', padding: '0.4rem 0.9rem',
                border: `1px solid ${filter === c ? '#ff6b00' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: 4, background: filter === c ? 'rgba(255,107,0,0.12)' : 'transparent',
                color: filter === c ? '#ff6b00' : 'rgba(255,255,255,0.4)', cursor: 'pointer', letterSpacing: '0.08em',
                transition: 'all 0.2s',
              }}>
              {c}
            </motion.button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {shown.map(p => (
            <ProjectCard key={p.id} p={p} open={open === p.id} toggle={() => setOpen(open === p.id ? null : p.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
