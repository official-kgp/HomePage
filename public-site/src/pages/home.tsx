import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { getNews, type News } from '../lib/api';
import type { Copy, Language } from '../locales';
import { site } from '../config/site';
import { irohaArt, releases } from '../data/irohaMusic';
import { burst, floatText } from '../components/fx';
import { AnimatedLines, Button, CountUp, DiscordIcon, Marquee, Reveal, SectionHead, Stagger, TiltCard, staggerChild } from '../components/ui';

type HomePageProps = { copy: Copy; language: Language; inviteUrl: string };

const highlights = [
  { id: '01', en: 'TALK & CONNECT', icon: '✳', title: '好きなことを、自由に話そう。', body: '日常の雑談から推しの話まで。共通の話題を通じて、メンバー同士で交流できます。' },
  { id: '02', en: 'WATCH TOGETHER', icon: '▷', title: '配信やイベントを一緒に。', body: '配信の感想を共有したり、イベントの盛り上がりをみんなで楽しめます。' },
  { id: '03', en: 'CREATE & SHARE', icon: '✧', title: '創作や趣味を共有しよう。', body: 'イラスト、ゲーム、音楽など、それぞれの得意や好きなことを持ち寄れます。' },
  { id: '04', en: 'COMMUNITY EVENTS', icon: '◎', title: '企画に参加してみよう。', body: 'メンバー参加型の企画や交流イベントなど、新しい楽しみ方に出会えます。' },
];

const directory = [
  { href: '/guide', no: '01 / START', icon: '↗', title: 'はじめての方へ', body: '参加方法・最初にすること' },
  { href: '/faq', no: '02 / HELP', icon: '?', title: 'よくある質問', body: '参加前の疑問を解決' },
  { href: '/server', no: '03 / EXPLORE', icon: '⌘', title: 'サーバー紹介', body: '機能やチャンネルを知る' },
  { href: '/rule', no: '04 / SAFETY', icon: '✳', title: 'コミュニティルール', body: 'みんなで楽しむための約束' },
  { href: '/news', no: '05 / UPDATES', icon: '⌁', title: 'お知らせ・活動記録', body: 'KGPの最新情報をチェック' },
  { href: '/contact', no: '06 / SUPPORT', icon: '✉', title: 'お問い合わせ', body: '困ったとき・相談したいとき' },
];

const notes = [
  { href: 'https://note.com/official_kgp/n/n00f52b03940e', no: 'PHILOSOPHY / 01', title: '「好き」で、みんなの居場所を。', body: 'キャッチコピーに込めた想い' },
  { href: 'https://note.com/official_kgp/n/n9715b5790b9e', no: 'ABOUT KGP / 02', title: 'かざま隊の集いの場って？', body: 'サーバーの特徴と活動をご紹介' },
  { href: 'https://note.com/official_kgp/n/nd609c1aa41ab', no: 'PROJECT / 03', title: 'PROJECT NEXUS', body: 'KGPのこれからとアップデート' },
];

const cheers = ['ござる！', 'KGP!', 'ﾆﾝﾆﾝ', '✧', 'いろは〜！', '🍃'];

