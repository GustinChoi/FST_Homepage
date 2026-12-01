import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { english, type TranslationKey } from '@/lib/translations';

export type Language = 'ko' | 'en';

export function languageFromSearch(search: string): Language {
  return new URLSearchParams(search).get('lang') === 'en' ? 'en' : 'ko';
}

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>(() => languageFromSearch(window.location.search));

  useEffect(() => {
    const syncLanguage = () => updateLanguage(languageFromSearch(window.location.search));
    window.addEventListener('popstate', syncLanguage);
    return () => window.removeEventListener('popstate', syncLanguage);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
    updateLanguage(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const descriptions = {
      ko: 'FairSysTech는 네트워크 구축, 보안, IT솔루션을 제공하는 기술 전문 기업입니다. 500개 이상의 고객사와 함께 디지털 신뢰성을 구현합니다.',
      en: 'FairSysTech is a technology specialist providing network infrastructure, security, and IT solutions. We build digital trust with over 500 clients.',
    };
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[language]);
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', language === 'en' ? 'networking, security, IT solutions, enterprise IT' : '네트워크, 보안, IT솔루션, 기업 IT');
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', language === 'en' ? 'A technology specialist building digital trust for businesses' : '기업의 디지털 신뢰성을 구현하는 기술 전문 기업');
  }, [language]);

  const t = (key: TranslationKey) => language === 'en' ? english[key] : key;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
