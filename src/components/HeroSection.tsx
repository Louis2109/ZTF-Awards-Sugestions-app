import { ArrowDown, Globe } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../utils/i18n';
import { ZtfLogo } from './ZtfLogo';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onShareClick: () => void;
}

export function HeroSection({ lang, onLanguageChange, onShareClick }: HeroSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <header id="top" className="relative bg-[#0F0F0E] text-white border-b border-[#D4AF37]/25">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-4 pb-11 sm:pt-6 sm:pb-16 lg:pb-[4.25rem]">
        {/* Minimal Top Bar with Language Switcher */}
        <div className="flex items-center justify-between gap-4 pb-6 sm:pb-8">
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#E5C158] uppercase whitespace-nowrap shrink-0">
            ZTF AWARDS
          </span>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/15 shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#C8C3B8] ml-2 mr-1 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                lang === 'fr'
                  ? 'bg-[#D4AF37] text-[#0F0F0E]'
                  : 'text-[#D4CFC5] hover:text-white hover:bg-white/5'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                lang === 'en'
                  ? 'bg-[#D4AF37] text-[#0F0F0E]'
                  : 'text-[#D4CFC5] hover:text-white hover:bg-white/5'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Centered Ceremonial Hero */}
        <div className="flex flex-col items-center text-center">
          <ZtfLogo size="hero" />

          <div className="w-12 h-px bg-[#D4AF37]/60 my-5 sm:my-6" aria-hidden="true" />

          <h1
            className="font-display font-semibold tracking-tight text-white max-w-2xl"
            style={{
              fontSize: 'clamp(2.125rem, 4.5vw, 3.375rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            {t.hero.heading}
          </h1>

          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#D4CFC5]">
            {t.hero.subtitle}
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={onShareClick}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#0F0F0E] font-semibold text-sm sm:text-base tracking-wide hover:bg-[#E2C04F] active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DC8A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0E] whitespace-nowrap shrink-0"
            >
              <span>{t.hero.cta}</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
