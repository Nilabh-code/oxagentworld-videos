import {continueRender, delayRender} from 'remotion';
import {useEffect} from 'react';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/syne/800.css';

export const C = {
  accent: '#ff7a18',
  cyan: '#22d3ee',
  purple: '#a78bfa',
  green: '#4ade80',
  gold: '#fbbf24',
  red: '#f87171',
  ink: '#0a0a0f',
  white: '#f5f5f7',
  dim: '#9a9aa8',
};

export const F = {
  display: "'Space Grotesk', sans-serif",
  body: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
  swiss: "'Syne', sans-serif",
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export function useFontsReady() {
  const handle = delayRender('fonts');
  useEffect(() => {
    Promise.all([
      document.fonts.load("500 48px 'Space Grotesk'"),
      document.fonts.load("700 48px 'Space Grotesk'"),
      document.fonts.load("400 48px 'Inter'"),
      document.fonts.load("600 48px 'Inter'"),
      document.fonts.load("800 48px 'Inter'"),
      document.fonts.load("400 48px 'JetBrains Mono'"),
      document.fonts.load("700 48px 'JetBrains Mono'"),
      document.fonts.load("800 48px 'Syne'"),
    ]).then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
}

// Deterministic pseudo-random (same seed => same sequence every frame/render).
export function seededRng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}