import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Layout,
  PenTool,
  Presentation,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from 'react-router-dom';
import {CTASection} from '../components/CTASection';
import {useLanguage} from '../context/LanguageContext';

export function ServicesPage({
  onOpenQuoteModal,
  onOpenPresentationModal,
}: {
  onOpenQuoteModal: (service?: string) => void;
  onOpenPresentationModal: () => void;
}) {
  const {t} = useLanguage();

  const renderIcon = (idx: number) => {
    const cls = 'w-6 h-6 text-blue-400';
    switch (idx) {
      case 0:
        return <Layout className={cls} />;
      case 1:
        return <Briefcase className="w-6 h-6 text-indigo-400" />;
      case 2:
        return <ShoppingBag className="w-6 h-6 text-emerald-400" />;
      case 3:
        return <Rocket className="w-6 h-6 text-amber-400" />;
      case 4:
        return <Bot className="w-6 h-6 text-purple-400" />;
      default:
        return <RefreshCw className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <div className="pt-20">
      <section className="py-24 relative overflow-hidden bg-[#080B11]">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.services.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.services.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.services.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mt-3">{t.services.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />

            {/* Specialized Showcases Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenPresentationModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-200 text-xs font-bold transition-all"
              >
                <Presentation className="w-4 h-4" />
                <span>{t.services.presentationModalBtn}</span>
              </button>

              <Link
                to="/content-writing"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition-all"
              >
                <PenTool className="w-4 h-4 text-blue-400" />
                <span>{t.services.contentWritingBtn}</span>
              </Link>
            </div>
          </motion.div>

          {/* 6 Core Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((item, idx) => (
              <motion.article
                key={item.key}
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3, delay: idx * 0.05}}
                className="flex flex-col justify-between p-7 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/45 backdrop-blur-xl shadow-xl shadow-black/40 transition-colors"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center mb-5">
                    {renderIcon(idx)}
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2.5">{item.title}</h2>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">{item.desc}</p>

                  <ul className="space-y-2.5">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/70">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(item.key)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 hover:from-blue-600 hover:to-indigo-600 border border-blue-500/30 text-blue-200 hover:text-white text-xs font-bold transition-all"
                  >
                    <span>{t.services.hireForService}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTASection onOpenQuoteModal={() => onOpenQuoteModal()} />
    </div>
  );
}
