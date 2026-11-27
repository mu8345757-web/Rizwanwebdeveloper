import {ArrowRight, MessageCircle, Sparkles} from 'lucide-react';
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
          className="relative rounded-3xl p-8 sm:p-14 lg:p-16 overflow-hidden bg-gradient-to-b from-slate-900/90 via-[#0B0F19] to-slate-950 border border-slate-700/70 shadow-2xl shadow-black/80"
        >
          {/* Glowing Horizon Arc */}
          <div className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[140%] max-w-[1200px] h-72 rounded-[50%] bg-gradient-to-t from-blue-600/30 via-indigo-500/15 to-transparent blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[120%] max-w-[1000px] h-40 rounded-[50%] border-t-2 border-blue-500/50 shadow-[0_-15px_60px_rgba(59,130,246,0.4)] pointer-events-none" />
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/70 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.cta.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
              {t.cta.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.cta.titleHighlight}
              </span>
            </h2>

            <p className="text-base sm:text-xl text-slate-300 max-w-xl leading-relaxed mb-10">
              &ldquo;{t.cta.subtitle}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 hover:scale-[1.03] transition-all"
              >
                <span>{t.cta.talkBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={PORTFOLIO_DATA.contact.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 hover:scale-[1.03] transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.cta.whatsappBtn}</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-all"
              >
                <span>{t.common.contactMe}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
