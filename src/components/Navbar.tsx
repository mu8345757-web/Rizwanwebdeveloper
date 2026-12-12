import {Check, ChevronDown, Globe, Menu, MessageCircle, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';
import {SUPPORTED_LANGUAGES} from '../data/translations';
import {PWAInstallButton} from './PWAInstallButton';

function LanguageSwitcher({mobile = false}: {mobile?: boolean}) {
  const {language, languageMeta, isRTL, t, setLanguage} = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (mobile) {
    return (
      <div className="space-y-2.5 pt-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>{t.language.selectLanguage}</span>
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
            {languageMeta.flag} {languageMeta.nativeName}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const active = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  active
                    ? 'bg-blue-600/25 border border-blue-500/50 text-white'
                    : 'bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span>{lang.flag}</span>
                  <span className="truncate font-semibold">{lang.nativeName}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t.language.switcherLabel}: ${languageMeta.nativeName}`}
        className="group flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white text-xs font-medium transition-all duration-200 backdrop-blur-md"
      >
        <span className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
          <Globe className="w-3.5 h-3.5" />
        </span>
        <span className="text-xs font-semibold shrink-0">{languageMeta.flag}</span>
        <span className="hidden 2xl:inline font-semibold text-xs tracking-wide whitespace-nowrap">
          {languageMeta.nativeName}
        </span>
        {isRTL && (
          <span className="hidden 2xl:inline text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
            RTL
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180 text-blue-400' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{opacity: 0, y: 8, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 6, scale: 0.96}}
            transition={{duration: 0.16, ease: 'easeOut'}}
            className={`absolute z-50 mt-2 w-64 rounded-2xl bg-[#090D16]/95 border border-slate-700/80 shadow-2xl shadow-black/80 backdrop-blur-xl p-2.5 overflow-hidden ${
              isRTL ? 'left-0' : 'right-0'
            }`}
          >
            <div className="px-3 py-2 mb-1 border-b border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>{t.language.selectLanguage}</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">10 Languages</span>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors duration-150 text-left ${
                      active
                        ? 'bg-blue-600/20 text-white font-semibold border border-blue-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-base shrink-0 leading-none">{lang.flag}</span>
                      <div className="flex flex-col truncate">
                        <span className="font-semibold text-xs text-white leading-tight">
                          {lang.nativeName}
                        </span>
                        <span className="text-[10px] text-slate-400 leading-tight">{lang.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {lang.dir === 'rtl' && (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-950/70 text-purple-300 border border-purple-500/30">
                          RTL
                        </span>
                      )}
                      {active && (
                        <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const {t} = useLanguage();

  const navItems = [
    {name: t.nav.home, href: '/'},
    {name: t.nav.about, href: '/about'},
    {name: t.nav.skills, href: '/skills'},
    {name: t.nav.services, href: '/services'},
    {name: t.nav.projects, href: '/projects'},
    {name: t.nav.process, href: '/process'},
    {name: t.nav.contact, href: '/contact'},
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? 'py-3 bg-[#080B11]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-xl shadow-black/40'
            : 'py-4 bg-[#080B11]/50 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 xl:gap-3">
            {/* Brand Emblem */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 p-[1.5px] shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
                <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-base xl:text-lg text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-amber-300">
                    R
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm sm:text-base tracking-wider text-slate-100 uppercase group-hover:text-blue-400 transition-colors whitespace-nowrap">
                  {PORTFOLIO_DATA.personal.name}
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-widest text-slate-400 font-medium uppercase -mt-0.5 whitespace-nowrap flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>{t.nav.roleTag}</span>
                </span>
              </div>
            </Link>

            {/* Desktop Pill Nav */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-900/60 p-1 rounded-full border border-slate-800/80 backdrop-blur-md"
            >
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`relative px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm shadow-blue-500/30"
                        transition={{type: 'spring', stiffness: 400, damping: 30}}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>

              <PWAInstallButton variant="navbar" />

              <a
                href={PORTFOLIO_DATA.contact.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex p-2.5 2xl:px-3.5 rounded-full bg-slate-900/80 hover:bg-emerald-950/60 border border-slate-800 hover:border-emerald-500/40 text-emerald-400 transition-all duration-200 text-xs items-center gap-1.5 whitespace-nowrap shrink-0"
                title={t.common.whatsappMe}
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="font-medium hidden 2xl:inline">WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="hidden md:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-xs xl:text-[13px] font-semibold rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/25 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.common.letsTalk}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Toggle mobile menu"
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 hover:text-white"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={{opacity: 0, height: 0}}
              className="lg:hidden border-t border-slate-800/80 bg-[#080B11]/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-5 space-y-2 max-h-[82vh] overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                          : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <Link
                    to="/content-writing"
                    className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200"
                  >
                    Content Writing
                  </Link>
                  <Link
                    to="/cv"
                    className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200"
                  >
                    {t.nav.cv}
                  </Link>
                </div>

                <LanguageSwitcher mobile />

                <div className="pt-3 flex gap-2.5">
                  <a
                    href={PORTFOLIO_DATA.contact.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenQuoteModal();
                    }}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold"
                  >
                    {t.common.getQuote}
                  </button>
                </div>

                <div className="pt-1">
                  <PWAInstallButton variant="mobile" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
