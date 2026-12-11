import { PageHero, Reveal, Stagger, staggerChild } from '../components/ui';
import { motion } from 'motion/react';

const faqs = [
  ['風真いろはのファンでなくても参加できますか？', 'KGPは風真いろはを応援するファンを中心としたコミュニティです。一方で、さまざまな「好き」を尊重し、日常や趣味の話題も楽しめる場所を目指しています。サーバーの趣旨やルールをご確認のうえご参加ください。'],
  ['見るだけ・ROM専でも大丈夫ですか？', 'もちろんです。会話への参加を強制するものではありません。読むだけ、リアクションだけなど、自分のペースで過ごしてください。'],
  ['参加費はかかりますか？', 'KGPへの参加自体に参加費は設けていません。Discordの利用環境や通信にかかる費用は各自でご確認ください。'],
  ['スマートフォンから参加できますか？', 'はい。Discordアプリを利用すればスマートフォンから参加できます。PC・ブラウザからも利用できます。'],
  ['イベントはいつ開催されますか？', 'イベントは不定期で開催しています。開催日時や参加方法は、サーバー内のお知らせをご確認ください。'],
  ['Dashにログインすると何ができますか？', 'Discordアカウントでログインすると、dash.official-kgp.com でミニゲームを遊んでスコアを競えます。今後、Discordと連携した機能も追加予定です。'],
  ['困ったことがあった場合は？', 'サーバー内の問い合わせ・相談窓口、または公式サイトのお問い合わせページからご連絡ください。緊急性のある場合は、Discordの通報機能などもご利用ください。'],
];

export function FaqPage() {
  return <>
    <PageHero kicker="FAQ / QUICK ANSWERS" index="Q&A" crumbs={[{ label: 'よくある質問' }]}
      title={['気になることを、', <em key="e">先にチェック。</em>]} lead="参加前によくある質問をまとめました。" />
    <section className="section">
      <div className="wrap stack" style={{ maxWidth: 920, ['--gap' as string]: '28px' }}>
        <Stagger className="faq-list">
          {faqs.map(([question, answer], index) => <motion.details className="faq-item" key={question} variants={staggerChild}>
            <summary><span>Q{String(index + 1).padStart(2, '0')}</span><strong>{question}</strong><i>＋</i></summary><p>{answer}</p>
          </motion.details>)}
        </Stagger>
        <Reveal className="mail-card"><small>STILL HAVE QUESTIONS?</small><strong>ここにない質問は、お気軽にお問い合わせください。</strong><a className="link-arrow" href="/contact">お問い合わせ <b>→</b></a></Reveal>
      </div>
    </section>
  </>;
}
