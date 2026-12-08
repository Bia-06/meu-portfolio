const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Efeito de inclinação 3D que segue o mouse. Também define --mx / --my
 * (posição do mouse em %) para brilhos que acompanham o cursor.
 * Desativado em telas de toque e com "reduzir movimento".
 *
 * Uso: <div {...useTilt(8)} style={{ transform: 'rotateX(var(--rx)) rotateY(var(--ry))' }} />
 */
export function useTilt(max = 8) {
  const onPointerMove = (e) => {
    if (!canHover()) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  const onPointerLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return { onPointerMove, onPointerLeave };
}
