import {Download, ExternalLink, Monitor, Share, Smartphone, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {createPortal} from 'react-dom';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'navbar' | 'mobile' | 'footer';
  onAfterClick?: () => void;
}

export function PWAInstallButton({variant = 'navbar', onAfterClick}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Suppress button when already running in standalone installed mode
  if (isInstalled) {
    return null;
  }

  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top;

  const handleInstallClick = async () => {
    onAfterClick?.();
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  const buttonNode =
    variant === 'navbar' ? (
      <button
        type="button"
        onClick={handleInstallClick}
        title="Install on Windows PC, Mac & Mobile"
        aria-label="Install Portfolio App"
        className="hidden md:inline-flex items-center gap-1.5 p-2.5 xl:px-3 xl:py-2 rounded-full bg-slate-900/80 hover:bg-blue-950/60 border border-slate-800 hover:border-blue-500/40 text-blue-300 hover:text-white transition-all duration-200 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden xl:inline">Install App</span>
      </button>
    ) : variant === 'mobile' ? (
      <button
        type="button"
        onClick={handleInstallClick}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/35 text-blue-200 text-xs font-bold transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Install Portfolio App</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={handleInstallClick}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-blue-950/70 border border-slate-700/80 hover:border-blue-500/50 text-slate-200 hover:text-white text-xs font-semibold transition-all cursor-pointer shadow-sm"
      >
        <Download className="w-3.5 h-3.5 text-blue-400" />
        <span>Install App</span>
      </button>
    );

  const modalContent = (
    <AnimatePresence>
      {showGuideModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setShowGuideModal(false)}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 8}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 8}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-[#0D1321] border border-slate-800 p-6 shadow-2xl text-white"
          >
            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              aria-label="Close install instructions"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#090D16] border border-blue-500/40 flex items-center justify-center overflow-hidden shrink-0">
                <img src="/favicon.svg" alt="Rizwan Dev App Icon" className="w-full h-full" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Install Rizwan Dev on PC / Mobile</h3>
                <p className="text-xs text-slate-400">
                  Runs as a native standalone Windows Desktop &amp; Mobile App
                </p>
              </div>
            </div>

            {isIOS ? (
              <div className="space-y-3 rounded-xl bg-[#070B12] border border-slate-800/80 p-4 text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-blue-400" />
                  <span>Install on iPhone / iPad (Safari):</span>
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                  <li>
                    Tap the{' '}
                    <strong className="text-white inline-flex items-center gap-1">
                      Share <Share className="w-3 h-3 inline" />
                    </strong>{' '}
                    button in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong className="text-white">Add</strong> to launch Rizwan Dev like a
                    native app.
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 rounded-xl bg-[#070B12] border border-slate-800/80 p-4 text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-white flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-blue-400" />
                  <span>
                    {isInsideIframe
                      ? 'Open in a full Windows browser tab to install:'
                      : 'Install on Windows PC (Chrome / Edge):'}
                  </span>
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                  {isInsideIframe && (
                    <li>
                      Embedded preview frames block Windows install prompts — click{' '}
                      <strong className="text-white">Open Full Tab to Install</strong> below first.
                    </li>
                  )}
                  <li>
                    In Chrome or Microsoft Edge, click the{' '}
                    <strong className="text-white">Install App</strong> button in the navbar or the
                    monitor/install icon on the right side of the address bar.
                  </li>
                  <li>
                    Click <strong className="text-white">Install</strong> — Rizwan Dev will be added
                    to your Windows Desktop &amp; Start Menu.
                  </li>
                </ol>

                {isInsideIframe && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Full Tab to Install</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-4 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {buttonNode}
      {typeof document !== 'undefined' && document.body
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
}
