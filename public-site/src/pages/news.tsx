import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { getNews, type News } from '../lib/api';
import type { Copy, Language } from '../locales';
import { PageHero } from '../components/ui';

type NewsPageProps = { copy: Copy; language: Language };

export function NewsPage({ copy, language }: NewsPageProps) {
  const [items, setItems] = useState<News[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [filter, setFilter] = useState('ALL');
  useEffect(() => {
    let active = true;
    getNews().then((news) => { if (active) { setItems(news); setState('ready'); } })
      .catch(() => active && setState('error'));
    return () => { active = false; };
  }, []);
  const categories = ['ALL', ...Array.from(new Set(items.map((item) => item.category).filter(Boolean)))];
  const visible = filter === 'ALL' ? items : items.filter((item) => item.category === filter);
  return <>
    <PageHero kicker="NEWSROOM / KGP JOURNAL" index="04" crumbs={[{ label: 'お知らせ' }]}
      title={['お知らせと、', <em key="e">コミュニティの記録。</em>]} lead="運営からのお知らせや、KGPの活動をお届けします。" />
    <section className="section">
      <div className="wrap stack" style={{ ['--gap' as string]: '24px' }}>
        <div className="sec-head-row" style={{ marginBottom: 0 }}>
          <span className="kicker">ALL UPDATES / {String(visible.length).padStart(2, '0')}</span>
          {categories.length > 2 && <div className="music-filter glass" role="tablist" aria-label="カテゴリ">
            {categories.map((category) => <button key={category} type="button" role="tab" aria-selected={filter === category}
              className={filter === category ? 'is-active' : undefined} onClick={() => setFilter(category)}>
              {filter === category && <motion.i className="pill" layoutId="news-pill" />}<span>{category}</span></button>)}
          </div>}
        </div>
        <div className="news-list cq-news" aria-live="polite">
          {state === 'loading' && [0, 1, 2, 3].map((key) => <div className="skeleton" key={key} aria-label={copy.news.loading} />)}
          {state === 'error' && <p className="state" role="alert">{copy.news.error}</p>}
          {state === 'ready' && visible.length === 0 && <p className="state">{copy.news.empty}</p>}
          {visible.map((item, index) => <motion.a layout className="news-item" href={`/news/${encodeURIComponent(item.slug)}`} key={item.id}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 8) * 0.05 }}>
            <span className="news-no">{String(index + 1).padStart(2, '0')}</span>
            <span className="stack" style={{ ['--gap' as string]: '6px', minWidth: 0 }}><span className="chip">{item.category}</span><strong>{item.title}</strong></span>
            <time>{item.published_at ? new Date(item.published_at).toLocaleDateString(language) : ''}</time>
            {item.excerpt && <p>{item.excerpt}</p>}
          </motion.a>)}
        </div>
      </div>
    </section>
  </>;
}
