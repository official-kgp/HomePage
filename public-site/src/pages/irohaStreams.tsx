import { irohaArt } from '../data/irohaMusic';
import { Button, PageHero, Reveal, SectionHead, Stagger, TiltCard } from '../components/ui';

const channel = 'https://www.youtube.com/channel/UC_vMYWcDjmfdpH6r4TTn1MQ';

const destinations = [
  { title: 'ライブ配信', en: 'LIVE STREAMS', icon: '●', live: true, detail: '配信中のライブや配信予定をチェック', url: channel + '/streams' },
  { title: '動画・アーカイブ', en: 'VIDEOS & ARCHIVES', icon: '▶', live: false, detail: '過去の配信や投稿動画を見つける', url: channel + '/videos' },
  { title: 'ショート動画', en: 'SHORTS', icon: '⚡', live: false, detail: '短い動画コンテンツをチェック', url: channel + '/shorts' },
  { title: '公式X', en: 'OFFICIAL X', icon: '𝕏', live: false, detail: '配信のお知らせや最新の投稿を確認', url: 'https://twitter.com/kazamairohach' },
];

export function IrohaStreamsPage() {
  return <>
    <PageHero kicker="KAZAMA IROHA / STREAM & VIDEO" index="03" crumbs={[{ label: '風真いろは', href: '/iroha' }, { label: 'Video' }]}
      title={['配信の時間を、', <em key="e">一緒に楽しもう。</em>]}
      lead="ライブ配信、アーカイブ、ショート動画。見たいコンテンツを選んで、公式チャンネルへ。" />
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(28px, 4vw, 48px)' }}>
        <Reveal className="yt-card">
          <div className="row" style={{ ['--gap' as string]: '22px' }}>
            <img className="yt-avatar" src={irohaArt} alt="" />
            <div className="stack" style={{ ['--gap' as string]: '6px' }}><span className="chip chip-live">YOUTUBE</span><strong style={{ fontSize: 'var(--fs-h3)', fontWeight: 900 }}>Iroha ch. 風真いろは - holoX -</strong><small className="muted">公式YouTubeチャンネル</small></div>
          </div>
          <div className="row" style={{ justifyContent: 'flex-end' }}><Button href={`${channel}?sub_confirmation=1`} external>チャンネル登録</Button><Button href={channel} external variant="ghost">チャンネルを開く</Button></div>
        </Reveal>
        <SectionHead kicker="WATCH & DISCOVER" title={<>配信・動画<em>リンク。</em></>} lead="動画の埋め込みやサイト内再生は行わず、各リンクからYouTubeなどの公式サービスへ移動します。" />
        <Stagger className="auto-grid" style={{ ['--min' as string]: '230px' }}>
          {destinations.map((item) => <TiltCard href={item.url} external key={item.title} className={item.live ? 'stream-card is-live' : 'stream-card'}>
            <span className="card-index">{item.en}</span><span className="card-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.detail}</p><span className="card-arrow">↗</span>
          </TiltCard>)}
        </Stagger>
        <p className="callout">配信スケジュールや公開状態は変更される場合があります。最新情報は公式チャンネルと公式Xをご確認ください。</p>
      </div>
    </section>
  </>;
}
