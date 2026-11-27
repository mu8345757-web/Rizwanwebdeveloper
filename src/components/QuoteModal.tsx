import {Calculator, Check, MessageCircle, Send, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {PORTFOLIO_DATA} from '../data/portfolioData';

const SERVICE_OPTIONS = [
  'Website Design',
  'Business Website',
  'E-Commerce Store',
  'Landing Page',
  'AI Web Application',
  'Presentation Design',
];

const ADDONS = [
  {id: 'seo', label: 'Advanced SEO & Schema', price: 80},
  {id: 'copy', label: 'Professional Content Writing', price: 100},
  {id: 'ai', label: 'AI Assistant / API Integration', price: 150},
  {id: 'speed', label: 'Core Web Vitals Tuning', price: 60},
];

export function QuoteModal({
  isOpen,
  onClose,
  initialService,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}) {
  const navigate = useNavigate();
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [pages, setPages] = useState('5');
  const [timeline, setTimeline] = useState('2 Weeks');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo']);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const basePrice =
    service === 'E-Commerce Store'
      ? 450
      : service === 'AI Web Application'
      ? 550
      : service === 'Presentation Design'
      ? 180
      : service === 'Landing Page'
      ? 220
      : 320;
  const pageMultiplier = Number(pages) > 5 ? (Number(pages) - 5) * 35 : 0;
  const addonTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const rushMultiplier = timeline === 'Express (3-5 Days)' ? 1.25 : 1;
  const estimatedTotal = Math.round((basePrice + pageMultiplier + addonTotal) * rushMultiplier);

  const whatsappUrl = `https://wa.me/${PORTFOLIO_DATA.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Rizwan! I'd like a quote:\n• Service: ${service}\n• Pages/Slides: ${pages}\n• Timeline: ${timeline}\n• Add-ons: ${
      selectedAddons.length
        ? selectedAddons.map((id) => ADDONS.find((a) => a.id === id)?.label).join(', ')
        : 'None'
    }\n• Estimated Budget: ~$${estimatedTotal}`,
  )}`;

  const handleGoToContactForm = () => {
    onClose();
    navigate(
      `/contact?skill=${encodeURIComponent(
        `${service} (${pages} pages, ${timeline}, est. $${estimatedTotal})`,
      )}`,
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 15}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 15}}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B0F19] border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 custom-scrollbar text-white"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Project Cost &amp; Quote Request</h3>
                  <p className="text-xs text-slate-400">
                    Select your requirements for an immediate tailored estimate.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote modal"
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  1. Select Service
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SERVICE_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setService(item)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border ${
                        service === item
                          ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-md shadow-blue-500/10'
                          : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    2. Number of Pages / Slides
                  </label>
                  <select
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                    className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="1">1 Page (Landing Page)</option>
                    <option value="5">Up to 5 Pages</option>
                    <option value="10">Up to 10 Pages</option>
                    <option value="15">15+ Pages / Full Suite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    3. Delivery Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Express (3-5 Days)">Express (3-5 Days)</option>
                    <option value="1 Week">1 Week Standard</option>
                    <option value="2 Weeks">2 Weeks Complete</option>
                    <option value="Flexible">Flexible Schedule</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  4. Optional Enhancements
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between p-3 rounded-xl text-xs font-medium border transition-all ${
                          checked
                            ? 'bg-indigo-600/20 border-indigo-500/60 text-white'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              checked
                                ? 'bg-indigo-500 border-indigo-400 text-white'
                                : 'border-slate-600'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span>{addon.label}</span>
                        </span>
                        <span className="font-mono text-blue-400">+${addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Estimate Summary */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Estimated Starting Investment
                  </p>
                  <p className="text-3xl font-black text-white font-mono mt-1 tabular-nums">
                    ${estimatedTotal}{' '}
                    <span className="text-xs font-normal text-slate-400">USD (Indicative)</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleGoToContactForm}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Continue to Form</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
