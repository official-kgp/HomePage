import { motion } from 'motion/react';
import { irohaArt, releases } from '../data/irohaMusic';
import { Button, PageHero, Reveal, SectionHead, Stagger, TiltCard } from '../components/ui';
import { floatText } from '../components/fx';

const officialProfileUrl = 'https://hololive.hololivepro.com/talents/kazama-iroha/';
const youtubeUrl = 'https://www.youtube.com/channel/UC_vMYWcDjmfdpH6r4TTn1MQ?sub_confirmation=1';
const xUrl = 'https://twitter.com/kazamairohach';

const facts = [
  ['BIRTHDAY', '6月18日'], ['DEBUT STREAM', '2021年11月30日'], ['HEIGHT', '156cm'],
  ['UNIT', '秘密結社holoX'], ['FAN NAME', 'かざま隊'], ['ILLUSTRATOR', 'うみぼうず'],
];

const links = [
  { href: youtubeUrl, icon: '▶', title: 'YouTube', body: 'Iroha ch. 風真いろは - holoX -' },
  { href: xUrl, icon: '𝕏', title: 'X', body: '@kazamairohach' },
  { href: officialProfileUrl, icon: '✦', title: 'hololive 公式プロフィール', body: '最新のプロフィール・公式情報' },
  { href: 'https://3d.nicovideo.jp/works/td84835', icon: '◇', title: 'MMD', body: '公式プロフィール掲載の関連リンク' },
];

export function IrohaProfilePage() {
  const portrait = <div className="portrait-frame" data-no-tap>
    <span className="hud-corners" aria-hidden="true" />
    <span className="hero-hud">HOLOX / BODYGUARD<br />KAZAMA IROHA</span>
    <motion.img src={irohaArt} alt="風真いろは 公式ビジュアル" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} whileTap={{ scale: 0.97 }}
      onClick={(event) => floatText(event.clientX, event.clientY, 'ござる！')} style={{ cursor: 'pointer' }} />
  </div>;
  return <>
    <PageHero kicker="KAZAMA IROHA / TALENT PROFILE" index="01" crumbs={[{ label: '風真いろは' }]}
      title={['風真いろはを、', <em key="e">もっと知ろう。</em>]}
      lead="秘密結社holoXの用心棒。風真いろはのプロフィールや活動情報を、公式ページをもとにご紹介します。"
      actions={<><Button href="/iroha/music">Musicを見る</Button><Button href="/iroha/streams" variant="ghost">配信をチェック</Button></>}
      aside={portrait} />
    <section className="section">
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(28px, 4vw, 48px)' }}>
        <Reveal className="quote">holoXの用心棒、侍の風真いろはでござる</Reveal>
        <div className="split">
          <SectionHead kicker="ABOUT KAZAMA IROHA" title={<>山奥から、<em>武者修行の旅へ。</em></>}
            lead="〖秘密結社holoX〗の用心棒。山奥の田舎で生活していたが、外の世界に憧れてお供と共に面白い事を求めて武者修行の旅を始めた。今は日銭を稼ぎながら〖秘密結社holoX〗の用心棒として雇われている。" />
          <Reveal className="profile-facts">
            {facts.map(([label, value]) => <div className="profile-fact" key={label}><small>{label}</small><strong>{value}</strong></div>)}
          </Reveal>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHead kicker="OFFICIAL LINKS" title={<>公式の活動を<em>チェック。</em></>} />
        <Stagger className="auto-grid" style={{ ['--min' as string]: '220px' }}>
          {links.map((link) => <TiltCard href={link.href} external key={link.href}><span className="card-icon">{link.icon}</span><h3>{link.title}</h3><p>{link.body}</p><span className="card-arrow">↗</span></TiltCard>)}
        </Stagger>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHead kicker="MUSIC PICKUP" title={<>最新の<em>リリース。</em></>}><Button href="/iroha/music" variant="ghost">すべての楽曲</Button></SectionHead>
        <Stagger className="auto-fill music-grid">
          {releases.slice(0, 4).map((release) => <TiltCard href={release.url} external key={release.url} className="song" max={10}>
            <div className="song-art"><img src={release.image} alt={`${release.title} ジャケット`} loading="lazy" /><span className="song-year">{release.date.slice(0, 4)}</span></div>
            <div className="song-info"><strong>{release.title}</strong><small>{release.artist}</small></div>
          </TiltCard>)}
        </Stagger>
        <p className="callout" style={{ marginTop: 24 }}>このページはファンによる非公式の紹介ページです。所属事務所・ご本人とは関係ありません。プロフィール情報・画像の出典はhololive公式サイトです。</p>
      </div>
    </section>
  </>;
}
