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
    // Altura fixa em 100lvh: no iPhone a barra do Safari aparece/some ao rolar,
    // e com inset-0 o fundo (e o canvas) seria redimensionado o tempo todo.
    <div className="pointer-events-none fixed left-0 top-0 -z-10 h-[100lvh] w-full overflow-hidden" aria-hidden="true">
      {/* Aurora: gradientes radiais em vez de filter: blur (bem mais leve no celular) */}
      <div
        className="absolute -left-[20%] -top-[25%] h-[75vmax] w-[75vmax] rounded-full animate-aurora will-change-transform"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--aurora-1)), transparent)' }}
      />
      <div
        className="absolute -right-[25%] top-[10%] h-[70vmax] w-[70vmax] rounded-full animate-aurora will-change-transform"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--aurora-2)), transparent)', animationDelay: '-6s', animationDuration: '22s' }}
      />
      <div
        className="absolute -bottom-[35%] left-[10%] h-[65vmax] w-[65vmax] rounded-full animate-aurora will-change-transform"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--aurora-3)), transparent)', animationDelay: '-12s', animationDuration: '26s' }}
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
      <svg className="fx-noise absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
