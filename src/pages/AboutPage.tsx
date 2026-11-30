import {Download, FileText, FolderGit2, Globe, Layers, Mail, Smartphone, Sparkles, Zap} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from 'react-router-dom';
import {CTASection} from '../components/CTASection';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

export function AboutPage({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {t} = useLanguage();

  const pillars = [
    {
      title: t.about.pillars.cleanUI,
      desc: t.about.pillars.cleanUIDesc,
      icon: <Layers className="w-5 h-5 text-blue-400" />,
    },
    {
      title: t.about.pillars.responsive,
      desc: t.about.pillars.responsiveDesc,
      icon: <Smartphone className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: t.about.pillars.smoothUX,
      desc: t.about.pillars.smoothUXDesc,
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
    },
    {
      title: t.about.pillars.speed,
      desc: t.about.pillars.speedDesc,
      icon: <Zap className="w-5 h-5 text-amber-400" />,
    },
  ];

  const stats = [
    {
      value: '3+',
      label: t.about.stats.experience,
      sublabel: t.about.stats.experienceSub,
      icon: <FolderGit2 className="w-6 h-6 text-blue-400" />,
    },
    {
      value: '80+',
      label: t.about.stats.projects,
      sublabel: t.about.stats.projectsSub,
      icon: <Globe className="w-6 h-6 text-indigo-400" />,
    },
    {
      value: '100%',
      label: t.about.stats.satisfaction,
      sublabel: t.about.stats.satisfactionSub,
      icon: <Zap className="w-6 h-6 text-purple-400" />,
    },
    {
      value: '24/7',
      label: t.about.stats.support,
      sublabel: t.about.stats.supportSub,
      icon: <Smartphone className="w-6 h-6 text-amber-400" />,
    },
  ];

  return (
    <div className="pt-20">
      <section
        id="about"
        className="py-24 relative overflow-hidden bg-[#090D16]/60 border-b border-slate-800/40"
      >
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.about.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.about.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.about.titleHighlight}
              </span>
            </h1>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35}}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl shadow-xl shadow-black/40">
                <h2 className="text-2xl font-bold text-white mb-4">{t.about.headline}</h2>
                <p className="text-lg text-slate-300 leading-relaxed mb-5">
                  &ldquo;{t.about.bioQuote}&rdquo;
                </p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{t.about.paragraph}</p>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
                  <Link
                    to="/cv"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{t.nav.cv}</span>
                  </Link>
                  <Link
                    to="/cv"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 border border-slate-700 hover:border-blue-500/40 text-slate-200 text-xs font-semibold hover:-translate-y-0.5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-400" />
                    <span>{t.common.downloadCV} (PDF)</span>
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700 hover:-translate-y-0.5 transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{t.common.contactMe}</span>
                  </Link>
                </div>
              </div>

              {/* 4 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-blue-500/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mb-3">
                      {pillar.icon}
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{pillar.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Poster Image + Stats Grid */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, delay: 0.08}}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              {/* Poster Image Card */}
              <div className="relative rounded-3xl overflow-hidden p-2 bg-gradient-to-tr from-amber-500/30 via-blue-500/20 to-purple-500/30 border border-amber-500/40 shadow-2xl shadow-amber-500/10">
                <div className="rounded-2xl overflow-hidden bg-[#0A0E17] relative aspect-square group">
                  <img
                    src={PORTFOLIO_DATA.personal.posterImage}
                    alt="Rizwan Ahmad - Web Designer & Developer"
                    className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl shadow-lg flex flex-col justify-between min-h-[160px]"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center justify-center">
                      {stat.icon}
                    </div>
                    <div className="mt-4">
                      <p className="text-3xl font-black text-white font-mono tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-sm font-bold text-slate-200 mt-1">{stat.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection onOpenQuoteModal={onOpenQuoteModal} />
    </div>
  );
}
