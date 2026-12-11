import type { Copy } from '../locales';
import { Button, PageHero, Reveal, SectionHead, Stagger, TiltCard } from '../components/ui';

type ServerPageProps = { copy: Copy; inviteUrl: string };

const categories = [
  { no: '01', icon: '💬', title: 'チャット・交流', en: 'CHAT & COMMUNITY', text: 'hololiveや風真いろはの話題はもちろん、日常の雑談や趣味の話も。話題に合わせたチャンネルで、気軽に会話を楽しめます。', items: ['ホロライブ関連の話題', '日常・雑談', 'ゲームや趣味の話題'] },
  { no: '02', icon: '🎨', title: 'ファンコンテンツ', en: 'FAN CONTENTS', text: 'ファンアートやAI関連の作品など、好きなものを共有できる場所も用意しています。投稿時は各コンテンツのルールを確認してください。', items: ['ファンアート', 'AI関連コンテンツ', '作品・情報の共有'] },
  { no: '03', icon: '📡', title: '公式情報', en: 'OFFICIAL UPDATES', text: '風真いろはのXやYouTubeなどの更新情報をチェック。会話に参加しなくても、情報収集の場所として利用できます。', items: ['Xの投稿情報', 'YouTubeの動画・配信情報', 'お知らせ'] },
  { no: '04', icon: '🎉', title: 'イベント・企画', en: 'EVENTS & PROJECTS', text: '同時視聴やクイズ、誕生日企画などを不定期で開催。参加できるタイミングで、気軽に楽しんでください。', items: ['同時視聴企画', 'クイズ・交流企画', 'メンバー参加型の企画'] },
  { no: '05', icon: '🤖', title: '独自Bot・便利機能', en: 'ORIGINAL SYSTEMS', text: 'KGP独自のBotも活用しています。おみくじやRankなど、Discordならではの仕組みをコミュニティの楽しさにつなげています。', items: ['ぽこべぇ管理人', 'おみくじ', 'Rank・各種サーバー機能'] },
  { no: '06', icon: '🎧', title: 'ボイスチャット', en: 'VOICE CHANNELS', text: '複数人での交流だけでなく、少人数で話せる個室型VCも。大人数で話すのが苦手な方も、自分に合う場所を探せます。', items: ['通常ボイスチャンネル', '少人数向け個室型VC', '聞き専での参加もOK'] },
];

export function ServerPage({ inviteUrl }: ServerPageProps) {
  return <>
    <PageHero kicker="EXPLORE THE COMMUNITY / KGP" index="01—06" crumbs={[{ label: 'サーバー紹介' }]}
      title={['この場所のこと、', <em key="e">もっと知ってほしい。</em>]}
      lead="会話も、イベントも、独自の仕組みも。KGPの楽しみ方を少しだけご紹介します。"
      actions={<><Button href={inviteUrl} external>Discordに参加する</Button><Button href="/guide" variant="ghost">参加ガイド</Button></>} />
    <section className="section">
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(28px, 4vw, 48px)' }}>
        <SectionHead kicker="A PLACE BUILT TOGETHER" title={<>参加の仕方に、<em>正解はありません。</em></>}
          lead="毎日会話する人も、たまに覗く人も、イベントだけ参加する人も。KGPでは、それぞれの関わり方を大切にしています。">
          <a className="link-arrow" href="https://note.com/official_kgp/n/n9715b5790b9e" target="_blank" rel="noreferrer">公式note「KGPの紹介」 <b>↗</b></a>
        </SectionHead>
        <Stagger className="auto-grid" style={{ ['--min' as string]: '300px' }}>
          {categories.map((item) => <TiltCard key={item.no} max={5}>
            <span className="card-index">{item.no} / {item.en}</span>
            <span className="card-icon">{item.icon}</span>
            <h3>{item.title}</h3><p>{item.text}</p>
            <ul className="feature-list">{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul>
          </TiltCard>)}
        </Stagger>
        <Reveal className="quote">みんなでつくる、みんなの居場所。<br /><span className="muted" style={{ fontSize: '1rem', fontWeight: 500 }}>コミュニティの雰囲気は、運営だけでは完成しません。日々の会話やリアクション、イベントへの参加など、一人ひとりの関わりがKGPらしさを育てていきます。</span></Reveal>
        <Reveal className="cta">
          <div className="stack"><span className="kicker" style={{ color: '#fff' }}>READY WHEN YOU ARE</span><h2>気になったら、遊びにおいで。</h2>
            <p>まずは参加して、サーバーの案内をチェックしてみてください。</p>
            <div className="row" style={{ justifyContent: 'center' }}><Button href={inviteUrl} external>Discordに参加する</Button></div></div>
        </Reveal>
      </div>
    </section>
  </>;
}
