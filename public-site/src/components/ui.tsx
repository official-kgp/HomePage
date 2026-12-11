import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring, useTransform, type Variants } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: 'div' | 'section' | 'article' | 'li' }) {
  const Component = motion[as];
  return <Component className={className} initial={{ opacity: 0, y, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '0px 0px -60px 0px' }} transition={{ duration: 0.8, delay, ease }}>{children}</Component>;
}

const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

export function Stagger({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return <motion.div className={className} style={style} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -40px 0px' }}>{children}</motion.div>;
}

export function DiscordIcon() {
  return <svg className="discord-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.89 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.07 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.23 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42Z" /></svg>;
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'discord' | 'grad';
  size?: 'sm';
  external?: boolean;
  arrow?: string | null;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function Button({ href, children, variant = 'primary', size, external, arrow, icon, className, ariaLabel }: ButtonProps) {
  const mark = arrow === undefined ? (external ? '↗' : '→') : arrow;
  return <motion.a className={['btn', `btn-${variant}`, size ? `btn-${size}` : '', className ?? ''].join(' ').trim()} href={href}
    target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} aria-label={ariaLabel}
    whileHover={{ y: -3 }} whileTap={{ scale: 0.93, y: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
    {icon}<span>{children}</span>{mark && <b aria-hidden="true">{mark}</b>}
  </motion.a>;
}

type TiltProps = { children: ReactNode; className?: string; href?: string; external?: boolean; max?: number; ariaLabel?: string };

export function TiltCard({ children, className = '', href, external, max = 7, ariaLabel }: TiltProps) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });
  const [canTilt] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width);
    y.set((event.clientY - rect.top) / rect.height);
  };
  const reset = () => { x.set(0.5); y.set(0.5); };
  const props = {
    className: `card spot ${className}`.trim(),
    style: canTilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined,
    onPointerMove: onMove, onPointerLeave: reset,
    whileTap: { scale: 0.97 },
    variants: staggerChild,
  };
  if (href) return <motion.a {...props} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} aria-label={ariaLabel}>{children}</motion.a>;
  return <motion.article {...props}>{children}</motion.article>;
}

export function SectionHead({ kicker, title, lead, children }: { kicker: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  const head = <Reveal className="sec-head"><span className="kicker">{kicker}</span><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>;
  if (!children) return head;
  return <div className="sec-head-row">{head}<Reveal delay={0.1}>{children}</Reveal></div>;
}

export function AnimatedLines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return <>{lines.map((line, index) => <span className="line" key={index}>
    <motion.span initial={{ y: '110%', rotate: 3 }} animate={{ y: '0%', rotate: 0 }} transition={{ duration: 0.9, delay: delay + index * 0.12, ease }}>{line}</motion.span>
  </span>)}</>;
}

type PageHeroProps = { kicker: string; title: ReactNode[]; lead?: ReactNode; index?: string; crumbs?: { label: string; href?: string }[]; actions?: ReactNode; aside?: ReactNode };

export function PageHero({ kicker, title, lead, index, crumbs, actions, aside }: PageHeroProps) {
  return <section className="page-hero">
    {index && <motion.span className="page-hero-index" aria-hidden="true" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease }}>{index}</motion.span>}
    <div className="wrap page-hero-inner">
      <div className="page-hero-copy">
        {crumbs && <motion.nav className="breadcrumb" aria-label="パンくずリスト" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <a href="/">HOME</a>{crumbs.map((crumb) => <span key={crumb.label}>/ {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : crumb.label}</span>)}
        </motion.nav>}
        <motion.span className="kicker" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease }}>{kicker}</motion.span>
        <h1 className="hero-title-lines"><AnimatedLines lines={title} delay={0.1} /></h1>
        {lead && <motion.p className="lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35, ease }}>{lead}</motion.p>}
        {actions && <motion.div className="row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}>{actions}</motion.div>}
      </div>
      {aside && <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }}>{aside}</motion.div>}
    </div>
  </section>;
}

export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: (value) => { node.textContent = `${Math.round(value)}${suffix}`; } });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Marquee({ items }: { items: string[] }) {
  const row = (copy: number) => items.map((item, index) => <span key={`${copy}-${index}`}>{item}<b aria-hidden="true">✦</b></span>);
  return <div className="marquee" aria-label={items.join(' / ')}><div className="marquee-track" aria-hidden="true">{row(0)}{row(1)}</div></div>;
}
