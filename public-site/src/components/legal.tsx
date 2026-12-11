import type { ReactNode } from 'react';
import { PageHero, Reveal, Stagger, staggerChild } from './ui';
import { motion } from 'motion/react';

const tabs = [
  { href: '/rule', label: 'コミュニティルール' },
  { href: '/terms', label: '利用規約' },
  { href: '/privacy', label: 'プライバシー' },
];

type LegalLayoutProps = { current: string; kicker: string; index: string; title: ReactNode[]; lead: string; intro: string; sections: string[][]; footer?: ReactNode };

export function LegalLayout({ current, kicker, index, title, lead, intro, sections, footer }: LegalLayoutProps) {
  return <>
    <PageHero kicker={kicker} index={index} crumbs={[{ label: tabs.find((tab) => tab.href === current)?.label ?? '' }]} title={title} lead={lead}
      actions={<nav className="legal-tabs" aria-label="規約">{tabs.map((tab) => <a key={tab.href} href={tab.href} className={tab.href === current ? 'is-current' : undefined} aria-current={tab.href === current ? 'page' : undefined}>{tab.label}</a>)}</nav>} />
    <section className="section">
      <div className="wrap legal-doc">
        <Reveal><p className="lead">{intro}</p></Reveal>
        <Stagger className="legal-doc">
          {sections.map(([heading, body]) => <motion.article key={heading} variants={staggerChild}><h2>{heading}</h2><p>{body}</p></motion.article>)}
        </Stagger>
        {footer}
      </div>
    </section>
  </>;
}
