import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { site } from '../config/site';
import { languages, type Copy, type Language } from '../locales';
import { DiscordIcon } from './ui';

export type RouteName =
  | 'home' | 'server' | 'guide' | 'faq' | 'news' | 'article' | 'contact' | 'rule' | 'terms' | 'privacy'
  | 'preview' | 'iroha' | 'irohaMusic' | 'irohaStreams' | 'notFound';

const logo = 'https://img.suiten.site/Image/kgp-logo.png';
const ease = [0.22, 1, 0.36, 1] as const;

type NavItem = { route: RouteName | RouteName[]; href: string; label: string; en: string };
const groups: { key: string; index: string; label: string; items: NavItem[] }[] = [
  { key: 'server', index: '01', label: 'サーバー', items: [
    { route: 'server', href: '/server', label: 'サーバー紹介', en: 'ABOUT KGP' },
    { route: 'guide', href: '/guide', label: '参加ガイド', en: 'GETTING STARTED' },
    { route: 'faq', href: '/faq', label: 'よくある質問', en: 'FAQ' },
  ] },
  { key: 'iroha', index: '02', label: '風真いろは', items: [
    { route: 'iroha', href: '/iroha', label: 'プロフィール', en: 'PROFILE' },
    { route: 'irohaMusic', href: '/iroha/music', label: 'Music', en: 'OFFICIAL RELEASES' },
    { route: 'irohaStreams', href: '/iroha/streams', label: 'Video', en: 'STREAMS & ARCHIVES' },
  ] },
  { key: 'community', index: '03', label: 'コミュニティ', items: [
    { route: ['news', 'article'], href: '/news', label: 'お知らせ', en: 'NEWS & JOURNAL' },
    { route: 'contact', href: '/contact', label: 'お問い合わせ', en: 'CONTACT' },
  ] },
];
const legal: { route: RouteName; href: string; label: string }[] = [
  { route: 'rule', href: '/rule', label: 'コミュニティルール' },
  { route: 'terms', href: '/terms', label: '利用規約' },
  { route: 'privacy', href: '/privacy', label: 'プライバシー' },
];
const quick: { route: RouteName[]; href: string; label: string }[] = [
  { route: ['server', 'guide', 'faq'], href: '/server', label: 'サーバー' },
  { route: ['iroha', 'irohaMusic', 'irohaStreams'], href: '/iroha', label: '風真いろは' },
  { route: ['news', 'article'], href: '/news', label: 'お知らせ' },
  { route: ['contact'], href: '/contact', label: 'お問い合わせ' },
];

const matches = (route: RouteName, target: RouteName | RouteName[]) => Array.isArray(target) ? target.includes(route) : route === target;

function LanguagePicker({ language, copy, onChange }: { language: Language; copy: Copy; onChange: (next: Language) => void }) {
  return <div className="language-picker" role="group" aria-label={copy.nav.language}>
    {languages.map((option) => <motion.button aria-label={option.label} aria-pressed={language === option.id} whileTap={{ scale: 0.85, rotate: -8 }}
      className={language === option.id ? 'language-button is-selected' : 'language-button'}
      key={option.id} onClick={() => onChange(option.id)} title={option.label} type="button">{option.id === 'pt-BR' ? 'PT' : option.id.toUpperCase()}</motion.button>)}
  </div>;
}

type HeaderProps = { route: RouteName; copy: Copy; language: Language; onLanguageChange: (next: Language) => void };

