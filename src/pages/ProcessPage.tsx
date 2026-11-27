import {CheckCircle2, Code2, Compass, Map as MapIcon, PenTool, Rocket, Sparkles} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {CTASection} from '../components/CTASection';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

export function ProcessPage({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {t} = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const steps = PORTFOLIO_DATA.process;
  const activeStep = steps[activeIndex] || steps[0];

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-blue-400" />;
      case 'Map':
        return <MapIcon className="w-6 h-6 text-indigo-400" />;
      case 'Code':
        return <Code2 className="w-6 h-6 text-emerald-400" />;
      case 'PenTool':
        return <PenTool className="w-6 h-6 text-purple-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <div className="pt-20">
      <section
        id="process"
        className="py-24 relative overflow-hidden bg-[#090D16]/90 border-t border-slate-800/40"
      >
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.process.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.process.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.process.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mt-3">{t.process.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />
          </motion.div>

          {/* 5 Phase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 relative">
            <div className="hidden lg:block absolute top-14 left-10 right-10 h-[2px] bg-slate-800 z-0" />

            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative z-10 text-left p-6 rounded-3xl border transition-all duration-200 flex flex-col justify-between ${
                    isActive
                      ? 'bg-slate-900/95 border-blue-500 shadow-xl shadow-blue-500/15 -translate-y-1'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                        {renderIcon(step.icon)}
                      </div>
                      <span className="text-xs font-mono font-bold text-blue-400">
                        {t.process.stepPrefix} {step.step}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-white mb-2">{step.title}</h2>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.shortDesc}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-800/70 text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{step.deliverable}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Focus Panel */}
          <div className="mt-10 p-7 sm:p-9 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">
                Active Focus — {t.process.stepPrefix} {activeStep.step}
              </span>
              <h3 className="text-2xl font-bold text-white">{activeStep.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{activeStep.shortDesc}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 shrink-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Phase Deliverable
              </p>
              <p className="text-sm font-semibold text-emerald-400">{activeStep.deliverable}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection onOpenQuoteModal={onOpenQuoteModal} />
    </div>
  );
}