function HeroArt() {
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 800], [0, 90]);
  const onPoke = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    burst(x, y, 14, 120);
    floatText(x, rect.top, cheers[count % cheers.length]);
    setCount((value) => value + 1);
  };
  return <div className="hero-art" data-no-tap>
    <motion.div className="hero-ring" style={{ ['--i' as string]: '0%', rotate }} />
    <motion.div className="hero-ring hero-ring-dash" style={{ ['--i' as string]: '9%', ['--c' as string]: 'var(--violet)' }} animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
    <motion.div className="hero-ring" style={{ ['--i' as string]: '19%', ['--c' as string]: 'var(--mint)' }} animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} />
    <motion.button className="hero-core" type="button" aria-label="ロゴをタップ" onClick={onPoke}
      whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.88, rotate: -8 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
      <img src="https://img.suiten.site/Image/kgp-logo.png" alt="" referrerPolicy="no-referrer" />
    </motion.button>
    <motion.span className="hero-chip glass" style={{ top: '8%', left: '2%' }} animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }}><i>✳</i> YOUR PLACE</motion.span>
    <motion.span className="hero-chip glass" style={{ top: '46%', right: '-2%' }} animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity }}>CONNECT <i>↗</i></motion.span>
    <motion.span className="hero-chip glass" style={{ bottom: '8%', left: '10%' }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}><i>♡</i> 好きが、つながる。</motion.span>
    <span className="hero-hud" style={{ right: '4%', bottom: '2%', textAlign: 'right' }}>TAP COUNT / {String(count).padStart(3, '0')}<br />COMMUNITY NODE 001</span>
  </div>;
}

function NewsList({ copy, language }: Pick<HomePageProps, 'copy' | 'language'>) {
  const [items, setItems] = useState<News[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    let active = true;
    getNews().then((news) => { if (active) { setItems(news.slice(0, 4)); setState('ready'); } }).catch(() => { if (active) setState('error'); });
    return () => { active = false; };
  }, []);
  return <div className="news-list cq-news" aria-label={copy.nav.news} aria-live="polite">
    {state === 'loading' && [0, 1, 2].map((key) => <div className="skeleton" key={key} />)}
    {state === 'error' && <p className="state">お知らせを取得できませんでした。</p>}
    {state === 'ready' && items.length === 0 && <p className="state">現在、お知らせはありません。</p>}
    {state === 'ready' && items.map((item, index) => <motion.a className="news-item" href={`/news/${encodeURIComponent(item.slug)}`} key={item.id}
      initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
      <span className="news-no">{String(index + 1).padStart(2, '0')}</span>
      <span className="stack" style={{ ['--gap' as string]: '6px', minWidth: 0 }}><span className="chip">{item.category}</span><strong>{item.title}</strong></span>
      <time>{item.published_at ? new Date(item.published_at).toLocaleDateString(language) : ''}</time>
    </motion.a>)}
  </div>;
}

