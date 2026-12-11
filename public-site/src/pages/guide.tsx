import { motion } from 'motion/react';
import type { Copy } from '../locales';
import { Button, PageHero, Reveal, Stagger, staggerChild } from '../components/ui';

export function GuidePage({ inviteUrl }: { copy: Copy; inviteUrl: string }) {
  const steps = [
    { no: '01', title: 'Discordを準備しよう', body: 'Discordアプリ、またはブラウザでDiscordを利用できる状態にします。アカウントをお持ちでない場合は、Discord公式の案内に沿って登録してください。', action: <a className="link-arrow" href="https://discord.com/" target="_blank" rel="noreferrer">Discord公式サイト <b>↗</b></a> },
    { no: '02', title: '招待リンクから参加', body: 'ボタンからKGPの招待ページを開き、「サーバーに参加」を選択してください。', action: <Button href={inviteUrl} external size="sm">招待リンクを開く</Button> },
    { no: '03', title: 'サーバーの案内を確認', body: '参加後は、案内・ルール・認証など、サーバー内に表示される手順を確認してください。分からないことがあれば、案内されている問い合わせ窓口をご利用ください。', action: <a className="link-arrow" href="/rule">コミュニティルールを読む <b>→</b></a> },
    { no: '04', title: '自分のペースで楽しもう', body: 'まずは気になるチャンネルを眺めるだけでもOK。話したいときに話す、イベントに参加する、情報をチェックするなど、自分に合う楽しみ方を見つけてください。', action: <a className="link-arrow" href="/server">サーバーの機能を見る <b>→</b></a> },
  ];
  return <>
    <PageHero kicker="START HERE / NEW MEMBERS" index="00" crumbs={[{ label: '参加ガイド' }]}
      title={['はじめまして。', <em key="e">KGPへようこそ！</em>]} lead="初めてでも大丈夫。参加までの流れを、ひとつずつご案内します。" />
    <section className="section">
      <div className="wrap stack" style={{ ['--gap' as string]: 'clamp(28px, 4vw, 48px)' }}>
        <Stagger className="auto-grid" style={{ ['--min' as string]: '260px' }}>
          {steps.map((step) => <motion.article className="card spot" key={step.no} variants={staggerChild} whileHover={{ y: -6 }}>
            <span className="card-index">STEP {step.no}</span>
            <span className="card-icon" style={{ fontFamily: 'var(--font-display)' }}>{step.no}</span>
            <h3>{step.title}</h3><p>{step.body}</p><div>{step.action}</div>
          </motion.article>)}
        </Stagger>
        <Reveal className="quote">無理に話さなくても、ここにいて大丈夫。<br /><span className="muted" style={{ fontSize: '1rem', fontWeight: 500 }}>参加したばかりのときは、雰囲気を知るだけでも十分です。自分のペースで、少しずつKGPを知ってください。</span></Reveal>
      </div>
    </section>
  </>;
}
