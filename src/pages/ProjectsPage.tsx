import {
  CheckCircle2,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {CTASection} from '../components/CTASection';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA, type PortfolioProject} from '../data/portfolioData';

const PROJECT_CATEGORIES = [
  'All',
  'Web App',
  'Business',
  'Restaurant',
  'Salon',
  'E-Commerce',
  'Hotel',
  'Game',
] as const;

function ProjectImage({project}: {project: PortfolioProject}) {
  const [failed, setFailed] = useState(false);
  if (failed || !project.image) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-[#090D16] p-6 text-center">
        <FolderGit2 className="w-9 h-9 text-blue-400 mb-2" />
        <p className="text-sm font-bold text-white">{project.name}</p>
        <p className="text-xs text-slate-400 mt-1">{project.category}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.name}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
  );
}

export function ProjectsPage({
  onOpenQuoteModal,
}: {
  onOpenQuoteModal: (service?: string) => void;
}) {
  const {t} = useLanguage();
  const [category, setCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const filteredProjects = useMemo(() => {
    if (category === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter(
      (proj) => proj.category.toLowerCase() === category.toLowerCase(),
    );
  }, [category]);

  return (
    <div className="pt-20">
      <section id="projects" className="py-24 relative overflow-hidden bg-[#080B11]">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.projects.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.projects.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.projects.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mt-3">{t.projects.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4" />
          </motion.div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 text-slate-400">{t.projects.noProjectsFound}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.25, delay: Math.min(idx * 0.03, 0.2)}}
                  className="group flex flex-col rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 backdrop-blur-xl shadow-xl shadow-black/40 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewDevice('desktop');
                      setSelectedProject(project);
                    }}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 text-left"
                  >
                    <ProjectImage project={project} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B11] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#080B11]/85 border border-slate-700 text-[11px] font-semibold text-blue-300 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-blue-600/90 text-[10px] font-bold text-white">
                        Featured
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                        {project.name}
                      </h2>
                      <p className="text-xs font-medium text-indigo-300 mt-1">{project.tagline}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-3">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center gap-2.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all"
                        >
                          <span>{t.projects.liveDemo}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewDevice('desktop');
                            setSelectedProject(project);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-200 hover:bg-blue-600 hover:text-white text-xs font-bold transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t.projects.viewDetails}</span>
                        </button>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewDevice('desktop');
                            setSelectedProject(project);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Details</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Interactive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{opacity: 0, scale: 0.95, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.95, y: 12}}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0B0F19] border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 custom-scrollbar text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-400 font-semibold mb-2">
                <span>{selectedProject.category}</span>
                <span>•</span>
                <span className="text-slate-400">{selectedProject.clientName}</span>
                <span>•</span>
                <span className="text-emerald-400">{selectedProject.completionTime}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white">
                {selectedProject.name}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {selectedProject.overview}
              </p>

              {/* Device Preview Switcher */}
              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.projects.interactivePreview}
                  </span>
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('desktop')}
                      className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                        previewDevice === 'desktop'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('tablet')}
                      className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                        previewDevice === 'tablet'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Tablet className="w-3.5 h-3.5" />
                      <span>Tablet</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('mobile')}
                      className={`p-1.5 rounded-lg text-xs flex items-center gap-1 ${
                        previewDevice === 'mobile'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div
                    className={`overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition-all duration-300 ${
                      previewDevice === 'desktop'
                        ? 'w-full aspect-[16/9]'
                        : previewDevice === 'tablet'
                        ? 'w-full max-w-md aspect-[4/3]'
                        : 'w-full max-w-[260px] aspect-[9/14]'
                    }`}
                  >
                    <ProjectImage project={selectedProject} />
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Key Capabilities &amp; Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold"
                    >
                      <span>{t.projects.visitLiveSite}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onOpenQuoteModal(selectedProject.category);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
                  >
                    <span>Build Similar Project</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CTASection onOpenQuoteModal={() => onOpenQuoteModal()} />
    </div>
  );
}
