import {ArrowRight, Check, Copy, FileText, Globe, PenTool, Search, Share2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {PORTFOLIO_DATA, type ContentWritingSample} from '../data/portfolioData';

const CATEGORIES = [
  'All',
  'Blog Writing',
  'Website Content',
  'Social Media Copywriting',
  'SEO Content',
] as const;

export function ContentWritingPage({
  onOpenQuoteModal,
}: {
  onOpenQuoteModal: (service?: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSample, setActiveSample] = useState<ContentWritingSample | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePostIdx, setActivePostIdx] = useState(0);

  const filtered = PORTFOLIO_DATA.contentSamples.filter((sample) =>
    selectedCategory === 'All' ? true : sample.category === selectedCategory,
  );

  const renderCategoryIcon = (category: ContentWritingSample['category']) => {
    switch (category) {
      case 'Blog Writing':
        return <FileText className="w-4 h-4 text-blue-400" />;
      case 'Website Content':
        return <Globe className="w-4 h-4 text-indigo-400" />;
      case 'Social Media Copywriting':
        return <Share2 className="w-4 h-4 text-pink-400" />;
      case 'SEO Content':
        return <Search className="w-4 h-4 text-emerald-400" />;
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="pt-20">
      <section className="py-20 sm:py-24 relative overflow-hidden bg-[#080B11]">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-10 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <PenTool className="w-3.5 h-3.5" />
              <span>Content Writing Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Words That Inform, Engage &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                Convert
              </span>
            </h1>
            <p className="text-slate-400 text-base max-w-2xl mt-3 leading-relaxed">
              Explore 4 complete, publication-grade writing samples covering technical blog articles, conversion agency web copy, multi-channel social campaigns, and search-optimized guides.
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-5" />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Samples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((sample) => (
              <motion.article
                key={sample.id}
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                className="flex flex-col justify-between p-7 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/45 backdrop-blur-xl shadow-xl shadow-black/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-xs font-semibold text-blue-300">
                      {renderCategoryIcon(sample.category)}
                      <span>{sample.category}</span>
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {sample.wordCount} · {sample.readingTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white mb-2">{sample.title}</h2>
                  <p className="text-xs text-indigo-300 font-medium mb-3">{sample.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {sample.previewSnippet}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t border-slate-800/60">
                    {sample.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePostIdx(0);
                      setActiveSample(sample);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold hover:from-blue-500 hover:to-indigo-500 transition-all"
                  >
                    <span>Read Full Sample</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal('Content Writing')}
                    className="text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    Hire for Writing
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Reader Modal */}
      <AnimatePresence>
        {activeSample && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setActiveSample(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 12}}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B0F19] border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 custom-scrollbar text-white"
            >
              <button
                type="button"
                onClick={() => setActiveSample(null)}
                aria-label="Close sample reader"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                {activeSample.category} · {activeSample.wordCount}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-2">
                {activeSample.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1 mb-6">{activeSample.subtitle}</p>

              {/* Blog / SEO Sections */}
              {activeSample.sections && (
                <div className="space-y-6">
                  {activeSample.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3"
                    >
                      <h4 className="text-lg font-bold text-white">{sec.heading}</h4>
                      {sec.body.map((p, idx) => (
                        <p key={idx} className="text-sm text-slate-300 leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.listItems && (
                        <ul className="pt-2 space-y-2">
                          {sec.listItems.map((li) => (
                            <li
                              key={li}
                              className="flex items-start gap-2 text-xs text-slate-300"
                            >
                              <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                              <span>{li}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Website Copy Sections */}
              {activeSample.webSections && (
                <div className="space-y-5">
                  {activeSample.webSections.map((sec) => (
                    <div
                      key={sec.sectionName}
                      className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-mono uppercase text-blue-400 px-2.5 py-1 rounded bg-slate-950 border border-slate-800">
                          {sec.sectionName}
                        </span>
                        {sec.cta && (
                          <span className="text-xs font-semibold text-emerald-400">
                            CTA: &ldquo;{sec.cta}&rdquo;
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-white">{sec.headline}</h4>
                      {sec.subheadline && (
                        <p className="text-sm text-indigo-300 font-medium">{sec.subheadline}</p>
                      )}
                      <p className="text-sm text-slate-300 leading-relaxed">{sec.content}</p>
                      {sec.bulletPoints && (
                        <ul className="space-y-1.5 pt-2">
                          {sec.bulletPoints.map((bp) => (
                            <li
                              key={bp}
                              className="flex items-center gap-2 text-xs text-slate-300"
                            >
                              <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                              <span>{bp}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Social Campaign Posts */}
              {activeSample.socialPosts && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {activeSample.socialPosts.map((post, idx) => (
                      <button
                        key={post.postNumber}
                        type="button"
                        onClick={() => setActivePostIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                          activePostIdx === idx
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        Post {post.postNumber} ({post.platform.split('/')[0].trim()})
                      </button>
                    ))}
                  </div>

                  {activeSample.socialPosts[activePostIdx] && (() => {
                    const post = activeSample.socialPosts[activePostIdx];
                    const copyText = `${post.hook}\n\n${post.caption}\n\n${post.cta}\n\n${post.hashtags.join(' ')}`;
                    return (
                      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase text-blue-400">
                            Post #{post.postNumber} • {post.platform}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(copyText, `post-${post.postNumber}`)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                          >
                            {copiedId === `post-${post.postNumber}` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Post</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-sm font-bold text-white p-3 rounded-xl bg-blue-950/30 border border-blue-500/30">
                          {post.hook}
                        </p>
                        <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                          {post.caption}
                        </p>
                        <p className="text-xs text-emerald-300 font-medium">{post.cta}</p>
                        <p className="text-xs font-mono text-blue-400">
                          {post.hashtags.join(' ')}
                        </p>
                      </div>
                    );
                  })()}
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveSample(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                >
                  ← Back to Samples
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSample(null);
                    onOpenQuoteModal('Content Writing');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold"
                >
                  <span>Hire Me for Content Writing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
