import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const colors = ['#22c7a9', '#38bdf8', '#668ff2', '#a99af5', '#ff7fae'];
let layer: HTMLDivElement | null = null;

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function spawn(node: HTMLElement, life: number) {
  if (!layer) return;
  layer.appendChild(node);
  window.setTimeout(() => node.remove(), life);
}

export function burst(x: number, y: number, count = 7, spread = 46) {
  if (!layer || reducedMotion() || layer.childElementCount > 120) return;
  const ring = document.createElement('span');
  ring.className = 'tap-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  spawn(ring, 650);
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const distance = spread * (0.6 + Math.random() * 0.7);
    const dot = document.createElement('span');
    dot.className = 'tap-dot';
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    dot.style.setProperty('--c', colors[i % colors.length]);
    if (i % 2) dot.style.borderRadius = '50%';
    spawn(dot, 750);
  }
}

export function floatText(x: number, y: number, text: string) {
  if (!layer || reducedMotion()) return;
  const label = document.createElement('span');
  label.className = 'tap-text';
  label.textContent = text;
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  spawn(label, 950);
}

export function TapLayer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    layer = ref.current;
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [data-no-tap]')) return;
      const interactive = target?.closest('a, button, summary, [role="button"]');
      burst(event.clientX, event.clientY, interactive ? 8 : 5, interactive ? 52 : 34);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => { window.removeEventListener('pointerdown', onDown); layer = null; };
  }, []);
  return <div className="tap-layer" ref={ref} aria-hidden="true" />;
}

export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.spot');
        if (!target) return;
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        target.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', onMove); };
  }, []);
}

export function Backdrop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <>
    <motion.div className="fx-scroll-bar" style={{ scaleX }} aria-hidden="true" />
    <div className="fx-backdrop" aria-hidden="true">
      <div className="fx-grid" />
      <div className="fx-orb fx-orb-a" /><div className="fx-orb fx-orb-b" /><div className="fx-orb fx-orb-c" />
    </div>
  </>;
}