export function Header({ route, copy, language, onLanguageChange }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const activeGroup = groups.find((group) => group.items.some((item) => matches(route, item.route)))?.key ?? null;
  const [expanded, setExpanded] = useState<string | null>(activeGroup ?? 'server');

  useEffect(() => { setExpanded(activeGroup ?? 'server'); setOpen(false); }, [route, activeGroup]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);
  const close = () => setOpen(false);

  return <header className="site-header">
    <motion.div className="header-bar glass" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease }}>
      <a className="brand" href="/" aria-label={copy.siteName}>
        <motion.img src={logo} alt="" referrerPolicy="no-referrer" whileHover={{ rotate: 18 }} whileTap={{ scale: 0.8, rotate: -30 }} />
        <span className="brand-text"><strong>{copy.siteName}</strong><small>OFFICIAL COMMUNITY PORTAL</small></span>
      </a>
      <nav className="header-quick" aria-label="クイックリンク">
        {quick.map((item) => <a key={item.href} href={item.href} className={item.route.includes(route) ? 'is-active' : undefined}>{item.label}</a>)}
      </nav>
      <div className="header-actions">
        <motion.a className="btn btn-discord btn-sm header-login" href={site.dashLoginUrl} whileTap={{ scale: 0.9 }} whileHover={{ y: -2 }} aria-label="Discordでログイン">
          <DiscordIcon /><span>ログイン</span>
        </motion.a>
        <motion.button className={open ? 'menu-toggle is-open' : 'menu-toggle'} type="button" whileTap={{ scale: 0.86 }}
          aria-expanded={open} aria-controls="site-drawer" aria-label={open ? copy.common.menuClose : copy.common.menuOpen}
          onClick={() => setOpen((value) => !value)}><span /><span /></motion.button>
      </div>
    </motion.div>

    <AnimatePresence>
      {open && <>
        <motion.button key="scrim" className="nav-scrim" aria-label={copy.common.menuClose} type="button" onClick={close}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        <motion.nav key="drawer" className="drawer" id="site-drawer" aria-label={copy.common.mainNavigation}
          initial={{ x: '105%' }} animate={{ x: 0 }} exit={{ x: '105%' }} transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
          <div className="drawer-head"><span className="kicker">EXPLORE KGP</span>
            <button className="drawer-close" type="button" onClick={close} aria-label={copy.common.menuClose}>✕</button></div>
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }} className="stack" style={{ ['--gap' as string]: '6px' }}>
            <motion.a variants={itemVariants} className="drawer-home" href="/" aria-current={route === 'home' ? 'page' : undefined}>
              <span>{copy.nav.home}</span><small>00 / HOME</small></motion.a>
            {groups.map((group) => {
              const isOpen = expanded === group.key;
              return <motion.div variants={itemVariants} className="nav-group" key={group.key}>
                <button className="nav-group-trigger" type="button" aria-expanded={isOpen} aria-controls={`submenu-${group.key}`}
                  onClick={() => setExpanded(isOpen ? null : group.key)}>
                  <span><i>{group.index}</i>{group.label}</span><b className="nav-chevron" aria-hidden="true">›</b>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && <motion.div className="nav-submenu" id={`submenu-${group.key}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                    <div className="nav-submenu-inner">
                      {group.items.map((item) => {
                        const current = matches(route, item.route);
                        return <a key={item.href} href={item.href} className={current ? 'is-current' : undefined} aria-current={current ? 'page' : undefined}>
                          {item.label}<small>{item.en}</small></a>;
                      })}
                    </div>
                  </motion.div>}
                </AnimatePresence>
              </motion.div>;
            })}
            <motion.div variants={itemVariants} className="legal-row">
              <span className="kicker">POLICIES</span>
              <div className="legal-links">
                {legal.map((item) => <a key={item.href} href={item.href} className={route === item.route ? 'is-current' : undefined}
                  aria-current={route === item.route ? 'page' : undefined}>{item.label}</a>)}
              </div>
            </motion.div>
          </motion.div>
          <div className="drawer-foot">
            <LanguagePicker language={language} copy={copy} onChange={onLanguageChange} />
            <motion.a className="btn btn-discord" href={site.dashLoginUrl} whileTap={{ scale: 0.95 }}><DiscordIcon /><span>Discordでログイン</span><b aria-hidden="true">→</b></motion.a>
            <motion.a className="btn btn-ghost" href={site.inviteUrl} target="_blank" rel="noreferrer" whileTap={{ scale: 0.95 }}><span>Discordサーバーに参加</span><b aria-hidden="true">↗</b></motion.a>
          </div>
        </motion.nav>
      </>}
    </AnimatePresence>
  </header>;
}

const itemVariants = { hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease } } };

export function Footer({ copy }: { copy: Copy }) {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/"><img src={logo} alt="" referrerPolicy="no-referrer" /><span className="brand-text"><strong>{copy.siteName}</strong><small>KAZAMATAI GATHERING PLACE</small></span></a>
          <p>{copy.footer.footerDescription1}</p>
          <p>{copy.footer.footerDescription2}</p>
        </div>
        <div className="footer-col"><h3>EXPLORE</h3>
          <a href="/server">サーバー紹介</a><a href="/guide">参加ガイド</a><a href="/faq">よくある質問</a><a href="/news">お知らせ</a></div>
        <div className="footer-col"><h3>KAZAMA IROHA</h3>
          <a href="/iroha">プロフィール</a><a href="/iroha/music">Music</a><a href="/iroha/streams">Video</a></div>
        <div className="footer-col"><h3>{copy.footer.follow}</h3>
          <div className="socials">
            <a href="https://x.com/official_kgp" target="_blank" rel="noreferrer">X</a>
            <a href="https://instagram.com/kazamatai_gp" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.youtube.com/@official_kgp" target="_blank" rel="noreferrer">YouTube</a>
            <a href={site.inviteUrl} target="_blank" rel="noreferrer">Discord</a>
            <a href="https://note.com/official_kgp" target="_blank" rel="noreferrer">note</a>
          </div>
          <h3>{copy.common.contact}</h3><a href={`mailto:${site.contact}`}>{site.contact}</a>
          <div className="legal-links">{legal.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 - 2026 {copy.siteName}. {copy.footer.rights}</span>
        <motion.button className="to-top" type="button" whileTap={{ scale: 0.9, y: -4 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</motion.button>
      </div>
    </div>
  </footer>;
}

export function OpeningScreen() {
  const [visible, setVisible] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem('kgp-opening-seen') !== '1';
  });
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => { setVisible(false); sessionStorage.setItem('kgp-opening-seen', '1'); }, 1700);
    return () => window.clearTimeout(timer);
  }, [visible]);
  return <AnimatePresence>
    {visible && <motion.div className="opening" role="status" aria-label="KGP" key="opening"
      exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease }} style={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className="fx-grid" />
      <motion.div className="opening-core" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}>
        <div className="opening-logo"><img src={logo} alt="" referrerPolicy="no-referrer" /></div>
        <p className="opening-name">KAZAMATAI GATHERING PLACE</p>
        <div className="opening-bar"><motion.span initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.4, ease }} /></div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}
