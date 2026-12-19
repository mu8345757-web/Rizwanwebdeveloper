import {
  ArrowLeft,
  Briefcase,
  Code2,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Heart,
  Link2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  Rocket,
  Settings,
  ShieldCheck,
  User,
  Wrench,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {PORTFOLIO_DATA} from '../data/portfolioData';

const CV_PORTRAIT = '/assets/aistudio/149388e5-8210-400a-b0b0-1ed866fc2d9c_76e76afb.png';

const CV_SKILLS = [
  {name: 'HTML5 & Semantic UI', level: 95},
  {name: 'CSS3 & Tailwind CSS', level: 94},
  {name: 'JavaScript & React.js', level: 90},
  {name: 'Responsive Design', level: 98},
  {name: 'WordPress & Elementor', level: 94},
  {name: 'AI Web Apps & UI/UX', level: 94},
  {name: 'Python', level: 88},
  {name: 'App Development', level: 89},
];

const CV_LANGUAGES = [
  {name: 'Urdu', dots: 5, label: 'Native'},
  {name: 'English', dots: 4, label: 'Fluent'},
  {name: 'Punjabi', dots: 5, label: 'Native'},
];

const VALUE_PILLARS = [
  {icon: Code2, line1: 'Clean', line2: 'Code'},
  {icon: Settings, line1: 'Creative', line2: 'Design'},
  {icon: Rocket, line1: 'Fast', line2: 'Performance'},
  {icon: ShieldCheck, line1: 'User', line2: 'Focused'},
];

const CV_FEATURED_PROJECTS = [
  {
    name: 'Fit Base Fitness Center',
    description:
      'High-performance gym & fitness training platform with program tiers and instant WhatsApp booking.',
    image: '/assets/aistudio/image_dca955a5.png',
    link: 'https://fit-base-fitness.vercel.app/',
  },
  {
    name: 'Karar Matab Store',
    description:
      'Modern herbal & wellness e-commerce platform featuring product catalogs and direct WhatsApp ordering.',
    image: '/assets/aistudio/image_316fed5b.png',
    link: 'https://kararmatab.vercel.app/',
  },
  {
    name: 'Offnex AI Assistant',
    description:
      'Hybrid online and offline intelligent AI workspace engineered with React, TypeScript, and clean dark UI.',
    image: '/src/assets/images/project_offnex_ai_1795770590939.jpg',
    link: 'https://offnex-ai.vercel.app/',
  },
];

function BrandCrest() {
  return (
    <div className="flex flex-col items-center shrink-0 select-none">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_16px_rgba(59,130,246,0.45)]">
          <defs>
            <linearGradient id="cvCrestBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="cvCrestSilver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <path
            d="M50 8 A42 42 0 0 1 88 33"
            fill="none"
            stroke="url(#cvCrestBlue)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M84 69 A42 42 0 0 1 20 82"
            fill="none"
            stroke="url(#cvCrestBlue)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M14 58 A39 39 0 0 1 36 14"
            fill="none"
            stroke="url(#cvCrestSilver)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="50" cy="50" r="31" fill="#080C16" stroke="rgba(59,130,246,0.35)" strokeWidth="1" />
          <text
            x="50"
            y="57"
            textAnchor="middle"
            fill="url(#cvCrestBlue)"
            fontSize="22"
            fontWeight="900"
            letterSpacing="1.5"
            fontFamily="Outfit, sans-serif"
          >
            RAWD
          </text>
        </svg>
      </div>
      <span className="mt-0.5 text-xs sm:text-sm font-black tracking-[0.26em] text-blue-400 uppercase">
        RAWD
      </span>
      <div className="flex items-center gap-1.5 mt-0.5">
        <span className="w-3 h-px bg-slate-600" />
        <span className="text-[8px] font-semibold tracking-[0.22em] text-slate-300 uppercase whitespace-nowrap">
          Web Developer
        </span>
        <span className="w-3 h-px bg-slate-600" />
      </div>
    </div>
  );
}

