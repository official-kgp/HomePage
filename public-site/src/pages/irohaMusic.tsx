import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { officialMusicUrl, releases, type Release } from '../data/irohaMusic';
import { Button, PageHero, Reveal, SectionHead } from '../components/ui';

type Filter = 'all' | 'solo' | 'unit';
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'solo', label: 'ソロ曲' },
  { id: 'unit', label: 'ユニット・参加曲' },
];

const formatDate = (date: string) => date.replaceAll('-', '.');
const isNew = (release: Release) => Date.now() - new Date(release.date).getTime() < 1000 * 60 * 60 * 24 * 120;

function Song({ release }: { release: Release }) {
  return <motion.a className="song" href={release.url} target="_blank" rel="noreferrer" layout
    initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} whileTap={{ scale: 0.95 }}>
    <div className="song-art">
      <span className="vinyl" aria-hidden="true" />
      <img src={release.image} alt={`${release.title} ジャケット`} loading="lazy" />
      <span className="song-year">{release.date.slice(0, 4)}</span>
      {isNew(release) && <span className="song-new">NEW</span>}
    </div>
    <div className="song-info">
      <strong>{release.title}</strong>
      <small>{release.artist}</small>
      <time dateTime={release.date}>{formatDate(release.date)}</time>
    </div>
  </motion.a>;
}

export function IrohaMusicPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const solos = releases.filter((release) => release.kind === 'solo');
  const featured = solos[0];
  const visible = filter === 'all' ? releases : releases.filter((release) => release.kind === filter);
  const jacketWall = releases.slice(0, 6);

  return <>
    <PageHero kicker="KAZAMA IROHA / MUSIC" index="♪" crumbs={[{ label: '風真いろは', href: '/iroha' }, { label: 'Music' }]}
      title={['いろはの歌声を、', <em key="e">もっと近くで。</em>]}
      lead={`オリジナル楽曲から秘密結社holoX・コラボ曲まで、全${releases.length}作品をジャケットとともにご紹介。各作品から公式ページへ移動できます。`}
      actions={<><Button href="#releases">作品一覧へ</Button><Button href={officialMusicUrl} external variant="ghost">hololive公式 Music</Button></>}
      aside={<div className="auto-fill" style={{ ['--min' as string]: '110px', gap: 10 }}>
        {jacketWall.map((release, index) => <motion.img key={release.title} src={release.image} alt="" loading="lazy"
          style={{ aspectRatio: '1', objectFit: 'cover', borderRadius: 14, boxShadow: 'var(--shadow-md)' }}
          initial={{ opacity: 0, y: 30, rotate: index % 2 ? 4 : -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.25 + index * 0.07, duration: 0.7 }} whileHover={{ scale: 1.06, rotate: index % 2 ? 2 : -2, zIndex: 2 }} />)}
      </div>} />

    {featured && <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="music-featured">
          <div className="music-featured-bg" style={{ backgroundImage: `url("${featured.image}")` }} aria-hidden="true" />
          <motion.div className="featured-jacket" whileHover={{ rotate: -2, scale: 1.02 }}>
            <motion.span className="vinyl" aria-hidden="true" initial={{ x: '0%' }} whileInView={{ x: '22%' }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 1 }} />
            <img src={featured.image} alt={`${featured.title} ジャケット`} />
          </motion.div>
          <div className="stack">
            <span className="kicker">LATEST SOLO RELEASE / {formatDate(featured.date)}</span>
            <h2>{featured.title}</h2>
            <p>{featured.artist}による最新のオリジナル楽曲。配信サービスやMVの情報は公式ページからチェックできます。</p>
            <div className="row"><Button href={featured.url} external variant="grad">公式ページで聴く</Button></div>
          </div>
        </Reveal>
      </div>
    </section>}

    <section className="section" id="releases" style={{ scrollMarginTop: 90 }}>
      <div className="wrap">
        <SectionHead kicker={`DISCOGRAPHY / ${String(visible.length).padStart(2, '0')} WORKS`} title={<>ジャケットで選ぶ、<em>ディスコグラフィ。</em></>}>
          <div className="music-filter glass" role="tablist" aria-label="楽曲の種類">
            {filters.map((item) => <button key={item.id} type="button" role="tab" aria-selected={filter === item.id}
              className={filter === item.id ? 'is-active' : undefined} onClick={() => setFilter(item.id)}>
              {filter === item.id && <motion.i className="pill" layoutId="music-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span>{item.label}</span></button>)}
          </div>
        </SectionHead>
        <motion.div className="auto-fill music-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((release) => <Song release={release} key={release.url} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>

    <section className="section">
      <div className="wrap split" style={{ alignItems: 'start' }}>
        <div className="stack" style={{ position: 'sticky', top: 100 }}>
          <SectionHead kicker="SOLO TIMELINE" title={<>オリジナル曲の<em>あゆみ。</em></>} lead="2022年の「いろはすてっぷ！」から最新曲まで、ソロ楽曲を時系列でたどります。" />
        </div>
        <ol className="timeline" style={{ margin: 0, listStyle: 'none' }}>
          {solos.map((release, index) => <motion.li key={release.url} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
            <a className="timeline-item" href={release.url} target="_blank" rel="noreferrer">
              <img src={release.image} alt="" loading="lazy" />
              <span><strong>{release.title}</strong><small>{release.artist}</small></span>
              <time dateTime={release.date}>{formatDate(release.date)}</time>
            </a>
          </motion.li>)}
        </ol>
      </div>
    </section>

    <section className="section">
      <div className="wrap"><p className="callout">楽曲情報・ジャケット画像の出典：hololive production公式サイト。画像・楽曲の権利はカバー株式会社および各権利者に帰属します。当ページはファンによる非公式の紹介ページです。</p></div>
    </section>
  </>;
}
