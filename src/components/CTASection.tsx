import {ArrowRight, CheckCircle2, Clock, Globe, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

export function CTASection({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {t} = useLanguage();

  return (
    <section className="py-20 relative overflow-hidden bg-[#080B11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-3xl px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 overflow-hidden bg-gradient-to-b from-[#0E1525] via-[#0A0F1A] to-[#080B12] border border-slate-800/90 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)]"
        >
          {/* Top specular hairline & refined architectural glow */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent pointer-events-none" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[540px] h-64 bg-blue-600/12 rounded-full blur-[110px] pointer-events-none" />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:24px_24px]"
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200 text-[11px] font-semibold uppercase tracking-[0.14em] mb-6 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{t.cta.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12] mb-4">
              {t.cta.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-blue-300">
                {t.cta.titleHighlight}
              </span>
            </h2>

            <p className="text-sm sm:text-lg text-slate-300/90 max-w-xl leading-relaxed mb-9 font-normal">
              {t.cta.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 w-full">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>{t.cta.talkBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={PORTFOLIO_DATA.contact.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 font-semibold text-sm hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{t.cta.whatsappBtn}</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white font-semibold text-sm hover:-translate-y-0.5 transition-all"
              >
                <span>{t.common.contactMe}</span>
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-800/80 w-full flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Fast 24h Response</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Free Project Consultation</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span>Available Worldwide</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
