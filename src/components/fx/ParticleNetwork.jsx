import React, { useEffect, useRef } from 'react';

/**
 * Rede de partículas conectadas desenhada em <canvas>.
 * Agora é uma única instância fixa atrás de todo o site (antes havia uma
 * por seção), o que deixa a página bem mais leve.
 */
export default function ParticleNetwork({
  density = 11000,
  maxParticles = 70,
  linkDistance = 130,
  color = '168, 85, 247',
  accent = '236, 72, 153',
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.matchMedia('(max-width: 640px)').matches;

    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = null;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);
    const mouse = { x: null, y: null };
    const limit = isSmall ? Math.round(maxParticles * 0.45) : maxParticles;
    const linkDist = isSmall ? linkDistance * 0.8 : linkDistance;

    const makeParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 1 + Math.random() * 1.5,
      hot: Math.random() < 0.18, // algumas partículas em rosa
    });

    const resize = () => {
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      if (newW === width && Math.abs(newH - height) < 120 && particles.length) {
        // Mudança pequena de altura (barra do navegador no celular): ignora,
        // recriar o canvas aqui causava travadas durante a rolagem
        return;
      }
      width = newW;
      height = newH;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(limit, Math.max(12, Math.round((width * height) / density)));
      if (particles.length !== count) {
        particles = Array.from({ length: count }, makeParticle);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x <= 0 || p.x >= width) p.vx *= -1;
        if (p.y <= 0 || p.y >= height) p.vy *= -1;

        if (mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0.001) {
            const force = ((110 - dist) / 110) * 0.8;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            ctx.strokeStyle = `rgba(${color}, ${0.18 * (1 - dist / linkDist)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Linhas até o cursor
        if (mouse.x !== null) {
          const p = particles[i];
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dist < 180) {
            ctx.strokeStyle = `rgba(${accent}, ${0.28 * (1 - dist / 180)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hot ? accent : color}, 0.6)`;
        ctx.fill();
      }
    };

    // No celular desenha a ~30fps: o movimento é lento, ninguém percebe a diferença
    const frameGap = isSmall ? 1000 / 30 : 0;
    let last = 0;
    const loop = (now) => {
      if (!running) {
        frameId = null;
        return;
      }
      if (now - last >= frameGap) {
        last = now;
        draw();
      }
      frameId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!reduceMotion && frameId === null) frameId = requestAnimationFrame(loop);
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    const handleVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running) start();
    };

    resize();
    draw();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    start();

    return () => {
      running = false;
      if (frameId !== null) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [density, maxParticles, linkDistance, color, accent]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
