/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MessageCircle} from 'lucide-react';
import {MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {AmbientEffects} from './components/AmbientEffects';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {PortfolioPreloader} from './components/PortfolioPreloader';
import {PresentationModal} from './components/PresentationModal';
import {QuoteModal} from './components/QuoteModal';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {PORTFOLIO_DATA} from './data/portfolioData';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {ContentWritingPage} from './pages/ContentWritingPage';
import {CVPage} from './pages/CVPage';
import {HomePage} from './pages/HomePage';
import {ProcessPage} from './pages/ProcessPage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ServicesPage} from './pages/ServicesPage';
import {SkillsPage} from './pages/SkillsPage';

function ScrollToTopOnRoute() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname]);
  return null;
}

function AppShell() {
  const {t} = useLanguage();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [presentationOpen, setPresentationOpen] = useState(false);

  const openQuoteModal = (service?: string) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B11] text-[#F1F5F9] relative selection:bg-blue-600 selection:text-white flex flex-col overflow-x-hidden">
        <PortfolioPreloader />
        <ScrollToTopOnRoute />
        <AmbientEffects />
        <Navbar onOpenQuoteModal={() => openQuoteModal()} />

        <main className="flex-grow relative z-10 flex flex-col">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuoteModal={() => openQuoteModal()} />} />
            <Route path="/about" element={<AboutPage onOpenQuoteModal={() => openQuoteModal()} />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route
              path="/services"
              element={
                <ServicesPage
                  onOpenQuoteModal={openQuoteModal}
                  onOpenPresentationModal={() => setPresentationOpen(true)}
                />
              }
            />
            <Route
              path="/content-writing"
              element={<ContentWritingPage onOpenQuoteModal={openQuoteModal} />}
            />
            <Route path="/projects" element={<ProjectsPage onOpenQuoteModal={openQuoteModal} />} />
            <Route path="/process" element={<ProcessPage onOpenQuoteModal={() => openQuoteModal()} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cv" element={<CVPage onOpenQuoteModal={() => openQuoteModal()} />} />
            <Route path="/resume" element={<CVPage onOpenQuoteModal={() => openQuoteModal()} />} />
            <Route path="*" element={<HomePage onOpenQuoteModal={() => openQuoteModal()} />} />
          </Routes>
        </main>

        <Footer />

        {/* Floating WhatsApp Trigger */}
        <a
          href={PORTFOLIO_DATA.contact.socials.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Direct WhatsApp Chat"
          className="fixed bottom-6 right-6 z-40 p-3.5 sm:p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center group no-print"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 relative z-10" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs sm:text-sm pl-0 group-hover:pl-2">
            {t.common.whatsappMe}
          </span>
        </a>

        <QuoteModal
          isOpen={quoteOpen}
          onClose={() => setQuoteOpen(false)}
          initialService={quoteService}
        />

        <PresentationModal
          isOpen={presentationOpen}
          onClose={() => setPresentationOpen(false)}
          onHirePresentation={() => openQuoteModal('Presentation Design')}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}