export function HomePage({ copy, language, inviteUrl }: HomePageProps) {
  const latest = releases.slice(0, 3);
  return <>
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <motion.span className="kicker" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>OFFICIAL COMMUNITY PORTAL / EST. 2025</motion.span>
          <h1><AnimatedLines lines={[<>あなたの<em>「好き」</em>で、</>, <>みんなの<em>居場所</em>を。</>]} delay={0.15} /></h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}>
            好きなものが違ってもいい。楽しみ方が違ってもいい。それぞれの「好き」がつながる、風真いろはファンのDiscordコミュニティです。
          </motion.p>
          <motion.div className="row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
            <Button href={inviteUrl} external variant="primary">Discordに参加する</Button>
            <Button href={site.dashLoginUrl} variant="discord" icon={<DiscordIcon />}>ログインしてDashへ</Button>
            <Button href="/guide" variant="ghost">はじめての方へ</Button>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <span>FAN COMMUNITY</span><span>KAZAMA IROHA / HOLOX</span><span>JAPAN & BEYOND</span>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.85, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <HeroArt />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#discover"><span />SCROLL</a>
    </section>

    <Marquee items={['YOUR LIKES, OUR PLACE', 'みんなでつくる、みんなの居場所', 'KAZAMATAI GATHERING PLACE', '風真いろはを応援しよう']} />

    <section className="section" id="discover">
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(28px, 4vw, 56px)' }}>
        <div className="split" style={{ alignItems: 'end' }}>
          <SectionHead kicker="01 / WHAT IS KGP?" title={<>ただのファンサーバーで、<em>終わらない。</em></>} />
          <Reveal className="stack" delay={0.1}>
            <p className="lead">「かざま隊の集いの場」は、風真いろはを応援するファンを中心に、さまざまな「好き」を持つ人が集まるDiscordコミュニティです。</p>
            <a className="link-arrow" href="https://note.com/official_kgp/n/n9715b5790b9e" target="_blank" rel="noreferrer">公式noteでKGPをもっと知る <b>↗</b></a>
          </Reveal>
        </div>
        <Reveal className="stats">
          <div className="stat"><strong><CountUp to={6} /></strong><span>CATEGORIES</span><small>話題に合わせたチャンネル</small></div>
          <div className="stat"><strong><CountUp to={releases.length} /></strong><span>RELEASES</span><small>いろは関連の公式楽曲</small></div>
          <div className="stat"><strong>∞</strong><span>YOUR LIKES</span><small>好きの数だけ、話題がある</small></div>
          <div className="stat"><strong><CountUp to={24} suffix="h" /></strong><span>ALWAYS OPEN</span><small>好きなタイミングで遊びに来てね</small></div>
        </Reveal>
        <Stagger className="auto-grid" style={{ ['--min' as string]: '240px' }}>
          {highlights.map((item) => <TiltCard className="discover-card" key={item.id}>
            <span className="card-index">{item.id} / {item.en}</span>
            <span className="card-icon">{item.icon}</span>
            <h3>{item.title}</h3><p>{item.body}</p>
            <span className="deco" aria-hidden="true">{item.icon}</span>
          </TiltCard>)}
        </Stagger>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead kicker="02 / OUR FAVORITE NINJA" title={<>風真いろはの魅力を、<em>もっと知ろう。</em></>} lead="プロフィールから音楽、配信まで。公式情報へつながる入口をまとめました。">
          <Button href="/iroha" variant="ghost">プロフィールを見る</Button>
        </SectionHead>
        <div className="iroha-showcase">
          <Reveal className="iroha-portrait">
            <motion.img src={irohaArt} alt="風真いろは 公式ビジュアル" loading="lazy" whileHover={{ scale: 1.03 }} transition={{ duration: 0.8 }} />
            <span className="hud-corners" aria-hidden="true" />
            <span className="hero-hud">HOLOX / 06<br />BODYGUARD</span>
            <div className="iroha-portrait-label glass"><strong>風真いろは</strong><small>KAZAMA IROHA</small></div>
          </Reveal>
          <Stagger className="iroha-links">
            <TiltCard href="/iroha" className="is-hoverable"><span className="card-index">01 / PROFILE</span><h3>風真いろはを知る</h3><p>秘密結社holoXの用心棒。プロフィールと活動のあゆみ。</p><span className="card-arrow">→</span></TiltCard>
            <TiltCard href="/iroha/music"><span className="card-index">02 / MUSIC</span><h3>音楽を楽しむ</h3><p>オリジナル楽曲・参加曲をジャケット付きで。</p>
              <div className="jacket-stack">{latest.map((song) => <img key={song.title} src={song.image} alt="" loading="lazy" />)}</div><span className="card-arrow">→</span></TiltCard>
            <TiltCard href="/iroha/streams"><span className="card-index">03 / VIDEO</span><h3>配信を見に行く</h3><p>YouTube・Xの公式チャンネルへ。</p><span className="card-arrow">→</span></TiltCard>
          </Stagger>
        </div>
        <p className="muted" style={{ marginTop: 16, fontSize: '.8rem' }}>※ 当ページはファンによる情報案内ページです。画像・楽曲の権利はカバー株式会社および各権利者に帰属します。</p>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <Reveal className="dash-teaser">
          <div className="fx-grid" aria-hidden="true" />
          <div className="split" style={{ position: 'relative' }}>
            <div className="stack">
              <span className="kicker">03 / NEW — KGP DASH</span>
              <h2>Discordでログインして、<br />ミニゲームで遊ぼう。</h2>
              <p>dash.official-kgp.com がオープン。Discordアカウントでログインすると、ミニゲームでスコアを競えます。これからDiscordと連携した機能も続々追加予定。</p>
              <div className="row"><Button href={site.dashLoginUrl} variant="discord" icon={<DiscordIcon />}>Discordでログイン</Button></div>
            </div>
            <Stagger className="dash-games">
              {[['✦', '手裏剣タップ', 'SHURIKEN RUSH'], ['🃏', '神経衰弱', 'MEMORY MATCH'], ['⚡', '反射神経', 'REFLEX TEST']].map(([icon, name, en]) =>
                <motion.div className="dash-game" key={name} variants={staggerChild} whileHover={{ y: -6 }} whileTap={{ scale: 0.94, rotate: -2 }}>
                  <b>{icon}</b><strong>{name}</strong><small>{en}</small></motion.div>)}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section">
      <div className="wrap split" style={{ alignItems: 'start' }}>
        <div className="stack">
          <SectionHead kicker="04 / HOW TO JOIN" title={<>参加方法は、<em>たったの3 STEP。</em></>} />
          <Reveal><Button href={inviteUrl} external>Discordに参加する</Button></Reveal>
          <p className="muted" style={{ fontSize: '.84rem' }}>※ Discordアカウントが必要です。参加後はサーバー内の案内に従ってください。</p>
        </div>
        <Stagger className="steps">
          {[['01', 'Discordを準備', 'アプリまたはブラウザからDiscordを開きます。'], ['02', '招待リンクを開く', 'ボタンからKGPの招待ページへ。'], ['03', '案内をチェック', 'ルールや案内を確認したら、好きな場所からどうぞ！']].map(([no, title, body]) =>
            <motion.div className="step" key={no} variants={staggerChild}><b>{no}</b><strong>{title}</strong><small>{body}</small></motion.div>)}
        </Stagger>
      </div>
    </section>

    <section className="section">
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(20px, 3vw, 36px)' }}>
        <SectionHead kicker="05 / NEWS & JOURNAL" title={<>KGPの「今」を、<em>チェックしよう。</em></>}>
          <a className="link-arrow" href="/news">すべてのお知らせ <b>→</b></a>
        </SectionHead>
        <NewsList copy={copy} language={language} />
        <Stagger className="auto-grid" style={{ ['--min' as string]: '240px' }}>
          {notes.map((note) => <TiltCard href={note.href} external key={note.href}><span className="card-index">{note.no}</span><h3>{note.title}</h3><p>{note.body}</p><span className="card-arrow">↗</span></TiltCard>)}
        </Stagger>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead kicker="06 / QUICK ACCESS" title={<>知りたいことへ、<em>まっすぐアクセス。</em></>} />
        <Stagger className="auto-grid" style={{ ['--min' as string]: '220px' }}>
          {directory.map((item) => <TiltCard href={item.href} key={item.href}><span className="card-index">{item.no}</span><span className="card-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.body}</p><span className="card-arrow">→</span></TiltCard>)}
        </Stagger>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <Reveal className="cta">
          <motion.span className="cta-ring" style={{ top: '-30vmax', left: '-20vmax' }} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 8, repeat: Infinity }} />
          <motion.span className="cta-ring" style={{ bottom: '-40vmax', right: '-25vmax' }} animate={{ scale: [1.05, 0.95, 1.05] }} transition={{ duration: 10, repeat: Infinity }} />
          <div className="stack" style={{ position: 'relative' }}>
            <span className="kicker" style={{ color: '#fff' }}>YOUR NEXT CONNECTION STARTS HERE</span>
            <h2>「好き」が集まる場所へ。<br />あなたも、いっしょに。</h2>
            <p>何かを話したい日も、ただ眺めていたい日も。KGPで、自分らしい居場所を見つけてみませんか？</p>
            <div className="row" style={{ justifyContent: 'center' }}>
              <Button href={inviteUrl} external>コミュニティに参加する</Button>
              <Button href={site.dashLoginUrl} variant="discord" icon={<DiscordIcon />}>Dashにログイン</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>;
}
