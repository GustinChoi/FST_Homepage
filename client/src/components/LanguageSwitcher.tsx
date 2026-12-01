import { useLanguage, type Language } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label={language === 'en' ? 'Language' : '언어 선택'} className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">
      {(['ko', 'en'] as const).map((code: Language, index) => (
        <span key={code} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true" className="text-[#E0E0E0]">|</span>}
          <button type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}
            className={`py-2 font-medium transition-colors hover:text-[#17B8A0] focus-visible:outline-2 focus-visible:outline-[#17B8A0] focus-visible:outline-offset-2 ${language === code ? 'text-[#17B8A0]' : 'text-[#666666]'}`}>
            {code === 'ko' ? '한국어' : 'EN'}
          </button>
        </span>
      ))}
    </div>
  );
}
