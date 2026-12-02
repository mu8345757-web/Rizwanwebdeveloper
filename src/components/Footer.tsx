import {ArrowUp, Github, Instagram, Linkedin, Mail, MapPin, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';
import {PWAInstallButton} from './PWAInstallButton';

export function Footer() {
  const {t} = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    {name: t.nav.home, href: '/'},
    {name: t.nav.about, href: '/about'},
    {name: t.nav.skills, href: '/skills'},
    {name: t.nav.services, href: '/services'},
    {name: t.nav.projects, href: '/projects'},
    {name: t.nav.process, href: '/process'},
    {name: t.nav.contact, href: '/contact'},
  ];

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="relative bg-[#06080E] text-slate-400 pt-16 pb-12 border-t border-slate-800/80 overflow-hidden no-print">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-violet-500 p-[1.5px] shadow-md shadow-blue-500/20">
                <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center">
                  <span className="font-extrabold text-base text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-amber-300">
                    R
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-white uppercase tracking-wider">
                  {PORTFOLIO_DATA.personal.name}
                </h3>
                <p className="text-xs text-blue-400 font-medium -mt-0.5">
                  {PORTFOLIO_DATA.personal.role}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              &ldquo;{t.footer.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Freelance &amp; Contract Work</span>
              </div>
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="hover:text-blue-400 hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/content-writing"
                  className="hover:text-blue-400 hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                >
                  Content Writing
                </Link>
              </li>
              <li>
                <Link
                  to="/cv"
                  className="hover:text-blue-400 hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                >
                  {t.nav.cv}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${PORTFOLIO_DATA.contact.phone}`}
                  className="inline-flex items-center gap-2.5 hover:text-blue-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="font-mono">{PORTFOLIO_DATA.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-blue-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span>{PORTFOLIO_DATA.contact.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{PORTFOLIO_DATA.contact.location}</span>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PORTFOLIO_DATA.contact.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.contact.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {PORTFOLIO_DATA.personal.name}. {t.footer.rights}
          </p>
          <p>{t.footer.designerCredit}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
