import {createContext, useContext, useEffect, useMemo, useState, type ReactNode} from 'react';
import {
  getTranslations,
  SUPPORTED_LANGUAGES,
  type LanguageCode,
  type LanguageOption,
  type TranslationSet,
} from '../data/translations';

interface LanguageContextValue {
  language: LanguageCode;
  languageMeta: LanguageOption;
  isRTL: boolean;
  t: TranslationSet;
  setLanguage: (code: LanguageCode) => void;
}

const STORAGE_KEY = 'portfolio_selected_language';
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && SUPPORTED_LANGUAGES.some((item) => item.code === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const languageMeta = useMemo(
    () => SUPPORTED_LANGUAGES.find((item) => item.code === language) || SUPPORTED_LANGUAGES[0],
    [language],
  );

  const isRTL = languageMeta.dir === 'rtl';
  const t = useMemo(() => getTranslations(language), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [language, isRTL]);

  const setLanguage = (code: LanguageCode) => {
    setLanguageState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <LanguageContext.Provider value={{language, languageMeta, isRTL, t, setLanguage}}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