function SidebarSectionHeader({
  icon: Icon,
  title,
}: {
  icon: typeof User;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5 pb-2.5 mb-3.5 border-b border-slate-800/90">
      <span className="w-6 h-6 rounded-full bg-blue-500/15 border border-blue-500/45 text-blue-400 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5" />
      </span>
      <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white">
        {title}
      </h3>
    </div>
  );
}

function MainSectionHeader({
  icon: Icon,
  title,
}: {
  icon: typeof User;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 pb-3 mb-4 border-b border-slate-800/90">
      <span className="w-7 h-7 rounded-full bg-blue-500/15 border border-blue-500/45 text-blue-400 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" />
      </span>
      <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-white">
        {title}
      </h3>
    </div>
  );
}

export function CVPage({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {cv} = PORTFOLIO_DATA;
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedProjects, setFailedProjects] = useState<Record<string, boolean>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 pt-24 pb-20 relative overflow-hidden">
      {/* Portfolio Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="no-print absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-blue-600/12 blur-[160px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="no-print absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-indigo-600/12 blur-[160px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Action Toolbar */}
        <div className="no-print mb-7 p-4 sm:p-5 rounded-2xl bg-[#0B0F19]/90 border border-slate-800 backdrop-blur-xl shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-colors flex items-center gap-2 text-xs font-semibold whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="hidden sm:block h-5 w-px bg-slate-800" />
            <span className="hidden sm:inline text-xs text-slate-400">
              Official Resume · Rizwan Ahmad
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition-all cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Hire Me
            </button>
          </div>
        </div>

        {/* Portfolio-Themed CV Sheet */}
        <div className="cv-print-area w-full max-w-[980px] mx-auto rounded-[28px] overflow-hidden bg-[#090D16] text-slate-100 border border-blue-500/25 shadow-[0_24px_80px_rgba(0,0,0,0.85)] relative">
          {/* Ambient Edge Glows */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 w-72 h-72 bg-blue-600/18 blur-[95px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-600/15 blur-[95px] pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 relative z-10">
            {/* LEFT COLUMN (Portrait + Personal Info + Contact + Skills + Languages) */}
            <aside className="md:col-span-4 bg-[#070A12] border-b md:border-b-0 md:border-r border-slate-800/80 flex flex-col">
              {/* Top Chamfered Portrait Block */}
              <div className="relative pt-5 px-5 pb-3">
                {/* Diagonal Blue/Indigo Light Streaks Behind Frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                >
                  <div className="absolute -top-6 -left-10 w-48 h-12 bg-gradient-to-r from-blue-600/45 to-transparent -rotate-45 blur-[1px]" />
                  <div className="absolute top-8 -left-12 w-56 h-5 bg-gradient-to-r from-cyan-400/40 to-transparent -rotate-45" />
                </div>

                {/* Angular Electric Blue Border + Clipped Portrait */}
                <div
                  className="relative mx-auto w-full max-w-[270px] aspect-[4/4.1] p-[2px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-700 shadow-[0_0_32px_rgba(59,130,246,0.3)]"
                  style={{
                    clipPath: 'polygon(0 0, 74% 0, 100% 24%, 100% 76%, 78% 100%, 0 100%)',
                  }}
                >
                  <div
                    className="w-full h-full bg-[#080E1E] overflow-hidden relative"
                    style={{
                      clipPath: 'polygon(0 0, 74% 0, 100% 24%, 100% 76%, 78% 100%, 0 100%)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(59,130,246,0.35),transparent_65%)] pointer-events-none z-10"
                    />
                    {!portraitFailed ? (
                      <img
                        src={CV_PORTRAIT}
                        alt={cv.fullName}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="w-full h-full object-cover object-[50%_12%]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#090F1E] text-blue-400">
                        <User className="w-14 h-14 opacity-70" />
                        <span className="mt-2 text-xs font-bold tracking-wider uppercase">
                          {cv.fullName}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Left Sidebar Card Container */}
              <div className="m-4 mt-2 p-5 rounded-2xl bg-[#0D1220] border border-slate-800/90 space-y-6 flex-1">
                {/* PERSONAL INFO */}
                <section>
                  <SidebarSectionHeader icon={User} title="Personal Info" />
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex items-start gap-2.5">
                      <User className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <dt className="text-[11px] font-bold text-white leading-tight">Name</dt>
                        <dd className="text-slate-300">{cv.fullName}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Briefcase className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <dt className="text-[11px] font-bold text-white leading-tight">
                          Specialty
                        </dt>
                        <dd className="text-slate-300">Web Design &amp; AI Apps</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <dt className="text-[11px] font-bold text-white leading-tight">
                          Nationality
                        </dt>
                        <dd className="text-slate-300">Pakistani</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <dt className="text-[11px] font-bold text-white leading-tight">Location</dt>
                        <dd className="text-slate-300">
                          Faisalabad, Pakistan (Available Online)
                        </dd>
                      </div>
                    </div>
                  </dl>
                </section>

                {/* CONTACT */}
                <section>
                  <SidebarSectionHeader icon={Phone} title="Contact" />
                  <ul className="space-y-2.5 text-xs">
                    <li>
                      <a
                        href={`tel:${cv.phone}`}
                        className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span className="font-mono tabular-nums">{cv.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${cv.altPhone}`}
                        className="flex items-center gap-2.5 text-slate-400 hover:text-blue-400 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-blue-400/80 shrink-0" />
                        <span className="font-mono tabular-nums">{cv.altPhone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${cv.email}`}
                        className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors break-all"
                      >
                        <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{cv.email}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={cv.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors break-all"
                      >
                        <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>my-potfolio-seven-rho.vercel.app</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTFOLIO_DATA.contact.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors truncate"
                      >
                        <Github className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>github.com/rizwanahmad</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTFOLIO_DATA.contact.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-slate-300 hover:text-blue-400 transition-colors truncate"
                      >
                        <Linkedin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>linkedin.com/in/rizwan-ahmad</span>
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Pakistan</span>
                    </li>
                  </ul>
                </section>

                {/* SKILLS */}
                <section>
                  <SidebarSectionHeader icon={Wrench} title="Skills" />
                  <div className="space-y-3">
                    {CV_SKILLS.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-200 mb-1">
                          <span className="truncate">{skill.name}</span>
                          <span className="text-slate-300 font-mono tabular-nums shrink-0">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-[5px] w-full rounded-full bg-slate-800 overflow-hidden">
                          <div
                            style={{width: `${skill.level}%`}}
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 shadow-[0_0_8px_rgba(59,130,246,0.55)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* LANGUAGES */}
                <section>
                  <SidebarSectionHeader icon={Globe} title="Languages" />
                  <ul className="space-y-2.5 text-xs">
                    {CV_LANGUAGES.map((lang) => (
                      <li key={lang.name} className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-200">{lang.name}</span>
                        <div className="flex items-center gap-2.5">
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${lang.name} proficiency ${lang.dots} out of 5`}
                          >
                            {[1, 2, 3, 4, 5].map((dot) => (
                              <span
                                key={dot}
                                className={`w-2.5 h-2.5 rounded-full ${
                                  dot <= lang.dots
                                    ? 'bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.65)]'
                                    : 'bg-slate-800'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] text-slate-400 w-11 text-right">
                            {lang.label}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </aside>

            {/* RIGHT COLUMN (Header + About + Education + Experience + Projects + Signature) */}
            <div className="md:col-span-8 p-5 sm:p-7 space-y-5 bg-[#090D16]">
              {/* Top Hero Title + Brand Crest + 4 Pillars */}
              <header className="pt-1 pb-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="font-script text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 drop-shadow-[0_0_16px_rgba(59,130,246,0.4)] leading-none">
                      Rizwan Ahmad
                    </h1>
                    <p className="mt-2 text-2xl sm:text-3xl font-black tracking-wide uppercase leading-none">
                      <span className="text-white">WEB </span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                        DEVELOPER
                      </span>
                    </p>
                    <p className="mt-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300">
                      Building Modern Web Experiences
                    </p>
                  </div>

                  <BrandCrest />
                </div>

                {/* 4 Value Pillars Row */}
                <div className="mt-5 pt-4 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {VALUE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div key={pillar.line1} className="flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-blue-400 shrink-0" />
                        <div className="leading-tight">
                          <p className="text-[11px] font-semibold text-slate-200">{pillar.line1}</p>
                          <p className="text-[11px] font-semibold text-slate-300">{pillar.line2}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </header>

              {/* ABOUT ME */}
              <section className="p-5 rounded-2xl bg-[#0D1220] border border-slate-800/90">
                <MainSectionHeader icon={User} title="About Me" />
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  {cv.summary}
                </p>
              </section>

              {/* EDUCATION */}
              <section className="p-5 rounded-2xl bg-[#0D1220] border border-slate-800/90">
                <MainSectionHeader icon={GraduationCap} title="Education" />
                <div className="relative space-y-5">
                  {cv.education.map((edu, index) => (
                    <div
                      key={edu.degree}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 relative"
                    >
                      <div className="sm:col-span-4 flex items-start gap-3 relative">
                        <div className="relative flex flex-col items-center pt-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.75)] shrink-0 z-10" />
                          {index < cv.education.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="hidden sm:block w-px h-16 bg-blue-500/40 mt-1"
                            />
                          )}
                        </div>
                        <span className="text-xs font-bold text-slate-200 font-mono tabular-nums">
                          {edu.year}
                        </span>
                      </div>

                      <div className="sm:col-span-8">
                        <h4 className="text-xs sm:text-sm font-bold text-white">{edu.degree}</h4>
                        <p className="text-[11px] font-medium text-slate-300 mt-0.5">
                          {edu.institution}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">Status: {edu.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* EXPERIENCE */}
              <section className="p-5 rounded-2xl bg-[#0D1220] border border-slate-800/90">
                <MainSectionHeader icon={Briefcase} title="Experience" />
                <div className="space-y-5">
                  {cv.experience.map((exp, index) => (
                    <div key={exp.company} className="flex items-start gap-3.5 relative">
                      <div className="relative flex flex-col items-center pt-1">
                        <span className="w-6 h-6 rounded-md bg-blue-500/15 border border-blue-500/40 text-blue-400 flex items-center justify-center shrink-0 z-10">
                          <Briefcase className="w-3.5 h-3.5" />
                        </span>
                        {index < cv.experience.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="w-px h-full min-h-[70px] bg-blue-500/35 mt-1.5"
                          />
                        )}
                      </div>

                      <div className="flex-1 pb-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-white">{exp.role}</h4>
                          <span className="text-[11px] font-mono text-blue-400 tabular-nums">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-[11px] font-semibold text-indigo-300/80 mt-0.5">
                          {exp.company} · {exp.location}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {exp.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-300 leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* PROJECTS */}
              <section className="p-5 rounded-2xl bg-[#0D1220] border border-slate-800/90">
                <MainSectionHeader icon={FolderGit2} title="Projects" />
                <div className="space-y-3">
                  {CV_FEATURED_PROJECTS.map((project) => {
                    const hasFailed = failedProjects[project.name];
                    return (
                      <div
                        key={project.name}
                        className="p-3 rounded-xl bg-[#080C15] border border-slate-800/90 hover:border-blue-500/40 transition-colors flex flex-col sm:flex-row items-start sm:items-center gap-3.5"
                      >
                        <div className="w-full sm:w-28 h-20 rounded-lg overflow-hidden bg-[#0D1322] border border-slate-800 shrink-0">
                          {!hasFailed ? (
                            <img
                              src={project.image}
                              alt={project.name}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedProjects((prev) => ({...prev, [project.name]: true}))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-blue-400 text-[10px] font-bold px-2 text-center">
                              {project.name}
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                            {project.name}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-400 hover:text-cyan-300 mt-1.5 transition-colors"
                          >
                            <Link2 className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Signature Footer Row */}
              <footer className="pt-2 px-1 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-script text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 leading-none">
                    Rizwan
                  </p>
                  <p className="mt-1.5 text-[10px] text-slate-400 flex items-center gap-1">
                    <span>Thanks for visiting my CV</span>
                    <Heart className="w-3 h-3 text-blue-400 fill-blue-400 inline" />
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="text-right cursor-pointer group"
                >
                  <span className="block font-script text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 group-hover:from-cyan-300 group-hover:to-blue-400 transition-all leading-tight">
                    Let&apos;s Build
                    <br />
                    Something Great
                  </span>
                </button>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
