import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { site } from './config/site';
import { dictionaries, preferredLanguage, type Language } from './locales';
import { Footer, Header, OpeningScreen, type RouteName } from './components/chrome';
import { Backdrop, TapLayer, useSpotlight } from './components/fx';
import { ArticlePage } from './pages/article';
import { ContactPage } from './pages/contact';
import { FaqPage } from './pages/faq';
import { GuidePage } from './pages/guide';
import { HomePage } from './pages/home';
import { IrohaProfilePage } from './pages/iroha';
import { IrohaMusicPage } from './pages/irohaMusic';
import { IrohaStreamsPage } from './pages/irohaStreams';
import { NewsPage } from './pages/news';
import { PrivacyPage } from './pages/privacy';
import { PreviewPage } from './pages/preview';
import { NotFoundPage } from './pages/notFound';
import { ServerPage } from './pages/server';
import { TermsPage } from './pages/terms';
import RulePage from './pages/rule';
import './styles.css';

type Route = { name: Exclude<RouteName, 'article'> } | { name: 'article'; slug: string };

function resolveRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'home' };
  if (path === '/server') return { name: 'server' };
  if (path === '/guide') return { name: 'guide' };
  if (path === '/faq') return { name: 'faq' };
  if (path === '/news') return { name: 'news' };
  if (path === '/contact') return { name: 'contact' };
  if (path === '/rule' || path === '/rules') return { name: 'rule' };
  if (path === '/terms' || path === '/tos') return { name: 'terms' };
  if (path === '/privacy') return { name: 'privacy' };
  if (path === '/preview') return { name: 'preview' };
  if (path === '/iroha') return { name: 'iroha' };
  if (path === '/iroha/music') return { name: 'irohaMusic' };
  if (path === '/iroha/streams' || path === '/iroha/stream') return { name: 'irohaStreams' };
  const articleMatch = path.match(/^\/news\/(.+)$/);
  if (articleMatch) {
    try { return { name: 'article', slug: decodeURIComponent(articleMatch[1]) }; }
    catch { return { name: 'notFound' }; }
  }
  return { name: 'notFound' };
}

function useClientNavigation(onNavigate: (path: string) => void) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest('a');
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      event.preventDefault();
      if (url.pathname + url.search !== window.location.pathname + window.location.search) {
        window.history.pushState({}, '', url.pathname + url.search + url.hash);
      }
      onNavigate(url.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    const onPop = () => onNavigate(window.location.pathname);
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('popstate', onPop); };
  }, [onNavigate]);
}

function App() {
  const [language, setLanguage] = useState<Language>(preferredLanguage);
  const [pathname, setPathname] = useState(window.location.pathname);
  const copy = dictionaries[language];
  const route = resolveRoute(pathname);
  useClientNavigation(setPathname);
  useSpotlight();

  useEffect(() => {
    localStorage.setItem('kgp-language', language);
    document.documentElement.lang = language;
    const titles: Record<Route['name'], string> = {
      home: copy.siteName, server: 'サーバー紹介', guide: '参加ガイド', faq: 'よくある質問',
      news: copy.nav.news, article: copy.nav.news, contact: copy.nav.contact, rule: 'コミュニティルール',
      terms: '利用規約', privacy: 'プライバシーポリシー', preview: 'プレビュー認証',
      iroha: '風真いろは プロフィール', irohaMusic: '風真いろは 音楽', irohaStreams: '風真いろは 配信', notFound: copy.common.notFound,
    };
    document.title = route.name === 'home' ? `${copy.siteName} | Kazamatai Community` : `${titles[route.name]} | ${copy.siteName}`;
  }, [copy, language, route.name]);

  const page = (() => {
    switch (route.name) {
      case 'home': return <HomePage copy={copy} language={language} inviteUrl={site.inviteUrl} />;
      case 'server': return <ServerPage copy={copy} inviteUrl={site.inviteUrl} />;
      case 'guide': return <GuidePage copy={copy} inviteUrl={site.inviteUrl} />;
      case 'faq': return <FaqPage />;
      case 'news': return <NewsPage copy={copy} language={language} />;
      case 'article': return <ArticlePage copy={copy} language={language} slug={route.slug} />;
      case 'contact': return <ContactPage copy={copy} contactEmail={site.contact} apiUrl={site.contactApi} />;
      case 'rule': return <RulePage />;
      case 'terms': return <TermsPage />;
      case 'privacy': return <PrivacyPage />;
      case 'preview': return <PreviewPage />;
      case 'iroha': return <IrohaProfilePage />;
      case 'irohaMusic': return <IrohaMusicPage />;
      case 'irohaStreams': return <IrohaStreamsPage />;
      case 'notFound': return <NotFoundPage copy={copy} />;
    }
  })();

  return <MotionConfig reducedMotion="user">
    <Backdrop /><TapLayer /><OpeningScreen />
    <a className="skip-link" href="#main-content">{copy.common.skip}</a>
    <Header route={route.name} copy={copy} language={language} onLanguageChange={setLanguage} />
    <AnimatePresence mode="wait">
      <motion.main id="main-content" key={pathname}
        initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        {page}
      </motion.main>
    </AnimatePresence>
    <Footer copy={copy} />
  </MotionConfig>;
}

const root = document.getElementById('app');
if (!root) throw new Error('App root was not found.');
createRoot(root).render(<App />);
