import {
  BadgeCheck,
  CheckCircle2,
  Globe,
  Plus,
  Quote,
  Send,
  ShieldCheck,
  Star,
  Upload,
  User,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState, type ChangeEvent, type FormEvent} from 'react';
import {PORTFOLIO_DATA, type TestimonialItem} from '../data/portfolioData';

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable.'));
          return;
        }
        const scale = Math.max(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getCountryCode(country: string, fallbackFlag?: string): string {
  if (country === 'Pakistan') return 'PK';
  if (country === 'Malaysia') return 'MY';
  if (country === 'UAE') return 'AE';
  if (country === 'United Kingdom') return 'UK';
  if (country === 'United States') return 'US';
  if (country === 'Germany') return 'DE';
  if (fallbackFlag && /^[A-Z]{2}$/.test(fallbackFlag)) return fallbackFlag;
  return 'GL';
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(PORTFOLIO_DATA.testimonials);
  const [countryFilter, setCountryFilter] = useState<'All' | 'Pakistan' | 'Malaysia'>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState('Founder & CEO');
  const [clientCompany, setClientCompany] = useState('');
  const [country, setCountry] = useState('Pakistan');
  const [city, setCity] = useState('Lahore');
  const [rating, setRating] = useState(5);
  const [projectType, setProjectType] = useState('Full-Stack Web App');
  const [quote, setQuote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'success' | 'error'; text: string} | null>(null);
  const [isClickPaused, setIsClickPaused] = useState(false);
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isClickPaused) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (marqueeRef.current && !marqueeRef.current.contains(event.target as Node)) {
        setIsClickPaused(false);
        setActiveCardKey(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsClickPaused(false);
        setActiveCardKey(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isClickPaused]);

  useEffect(() => {
    let active = true;
    fetch('/api/testimonials')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          const existingIds = new Set(data.testimonials.map((item: TestimonialItem) => item.id));
          const merged = [
            ...data.testimonials,
            ...PORTFOLIO_DATA.testimonials.filter((item) => !existingIds.has(item.id)),
          ];
          setTestimonials(merged);
        }
      })
      .catch(() => {
        // Fallback silently to default testimonials
      });
    return () => {
      active = false;
    };
  }, []);

  const totalCount = testimonials.length;
  const pakistanCount = testimonials.filter((item) => item.country === 'Pakistan').length;
  const malaysiaCount = testimonials.filter((item) => item.country === 'Malaysia').length;

  const filtered =
    countryFilter === 'All'
      ? testimonials
      : testimonials.filter((item) => item.country === countryFilter);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setAvatarPreview(dataUrl);
      setFeedback(null);
    } catch {
      setFeedback({type: 'error', text: 'Please select a valid PNG, JPG, or WebP image.'});
    }
  };

  const resetModalState = () => {
    setAvatarPreview('');
    setClientName('');
    setClientRole('Founder & CEO');
    setClientCompany('');
    setCountry('Pakistan');
    setCity('Lahore');
    setRating(5);
    setProjectType('Full-Stack Web App');
    setQuote('');
    setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          clientName,
          clientRole,
          clientCompany,
          country,
          city,
          projectType,
          rating,
          quote,
          avatar: avatarPreview || undefined,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        testimonial?: TestimonialItem;
        error?: string;
      };

      if (!response.ok || !data.testimonial) {
        setFeedback({type: 'error', text: data.error || 'Could not submit review.'});
        setSubmitting(false);
        return;
      }

      setTestimonials((prev) => [data.testimonial!, ...prev]);
      setFeedback({type: 'success', text: 'Thank you! Your review has been published.'});
      setSubmitting(false);
      setTimeout(() => {
        setShowAddModal(false);
        resetModalState();
      }, 900);
    } catch {
      setFeedback({type: 'error', text: 'Network error while saving review.'});
      setSubmitting(false);
    }
  };

  return (
    <section
      id="testimonials"
      className="py-24 relative overflow-hidden bg-[#060911] border-t border-slate-800/40"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] bg-blue-600/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.35}}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-blue-500/30 text-blue-400 text-[11px] font-bold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VERIFIED CLIENT FEEDBACK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            What <span className="text-blue-400">Clients</span> Say
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Real reviews and feedback from founders, entrepreneurs, and clients across Pakistan,
            Malaysia, and beyond.
          </p>
        </motion.div>

        {/* Centered Filter Pills + Add Your Review Button */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            type="button"
            onClick={() => setCountryFilter('All')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
              countryFilter === 'All'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                : 'bg-[#0D1321] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>All Clients ({totalCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setCountryFilter('Pakistan')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
              countryFilter === 'Pakistan'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                : 'bg-[#0D1321] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            <span className="text-[10px] font-bold tracking-wider opacity-75">PK</span>
            <span>Pakistan</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                countryFilter === 'Pakistan'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {pakistanCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCountryFilter('Malaysia')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
              countryFilter === 'Malaysia'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/30'
                : 'bg-[#0D1321] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            <span className="text-[10px] font-bold tracking-wider opacity-75">MY</span>
            <span>Malaysia</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                countryFilter === 'Malaysia'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {malaysiaCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-950/60 hover:bg-indigo-600/30 border border-indigo-500/50 text-indigo-300 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-lg shadow-indigo-950/40"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Your Review</span>
          </button>
        </div>

        {/* Testimonials Marquee Animation Rows */}
        <div
          ref={marqueeRef}
          className={`space-y-6 overflow-hidden relative py-4 mask-gradient marquee-track ${
            isClickPaused ? 'is-paused' : ''
          }`}
        >
          {/* Gradient Edge Masks for Smooth Marquee Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060911] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060911] to-transparent z-20 pointer-events-none" />

          {/* Row 1: Sliding Left */}
          <div className="flex overflow-hidden">
            <div className="flex gap-6 shrink-0 pr-6 animate-marquee-left">
              {[...filtered, ...filtered].map((item, idx) => {
                const countryCode = getCountryCode(item.country, item.flag);
                const cardKey = `${item.id}-r1-${idx}`;
                const isSelected = isClickPaused && activeCardKey === cardKey;
                return (
                  <div
                    key={cardKey}
                    onClick={() => {
                      if (isClickPaused && activeCardKey === cardKey) {
                        setIsClickPaused(false);
                        setActiveCardKey(null);
                      } else {
                        setIsClickPaused(true);
                        setActiveCardKey(cardKey);
                      }
                    }}
                    className={`w-[360px] sm:w-[400px] flex flex-col justify-between p-6 rounded-2xl bg-[#0D1321]/95 text-white border shadow-xl shadow-black/40 shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-blue-500/70 ring-1 ring-blue-500/40'
                        : 'border-slate-800/80 hover:border-blue-500/40'
                    }`}
                  >
                    <div>
                      {/* Top Row: Author/Avatar & Google G Badge */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-300 font-bold text-sm shrink-0 overflow-hidden shadow-inner">
                            {item.avatar ? (
                              <img
                                src={item.avatar}
                                alt={item.clientName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span>{item.clientName.charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-sm font-bold text-white truncate">{item.clientName}</p>
                              <BadgeCheck
                                className="w-3.5 h-3.5 text-blue-400 shrink-0"
                                aria-label="Verified client"
                              />
                            </div>
                            <p className="text-[11px] text-slate-400 truncate">
                              {item.clientRole} • {item.clientCompany}
                            </p>
                          </div>
                        </div>

                        {/* Google G Logo Badge */}
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-slate-700 shadow-sm flex items-center justify-center shrink-0 font-black text-sm tracking-tighter" title="Verified Google Review">
                          <span className="text-[#4285F4]">G</span>
                        </div>
                      </div>

                      {/* 5 Stars + Country Tag */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {Array.from({length: item.rating}).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-4 h-4 text-amber-400 fill-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                          <span>{countryCode}</span>
                        </span>
                      </div>

                      {/* Quote */}
                      <p className="text-[13.5px] text-slate-300 leading-relaxed line-clamp-3">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Footer Project Type */}
                    <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                      <span className="text-blue-400 font-semibold truncate">{item.projectType}</span>
                      <span className="text-slate-500">{item.country}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2: Sliding Right */}
          <div className="flex overflow-hidden">
            <div className="flex gap-6 shrink-0 pr-6 animate-marquee-right">
              {[...filtered.slice().reverse(), ...filtered.slice().reverse()].map((item, idx) => {
                const countryCode = getCountryCode(item.country, item.flag);
                const cardKey = `${item.id}-r2-${idx}`;
                const isSelected = isClickPaused && activeCardKey === cardKey;
                return (
                  <div
                    key={cardKey}
                    onClick={() => {
                      if (isClickPaused && activeCardKey === cardKey) {
                        setIsClickPaused(false);
                        setActiveCardKey(null);
                      } else {
                        setIsClickPaused(true);
                        setActiveCardKey(cardKey);
                      }
                    }}
                    className={`w-[360px] sm:w-[400px] flex flex-col justify-between p-6 rounded-2xl bg-[#0D1321]/95 text-white border shadow-xl shadow-black/40 shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-blue-500/70 ring-1 ring-blue-500/40'
                        : 'border-slate-800/80 hover:border-blue-500/40'
                    }`}
                  >
                    <div>
                      {/* Top Row: Author/Avatar & Google G Badge */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-300 font-bold text-sm shrink-0 overflow-hidden shadow-inner">
                            {item.avatar ? (
                              <img
                                src={item.avatar}
                                alt={item.clientName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span>{item.clientName.charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-sm font-bold text-white truncate">{item.clientName}</p>
                              <BadgeCheck
                                className="w-3.5 h-3.5 text-blue-400 shrink-0"
                                aria-label="Verified client"
                              />
                            </div>
                            <p className="text-[11px] text-slate-400 truncate">
                              {item.clientRole} • {item.clientCompany}
                            </p>
                          </div>
                        </div>

                        {/* Google G Logo Badge */}
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-slate-700 shadow-sm flex items-center justify-center shrink-0 font-black text-sm tracking-tighter" title="Verified Google Review">
                          <span className="text-[#4285F4]">G</span>
                        </div>
                      </div>

                      {/* 5 Stars + Country Tag */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {Array.from({length: item.rating}).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-4 h-4 text-amber-400 fill-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                          <span>{countryCode}</span>
                        </span>
                      </div>

                      {/* Quote */}
                      <p className="text-[13.5px] text-slate-300 leading-relaxed line-clamp-3">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Footer Project Type */}
                    <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                      <span className="text-blue-400 font-semibold truncate">{item.projectType}</span>
                      <span className="text-slate-500">{item.country}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Add Your Review Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{opacity: 0, scale: 0.96, y: 10}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 10}}
              className="relative w-full max-w-lg rounded-2xl bg-[#0D1321] border border-slate-800 p-6 sm:p-7 shadow-2xl text-white my-6"
            >
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setFeedback(null);
                }}
                aria-label="Close review modal"
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Profile Photo / Logo Upload Row */}
                <div className="flex items-center gap-4 pb-1">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 border-2 border-blue-500/40 flex items-center justify-center overflow-hidden shrink-0">
                    {avatarPreview ? (
                      <img
                        src={avatarPreview}
                        alt="Uploaded profile preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-7 h-7 text-blue-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-200 mb-2">
                      Client Profile Photo / Logo (تصویر یا لوگو اپلوڈ کریں)
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Choose Image File</span>
                      </button>
                      {avatarPreview && (
                        <button
                          type="button"
                          onClick={() => setAvatarPreview('')}
                          className="text-xs text-slate-400 hover:text-white cursor-pointer px-2 py-1"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Your Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Dr. Arisya Tan or Ali Raza"
                    className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/75 focus:outline-none transition-colors"
                  />
                </div>

                {/* Your Role / Title + Company / Organisation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Your Role / Title
                    </label>
                    <input
                      type="text"
                      value={clientRole}
                      onChange={(e) => setClientRole(e.target.value)}
                      placeholder="Founder & CEO"
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Company / Organisation
                    </label>
                    <input
                      type="text"
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      placeholder="e.g. TheDentist@KL or LahoreTech"
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Country + City / Region */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Country
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                    >
                      <option value="Pakistan">PK Pakistan</option>
                      <option value="Malaysia">MY Malaysia</option>
                      <option value="UAE">AE UAE</option>
                      <option value="United Kingdom">UK United Kingdom</option>
                      <option value="United States">US United States</option>
                      <option value="Germany">DE Germany</option>
                      <option value="International">International</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      City / Region
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Lahore"
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Rating (Stars) + Project Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Rating (Stars)
                    </label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                    >
                      <option value={5}>★★★★★ (5 Stars)</option>
                      <option value={4}>★★★★☆ (4 Stars)</option>
                      <option value={3}>★★★☆☆ (3 Stars)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Project Type
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                    >
                      <option value="Full-Stack Web App">Full-Stack Web App</option>
                      <option value="Corporate Web App & Branding">Corporate Web App &amp; Branding</option>
                      <option value="E-Commerce Store">E-Commerce Store</option>
                      <option value="Clinic & Healthcare Web App">Clinic &amp; Healthcare Web App</option>
                      <option value="Modern SaaS Web Application">Modern SaaS Web Application</option>
                      <option value="Luxury Brand & Catalog Experience">Luxury Brand &amp; Catalog Experience</option>
                      <option value="AI Application Development">AI Application Development</option>
                      <option value="UI/UX Design & Landing Page">UI/UX Design &amp; Landing Page</option>
                    </select>
                  </div>
                </div>

                {/* Your Review / Comment */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your Review / Comment (رائے لکھیں)
                  </label>
                  <textarea
                    rows={3}
                    required
                    minLength={3}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Write your feedback or comment about Rizwan's work..."
                    className="w-full rounded-xl bg-[#070B12] border border-slate-800 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {feedback && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                      feedback.type === 'success'
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-200'
                        : 'bg-rose-500/15 border border-rose-500/30 text-rose-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{feedback.text}</span>
                  </div>
                )}

                {/* Modal Actions */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setFeedback(null);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Saving...' : 'Submit & Save Review'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
