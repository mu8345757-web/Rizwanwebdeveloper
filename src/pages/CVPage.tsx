import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {PORTFOLIO_DATA} from '../data/portfolioData';

export function CVPage({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  const {cv} = PORTFOLIO_DATA;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 pt-24 pb-20 relative">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Action Toolbar */}
        <div className="no-print mb-8 p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors flex items-center gap-2 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="hidden sm:block h-6 w-px bg-slate-800" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Official Professional CV / Resume</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              Hire Me
            </button>
          </div>
        </div>

        {/* CV Sheet */}
        <div className="cv-print-area w-full max-w-[920px] mx-auto rounded-3xl overflow-hidden shadow-2xl bg-[#0B0F19] text-slate-100 border border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="md:col-span-4 p-6 sm:p-8 bg-[#070A10] border-r border-slate-800/80 text-slate-200 space-y-8">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 shadow-xl overflow-hidden">
                    <img
                      src={cv.avatar}
                      alt={cv.fullName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <h2 className="text-xl font-bold text-white md:hidden">{cv.fullName}</h2>
                <p className="text-xs text-blue-400 font-medium md:hidden">{cv.jobTitle}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 pb-2 mb-3 border-b border-blue-500/30">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Contact
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs">
                  <li>
                    <a href={`tel:${cv.phone}`} className="flex items-center gap-2 hover:text-blue-400">
                      <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span className="font-mono">{cv.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${cv.altPhone}`}
                      className="flex items-center gap-2 text-slate-400 hover:text-blue-400"
                    >
                      <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="font-mono">{cv.altPhone} (Alt)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${cv.email}`}
                      className="flex items-center gap-2 hover:text-blue-400 break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{cv.email}</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{cv.location}</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 pb-2 mb-3 border-b border-blue-500/30">
                  <Code2 className="w-4 h-4 text-blue-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Technical Skills
                  </h3>
                </div>
                <div className="space-y-3.5">
                  {cv.skillCategories.map((cat) => (
                    <div key={cat.category}>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400 mb-1.5">
                        {cat.category}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 pb-2 mb-3 border-b border-blue-500/30">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                    Languages
                  </h3>
                </div>
                <ul className="space-y-2 text-xs">
                  {cv.languages.map((lang) => (
                    <li key={lang.name} className="flex justify-between gap-2">
                      <span className="font-semibold text-white">{lang.name}</span>
                      <span className="text-slate-400">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Main Content */}
            <div className="md:col-span-8 p-6 sm:p-10 space-y-8">
              <div className="border-b border-slate-800 pb-6">
                <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {cv.fullName}
                </h1>
                <p className="text-base font-semibold text-blue-400 mt-1">{cv.jobTitle}</p>
                <p className="text-xs text-slate-400 mt-1">{cv.tagline}</p>
                <p className="text-sm text-slate-300 leading-relaxed mt-4">{cv.summary}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Experience
                  </h3>
                </div>
                <div className="space-y-5">
                  {cv.experience.map((exp) => (
                    <div
                      key={exp.company}
                      className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-white">{exp.role}</h4>
                        <span className="text-xs font-mono text-blue-400">{exp.period}</span>
                      </div>
                      <p className="text-xs font-semibold text-indigo-300">
                        {exp.company} · {exp.location}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Education &amp; Growth
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cv.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1"
                    >
                      <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                      <p className="text-xs text-slate-400">{edu.institution}</p>
                      <p className="text-[11px] font-mono text-blue-400 pt-1">
                        {edu.status} · {edu.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-blue-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Featured Live Launches
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cv.featuredProjects.map((fp) => (
                    <a
                      key={fp.name}
                      href={fp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/40 transition-colors block"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{fp.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      </div>
                      <p className="text-[11px] text-indigo-300 mt-0.5">{fp.category}</p>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        {fp.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
