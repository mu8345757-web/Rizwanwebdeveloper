import {ArrowRight, Calculator, FileText, Mail} from 'lucide-react';
import {motion, useMotionValue, useReducedMotion, useSpring, useTransform} from 'motion/react';
import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

function Counter({
  value,
  suffix = '',
  duration = 900,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }

    const startAnim = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      let startTs: number | null = null;
      const step = (ts: number) => {
        if (!startTs) startTs = ts;
        const progress = Math.min((ts - startTs) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.floor(eased * value));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };
      requestAnimationFrame(step);
    };

    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        startAnim();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startAnim();
        }
      },
      {threshold: 0.1},
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function HeroEmblemCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, {stiffness: 220, damping: 22});
  const springY = useSpring(mouseY, {stiffness: 220, damping: 22});
  const rotateX = useTransform(springY, [-0.5, 0.5], ['9deg', '-9deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-9deg', '9deg']);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{perspective: 1200}}
      className="relative aspect-square w-full max-w-[380px] sm:max-w-[440px] select-none cursor-pointer"
    >
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={shouldReduceMotion ? undefined : {y: [0, -7, 0]}}
        transition={{duration: 4.8, repeat: Infinity, ease: 'easeInOut'}}
        className="w-full h-full relative"
      >
        {/* Ambient Back Glows */}
        <div
          className="absolute -inset-6 rounded-full bg-gradient-to-tr from-amber-500/25 via-amber-400/15 to-transparent blur-2xl pointer-events-none"
          style={{transform: 'translateZ(-20px)'}}
        />
        <div
          className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-600/15 via-purple-600/15 to-amber-500/15 blur-xl pointer-events-none"
          style={{transform: 'translateZ(-10px)'}}
        />
        <div
          className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-400/40 via-blue-500/30 to-purple-500/30 opacity-40 blur-sm pointer-events-none"
          style={{transform: 'translateZ(5px)'}}
        />

        {/* Gold-Rimmed Circular Portrait Emblem */}
        <div
          className="relative w-full h-full rounded-full p-[5px] sm:p-[6px] bg-gradient-to-tr from-[#FFDF79] via-[#8C6D1F] to-[#FFEAA7] shadow-[0_0_35px_rgba(234,179,8,0.35),_0_25px_50px_rgba(0,0,0,0.85)]"
          style={{transform: 'translateZ(15px)'}}
        >
          <div className="w-full h-full rounded-full p-[2px] bg-[#070A11] relative overflow-hidden group">
            <div
              className="absolute inset-[2px] rounded-full border-2 border-[#D4AF37]/80 z-20 pointer-events-none shadow-[inset_0_0_12px_rgba(212,175,55,0.3)]"
              style={{transform: 'translateZ(30px)'}}
            />

            <div
              className="w-full h-full rounded-full overflow-hidden relative z-10 bg-[#0c1220]"
              style={{transform: 'translateZ(20px)'}}
            >
              {!imgFailed ? (
                <img
                  src={PORTFOLIO_DATA.personal.avatar}
                  alt="Rizwan Ahmad - Web Designer & Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-5xl font-black text-amber-300">R</span>
                  <p className="mt-2 text-lg font-bold text-white">{PORTFOLIO_DATA.personal.name}</p>
                  <p className="text-xs text-blue-400">{PORTFOLIO_DATA.personal.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {t} = useLanguage();

  return (
    <section className="relative min-h-[88vh] flex items-center pt-28 pb-20 overflow-hidden bg-[#080B11]">
      {/* Background radial lights */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[480px] h-[480px] bg-indigo-600/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                {t.hero.statusAvailable}
              </span>
            </div>

            <div>
              <p className="text-base sm:text-lg font-medium text-blue-400 mb-2">
                {t.hero.greeting}
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.05]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-indigo-300">
                  {t.hero.name}
                </span>
              </h1>
              <p className="mt-3 text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                {t.hero.role}
              </p>
            </div>

            <p className="text-slate-300/90 text-base sm:text-lg max-w-2xl leading-relaxed">
              {t.hero.bio}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 hover:scale-[1.02] transition-all whitespace-nowrap"
              >
                <span>{t.hero.viewWork}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-white font-semibold text-sm transition-all whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>{t.common.contactMe}</span>
              </Link>

              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-sm transition-all whitespace-nowrap"
              >
                <Calculator className="w-4 h-4 text-indigo-400" />
                <span>{t.common.getQuote}</span>
              </button>

              <Link
                to="/cv"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-semibold text-sm transition-all whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-amber-400" />
                <span>{t.nav.cv}</span>
              </Link>
            </div>

            {/* Animated Counters */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg">
              <div className="group">
                <p className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight group-hover:text-blue-400 transition-colors">
                  <Counter value={80} suffix="+" />
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{t.hero.projectsDone}</p>
              </div>
              <div className="group">
                <p className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight group-hover:text-indigo-400 transition-colors">
                  <Counter value={50} suffix="+" />
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{t.hero.websitesLive}</p>
              </div>
              <div className="group">
                <p className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tracking-tight">
                  <Counter value={100} suffix="%" />
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{t.hero.responsive}</p>
              </div>
            </div>
          </motion.div>

          {/* Right column: 3D Gold-rimmed Emblem Portrait */}
          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 14}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <HeroEmblemCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
