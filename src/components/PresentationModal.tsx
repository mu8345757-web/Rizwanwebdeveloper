import {ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Presentation, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {PORTFOLIO_DATA} from '../data/portfolioData';

export function PresentationModal({
  isOpen,
  onClose,
  onHirePresentation,
}: {
  isOpen: boolean;
  onClose: () => void;
  onHirePresentation: () => void;
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const {presentationDesign} = PORTFOLIO_DATA;
  const slides = presentationDesign.sampleSlides;
  const currentSlide = slides[activeSlideIndex] || slides[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 15}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 15}}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0B0F19] border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 custom-scrollbar text-white"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Presentation className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                    {presentationDesign.badge}
                  </span>
                  <h3 className="text-2xl font-black text-white">{presentationDesign.title}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close presentation showcase"
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              {presentationDesign.summary}
            </p>

            {/* Interactive Slide Deck Previewer */}
            <div className="mt-6 rounded-2xl border border-slate-700/80 bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#111827] p-6 sm:p-8 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-6">
                <span>
                  SLIDE {currentSlide.slideNumber} / 0{slides.length} — {currentSlide.label}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
                    }
                    aria-label="Previous slide"
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next slide"
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {currentSlide.title}
                </h4>
                <p className="text-sm text-blue-300 font-medium">{currentSlide.subtitle}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                  {currentSlide.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="p-4 rounded-xl bg-slate-900/90 border border-slate-700/60 text-sm font-bold text-white"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Specialties Grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {presentationDesign.specialties.map((spec) => (
                <div
                  key={spec.id}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                      {spec.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {spec.proficiency}%
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white">{spec.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{spec.description}</p>
                  <div className="pt-2 space-y-1.5">
                    {spec.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                {presentationDesign.tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    {tool.name}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onHirePresentation();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg"
              >
                <span>Hire For Presentation Design</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
