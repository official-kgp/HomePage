import { motion } from 'motion/react';
import type { Copy } from '../locales';

type NotFoundPageProps = { copy: Copy };

export function NotFoundPage({ copy }: NotFoundPageProps) {
  return <section className="not-found wrap">
    <span className="kicker">{copy.common.notFoundEyebrow}</span>
    <motion.strong drag dragConstraints={{ top: -40, bottom: 40, left: -80, right: 80 }} dragElastic={0.4}
      animate={{ rotate: [0, -3, 3, 0] }} transition={{ duration: 4, repeat: Infinity }} style={{ cursor: 'grab' }}>404</motion.strong>
    <h1 style={{ fontSize: 'var(--fs-h2)', fontWeight: 900 }}>{copy.common.notFound}</h1>
    <p className="lead">{copy.common.notFoundDescription}</p>
    <a className="btn btn-primary" href="/"><span>{copy.common.backHome}</span><b>→</b></a>
  </section>;
}
