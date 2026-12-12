import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useEffect, useState, type FormEvent} from 'react';
import {useSearchParams} from 'react-router-dom';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_DATA} from '../data/portfolioData';

const PROJECT_TYPES = [
  'Website Design',
  'Business Website',
  'E-Commerce Website',
  'Landing Page',
  'AI Web Application',
  'UI/UX Design',
  'Website Redesign',
  'Content Writing',
  'Presentation Design',
  'Other / Custom Project',
];

export function ContactPage() {
  const {t} = useLanguage();
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Website Design');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    email: string;
    phone: string;
    projectType: string;
    message: string;
    emailDelivered: boolean;
    serverMessage: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const skill = searchParams.get('skill');
    if (skill) {
      setMessage(
        `Hi Rizwan, I would like to discuss a project regarding your expertise in ${skill}. Let's connect!`,
      );
    }
  }, [searchParams]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_DATA.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const buildWhatsAppLink = (payload: {
    name: string;
    email: string;
    phone: string;
    projectType: string;
    message: string;
  }) => {
    const text = `Hi Rizwan, my name is ${payload.name || 'Client'}.\n\nProject Type: ${
      payload.projectType
    }\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\nMessage:\n${
      payload.message || 'I would like to discuss a web project with you.'
    }`;
    return `https://api.whatsapp.com/send/?phone=${
      PORTFOLIO_DATA.contact.whatsappNumber
    }&text=${encodeURIComponent(text)}`;
  };

  const buildMailtoLink = (payload: {
    name: string;
    email: string;
    phone: string;
    projectType: string;
    message: string;
  }) => {
    const subject = encodeURIComponent(`Project Inquiry from ${payload.name || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nProject Type: ${payload.projectType}\n\nMessage:\n${payload.message}`,
    );
    return `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setIsSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          email,
          phone,
          topic: projectType,
          message,
          website,
        }),
      });

      const rawText = await response.text();
      let data: {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as typeof data;
        } catch {
          data = {};
        }
      }

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            'Could not reach the messaging service right now. Please send directly via WhatsApp or Email below.',
        );
        setIsSending(false);
        return;
      }

      setSubmittedSnapshot({
        name,
        email,
        phone,
        projectType,
        message,
        emailDelivered: Boolean(data.delivered),
        serverMessage:
          data.message ||
          'Thank you for reaching out. I will review your message and reply via email or WhatsApp within 24 hours.',
      });
      setIsSending(false);
      setIsSubmitted(true);
    } catch {
      setErrorMsg('Network error contacting the server. Please use WhatsApp or Email below.');
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedSnapshot(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrorMsg(null);
  };

  return (
    <div className="pt-20">
      <section id="contact" className="py-20 sm:py-24 relative overflow-hidden bg-[#080B11]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Centered Intro */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
            className="flex flex-col items-center text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.contact.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {t.contact.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                {t.contact.titleHighlight}
              </span>
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
              Have a project in mind or want to upgrade your current website? Send me a message and let us discuss.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Direct WhatsApp + Email Card + Social Networks Card */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Direct WhatsApp Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-[#0C1422] to-[#0B0F19] border border-emerald-500/40 backdrop-blur-xl shadow-xl">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-emerald-300 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                    Fastest Response (&lt; 15 mins)
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white mb-1.5">Direct WhatsApp</h2>
                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-5">
                  Instant chat for quick discussions and project inquiries.
                </p>

                <a
                  href={PORTFOLIO_DATA.contact.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
                >
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Email Address Card */}
              <div className="p-5 sm:p-6 rounded-3xl bg-[#0B0F19]/90 border border-slate-800/90 backdrop-blur-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      EMAIL ADDRESS
                    </p>
                    <p className="text-sm font-bold text-white truncate mt-0.5">
                      {PORTFOLIO_DATA.contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                    aria-label="Open Email App"
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-blue-400 flex items-center justify-center transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email Address"
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Connect on Social Networks Card */}
              <div className="p-6 rounded-3xl bg-[#0B0F19]/90 border border-slate-800/90 backdrop-blur-xl space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  CONNECT ON SOCIAL NETWORKS
                </p>

                <div className="grid grid-cols-4 gap-2.5">
                  <a
                    href={PORTFOLIO_DATA.contact.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <span className="text-[11px] font-medium">LinkedIn</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-pink-500/40 text-slate-300 hover:text-white transition-all"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    <span className="text-[11px] font-medium">Instagram</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-500/50 text-slate-300 hover:text-white transition-all"
                  >
                    <Github className="w-4 h-4 text-slate-200" />
                    <span className="text-[11px] font-medium">GitHub</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 py-3.5 px-2 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 text-slate-300 hover:text-white transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-[11px] font-medium">WhatsApp</span>
                  </a>
                </div>

                <p className="text-[11px] text-slate-500 text-center pt-1">
                  Links easily customizable in{' '}
                  <span className="text-blue-400 font-mono">portfolioData.ts</span>
                </p>
              </div>
            </div>

            {/* Right Column: Get In Form Card (and Message Received! State) */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-9 rounded-3xl bg-[#0B0F19]/90 border border-slate-800/90 backdrop-blur-xl shadow-2xl min-h-[470px] flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">Get In</h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5 mb-7">
                    Have a project in mind or want to upgrade your current website? Send me a message and let us discuss.
                  </p>
                </div>

                {isSubmitted && submittedSnapshot ? (
                  <motion.div
                    initial={{opacity: 0, scale: 0.96}}
                    animate={{opacity: 1, scale: 1}}
                    className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2 max-w-md">
                      <h3 className="text-2xl font-black text-white">Message Received!</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {submittedSnapshot.emailDelivered
                          ? 'Thank you for reaching out. I will review your message and reply via email or WhatsApp within 24 hours.'
                          : 'Your inquiry has been saved on the server. Use WhatsApp or Email Address below to send directly for immediate response.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full max-w-md">
                      <a
                        href={buildWhatsAppLink(submittedSnapshot)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                      <a
                        href={buildMailtoLink(submittedSnapshot)}
                        className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Email Address</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4 pt-2"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="c-name"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          YOUR FULL NAME
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Rizwan Ahmad"
                          className="w-full rounded-xl bg-[#070A11] border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-email"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          EMAIL ADDRESS
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ra2826572@gmail.com"
                          className="w-full rounded-xl bg-[#070A11] border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="c-phone"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          PHONE / WHATSAPP (OPTIONAL)
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+92 300 000 0000"
                          className="w-full rounded-xl bg-[#070A11] border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-type"
                          className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                        >
                          PROJECT TYPE
                        </label>
                        <select
                          id="c-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full rounded-xl bg-[#070A11] border border-slate-800 px-4 py-3 text-sm text-white focus:border-blue-500 focus:outline-none"
                        >
                          {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="c-message"
                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                      >
                        PROJECT DETAILS &amp; GOALS
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, timeline, and goals..."
                        className="w-full rounded-xl bg-[#070A11] border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none resize-y"
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200 space-y-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>{errorMsg}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={buildWhatsAppLink({name, email, phone, projectType, message})}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <a
                            href={buildMailtoLink({name, email, phone, projectType, message})}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Send via Email</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 disabled:opacity-60 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSending ? 'Sending Message...' : 'Send Message'}</span>
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                      <Lock className="w-3 h-3 text-amber-400" />
                      <span>
                        Your contact details are kept strictly private and used solely for project discussions.
                      </span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
