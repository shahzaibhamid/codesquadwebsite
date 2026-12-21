'use client';
import { useEffect, useState } from 'react';

// Simplified marks drawn inline (no external files). Swap in official brand
// SVGs here if you have them; keep viewBox 0 0 24 24.
const rays = Array.from({ length: 12 }, (_, k) => {
  const a = (k * 30 * Math.PI) / 180;
  const r1 = 3.2;
  const r2 = k % 2 ? 8.6 : 10.4;
  const f = (n) => n.toFixed(2);
  return `M${f(12 + r1 * Math.sin(a))} ${f(12 - r1 * Math.cos(a))}L${f(12 + r2 * Math.sin(a))} ${f(12 - r2 * Math.cos(a))}`;
}).join('');

const logos = {
  Claude: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#D97757" strokeWidth="2.4" strokeLinecap="round">
      <path d={rays} />
    </svg>
  ),
  ChatGPT: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.7">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <rect key={deg} x="9" y="2.6" width="6" height="11.4" rx="3" transform={`rotate(${deg} 12 12)`} />
      ))}
    </svg>
  ),
  Gemini: (
    <svg viewBox="0 0 24 24">
      <defs>
        <linearGradient id="aieGem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4285F4" />
          <stop offset=".55" stopColor="#9B72CB" />
          <stop offset="1" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path fill="url(#aieGem)" d="M12 2C12.6 7.4 16.6 11.4 22 12C16.6 12.6 12.6 16.6 12 22C11.4 16.6 7.4 12.6 2 12C7.4 11.4 11.4 7.4 12 2Z" />
    </svg>
  ),
  'Muse AI': (
    <svg viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="aieMuse" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path stroke="url(#aieMuse)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7 8.5C5 8.5 3.5 10.1 3.5 12S5 15.5 7 15.5C10.5 15.5 13.5 8.5 17 8.5C19 8.5 20.5 10.1 20.5 12S19 15.5 17 15.5C13.5 15.5 10.5 8.5 7 8.5Z" />
    </svg>
  ),
};

// Cycles through the AI platforms we build on, each with its logo, in the
// homepage hero's gradient script style ("on autopilot."). The underline
// redraws on every change. Screen readers get the full list once.
export default function ToolRotator({ words, suffix = '' }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [words.length]);

  // Every name sits in the same grid cell; only the current one is visible.
  // The cell is as wide as the longest name, so the headline never reflows.
  return (
    <span className="aie-rot">
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((word, n) => (
        <span key={n === i ? `on-${i}` : `off-${n}`} className={`aie-rot-item${n === i ? ' is-on' : ''}`} aria-hidden="true">
          <span className="aie-rot-word">
            {word}
            {n === i && (
              <svg className="aie-uline" viewBox="0 0 300 18" preserveAspectRatio="none" focusable="false">
                <defs>
                  <linearGradient id="aieUl" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#25c6b6" />
                  </linearGradient>
                </defs>
                <path pathLength="1" d="M3 11 C 28 2, 48 2, 72 9 S 118 17, 144 9 S 196 2, 222 9 S 270 16, 297 7" fill="none" stroke="url(#aieUl)" strokeWidth="4" strokeLinecap="round" />
              </svg>
            )}
          </span>
          {logos[word] && <span className="aie-rot-logo">{logos[word]}</span>}{suffix}
        </span>
      ))}
    </span>
  );
}
