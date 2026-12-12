import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useEffect, useState} from 'react';

const INTRO_PORTRAIT = '/assets/aistudio/149388e5-8210-400a-b0b0-1ed866fc2d9c_76e76afb.png';

export function PortfolioPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const timer = window.setTimeout(() => setVisible(false), 450);
      return () => window.clearTimeout(timer);
    }

    const totalDuration = 2100;
    let rafId = 0;
    let closeTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / totalDuration, 1);
      // Smooth ease-out curve matching a natural 0% -> 100% portfolio loader
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      const nextProgress = Math.min(100, Math.round(eased * 100));
      setProgress(nextProgress);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => setVisible(false), 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-preloader"
          initial={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.45, ease: 'easeInOut'}}
          aria-label="Loading Portfolio"
          role="status"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#05070C] px-6 select-none overflow-hidden"
        >
          {/* Centered Ambient Radial Spotlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.24)_0%,rgba(79,70,229,0.12)_28%,rgba(5,7,12,0.96)_68%,#05070C_100%)]"
          />

          <div className="relative z-10 flex flex-col items-center text-center w-full max-w-sm">
            {/* Circular Glowing Ring Portrait */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, scale: 0.86}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-36 h-36 sm:w-44 sm:h-44 mb-6"
            >
              {/* Outer Ambient Halo */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/45 via-indigo-500/35 to-cyan-400/40 blur-2xl opacity-80 animate-pulse pointer-events-none" />

              {/* Crisp Neon Ring Frame */}
              <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-blue-500 via-indigo-400 to-cyan-300 shadow-[0_0_38px_rgba(59,130,246,0.55)]">
                <div className="w-full h-full rounded-full p-[3px] bg-[#060911]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#0B1120] relative">
                    {!imgFailed ? (
                      <img
                        src={INTRO_PORTRAIT}
                        alt="Rizwan Ahmad"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-[50%_12%]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl font-black text-blue-400">R</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Script Signature Name */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col items-center"
            >
              <h2 className="font-script text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-indigo-300 drop-shadow-[0_0_18px_rgba(96,165,250,0.6)] leading-tight">
                Rizwan
              </h2>
              <p className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-slate-300">
                Web Developer
              </p>
            </motion.div>

            {/* Loading Progress Row + Bar */}
            <motion.div
              initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.24}}
              className="mt-8 w-64 sm:w-72"
            >
              <div className="flex items-center justify-between text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-slate-400 mb-2">
                <span>Loading Portfolio</span>
                <span className="text-blue-300 tabular-nums">{progress}%</span>
              </div>
              <div className="h-[3px] w-full rounded-full bg-slate-800/90 overflow-hidden">
                <div
                  style={{width: `${progress}%`}}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-300 shadow-[0_0_12px_rgba(59,130,246,0.75)] transition-[width] duration-75 ease-out"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
