import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #050508; color: #fff; overflow-x: hidden; }

  * { cursor: none !important; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #050508; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(#ff6b00, #ffaa00); border-radius: 2px; }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  @media (max-width: 768px) {
    .desk-nav { display: none !important; }
    .mob-btn { display: block !important; }
  }
`;

function Cursor() {
  const dot = useRef({ x: 0, y: 0 });
  const trail = useRef({ x: 0, y: 0 });
  const dotEl = useRef(null);
  const trailEl = useRef(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e) => { dot.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', move);

    let raf;
    const animate = () => {
      trail.current.x += (dot.current.x - trail.current.x) * 0.1;
      trail.current.y += (dot.current.y - trail.current.y) * 0.1;

      if (dotEl.current) {
        dotEl.current.style.left = dot.current.x - 5 + 'px';
        dotEl.current.style.top = dot.current.y - 5 + 'px';
      }
      if (trailEl.current) {
        trailEl.current.style.left = trail.current.x - 20 + 'px';
        trailEl.current.style.top = trail.current.y - 20 + 'px';
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('mousedown', d);
    window.addEventListener('mouseup', u);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', d);
      window.removeEventListener('mouseup', u);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotEl} style={{
        position: 'fixed', zIndex: 99999, pointerEvents: 'none',
        width: 10, height: 10, borderRadius: '50%',
        background: down ? '#ffaa00' : '#ff6b00',
        boxShadow: `0 0 ${down ? 20 : 12}px ${down ? '#ffaa00' : '#ff6b00'}`,
        transform: `scale(${down ? 1.6 : 1})`,
        transition: 'background 0.15s, box-shadow 0.15s, transform 0.15s',
      }} />
      <div ref={trailEl} style={{
        position: 'fixed', zIndex: 99998, pointerEvents: 'none',
        width: 40, height: 40, borderRadius: '50%',
        border: '1px solid rgba(255,107,0,0.45)',
        transform: `scale(${down ? 0.7 : 1})`,
        transition: 'transform 0.15s',
      }} />
    </>
  );
}

export default function App() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.3 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Cursor />
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
