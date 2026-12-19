import {
  ArrowRight,
  Atom,
  Bot,
  Clapperboard,
  Cloud,
  Code2,
  Database,
  Figma,
  FileCode,
  GitBranch,
  Globe,
  Layers,
  Palette,
  PenTool,
  Presentation,
  Smartphone,
  Sparkles,
  TabletSmartphone,
  Terminal,
  TrendingUp,
  Webhook,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

const SKILL_CATEGORIES = [
  'All',
  'Frontend & Code',
  'Tools & AI',
  'Cloud & Hosting',
  'CMS & Platforms',
  'Presentation Design',
  'Design & Creative',
] as const;

function SkillIcon({name}: {name: string}) {
  const cls = 'w-5 h-5 text-blue-400';
  switch (name) {
    case 'FileCode':
      return <FileCode className={cls} />;
    case 'Palette':
      return <Palette className={cls} />;
    case 'Code2':
      return <Code2 className={cls} />;
    case 'Atom':
      return <Atom className={cls} />;
    case 'Smartphone':
      return <Smartphone className={cls} />;
    case 'Layers':
      return <Layers className={cls} />;
    case 'Bot':
      return <Bot className={cls} />;
    case 'Sparkles':
      return <Sparkles className={cls} />;
    case 'Webhook':
      return <Webhook className={cls} />;
    case 'Database':
      return <Database className={cls} />;
    case 'GitBranch':
      return <GitBranch className={cls} />;
    case 'Cloud':
      return <Cloud className={cls} />;
    case 'Globe':
      return <Globe className={cls} />;
    case 'PenTool':
      return <PenTool className={cls} />;
    case 'Presentation':
      return <Presentation className={cls} />;
    case 'TrendingUp':
      return <TrendingUp className={cls} />;
    case 'Figma':
      return <Figma className={cls} />;
    case 'Clapperboard':
      return <Clapperboard className={cls} />;
    case 'Terminal':
      return <Terminal className={cls} />;
    case 'TabletSmartphone':
      return <TabletSmartphone className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function SkillsPage() {
  const {t} = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_DATA.skills;
    return PORTFOLIO_DATA.skills.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-20">
      <section className="py-24 relative overflow-hidden bg-[#080B11]">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.skills.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.skills.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.skills.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mt-3">{t.skills.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />
          </motion.div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, idx) => (
              <motion.article
                key={skill.name}
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.25, delay: Math.min(idx * 0.03, 0.25)}}
                className="flex flex-col justify-between p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/45 backdrop-blur-xl shadow-xl shadow-black/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center shrink-0">
                        <SkillIcon name={skill.iconName} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-white leading-tight">{skill.name}</h2>
                        <p className="text-xs text-blue-400 font-medium">{skill.category}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mb-4">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
                      style={{width: `${skill.level}%`}}
                    />
                  </div>

                  <p className="text-xs font-semibold text-slate-300 mb-2">{skill.experience}</p>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{skill.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {skill.subSkills.map((sub) => (
                      <span
                        key={sub}
                        className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-[11px] text-slate-300"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-800/70">
                  <Link
                    to={`/contact?skill=${encodeURIComponent(skill.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-white transition-colors"
                  >
                    <span>{t.skills.discussSkill}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
