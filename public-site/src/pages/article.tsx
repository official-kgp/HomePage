import { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { motion } from 'motion/react';
import { getArticle, type News } from '../lib/api';
import type { Copy, Language } from '../locales';

type ArticlePageProps = { copy: Copy; language: Language; slug: string };

function safeImageUrl(value: string): string {
  try { const url = new URL(value, window.location.origin); return url.protocol === 'https:' ? url.href : ''; }
  catch { return ''; }
}

export function ArticlePage({ copy, language, slug }: ArticlePageProps) {
  const [article, setArticle] = useState<News | null>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    let active = true; setArticle(null); setMissing(false);
    getArticle(slug).then((item) => active && setArticle(item)).catch(() => active && setMissing(true));
    return () => { active = false; };
  }, [slug]);
  if (missing) return <section className="not-found"><span className="kicker">404 / ARTICLE NOT FOUND</span><h1>{copy.article.missing}</h1><a className="btn btn-primary" href="/news"><span>{copy.article.back}</span><b>→</b></a></section>;
  if (!article) return <section className="section"><div className="wrap article"><div className="skeleton" style={{ height: 48, width: '60%' }} /><div className="skeleton" style={{ aspectRatio: '16 / 9', height: 'auto' }} /><div className="skeleton" /></div></section>;
  const excerptHtml = marked.parse(article.excerpt, { async: false }) as string;
  const articleHtml = DOMPurify.sanitize(article.content_html || excerptHtml);
  const imageUrl = safeImageUrl(article.cover_image_url);
  const date = article.published_at ? new Date(article.published_at).toLocaleDateString(language) : '';
  return <section className="section" style={{ paddingTop: 'clamp(30px, 5vw, 70px)' }}>
    <article className="wrap article">
      <nav className="breadcrumb" aria-label="パンくずリスト"><a href="/">HOME</a><span>/ <a href="/news">NEWS</a></span><span>/ {article.category}</span></nav>
      <motion.header className="stack" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="row"><span className="chip">{article.category}</span><time className="legal-meta">{date}</time></div>
        <h1>{article.title}</h1><p className="lead">{article.excerpt}</p>
      </motion.header>
      {imageUrl && <motion.img className="article-cover" src={imageUrl} alt="" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} />}
      <div className="article-content" dangerouslySetInnerHTML={{ __html: articleHtml }} />
      <a className="link-arrow" href="/news"><b>←</b> お知らせ一覧へ戻る</a>
    </article>
  </section>;
}
