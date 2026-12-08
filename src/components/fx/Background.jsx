import React, { useEffect, useRef } from 'react';
import ParticleNetwork from './ParticleNetwork';

/**
 * Fundo fixo do site: manchas "aurora" em roxo/rosa, grade sutil,
 * rede de partículas e um brilho que acompanha o cursor (só no desktop).
 */
export default function Background() {
  const glowRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const glow = glowRef.current;
    if (!fine || !glow) return;

    let frame = null;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.style.setProperty('--x', `${e.clientX}px`);
        glow.style.setProperty('--y', `${e.clientY}px`);
        glow.style.opacity = '1';
      });
    };
    const onLeave = () => {
      glow.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Aurora */}
      <div className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] rounded-full bg-purple-400/30 blur-[110px] animate-aurora dark:bg-purple-700/25" />
      <div
        className="absolute -right-[15%] top-[20%] h-[50vmax] w-[50vmax] rounded-full bg-pink-300/30 blur-[120px] animate-aurora dark:bg-pink-600/15"
        style={{ animationDelay: '-6s', animationDuration: '22s' }}
      />
      <div
        className="absolute -bottom-[25%] left-[20%] h-[45vmax] w-[45vmax] rounded-full bg-fuchsia-300/25 blur-[120px] animate-aurora dark:bg-fuchsia-700/15"
        style={{ animationDelay: '-12s', animationDuration: '26s' }}
      />

      {/* Grade */}
      <div className="absolute inset-0 bg-grid opacity-70 dark:opacity-100" />

      {/* Partículas */}
      <ParticleNetwork />

      {/* Brilho do cursor */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(217, 70, 239, 0.10), transparent 45%)',
        }}
      />

      {/* Ruído para textura */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
