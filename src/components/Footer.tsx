import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../utils/feedback';
import { TRANSLATIONS, type Language } from '../utils/i18n';
import { ZtfLogo } from './ZtfLogo';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ lang, onLanguageChange }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;
  const nextLang: Language = lang === 'fr' ? 'en' : 'fr';

  return (
    <footer className="bg-[#0F0F0E] text-white border-t border-[#D4AF37]/25 py-10 sm:py-12 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-3.5">
            <ZtfLogo size="footer" />
            <p className="text-sm text-[#C8C3B8] italic leading-relaxed">
              {t.quote}
            </p>
          </div>

          {/* Useful Quick Links */}
          <nav
            aria-label={t.navigationTitle}
            className="md:col-span-3 space-y-3"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C158]">
              {t.navigationTitle}
            </h2>
            <ul className="space-y-2 text-sm text-[#D4CFC5]">
              <li>
                <a
                  href="#feedback-form"
                  className="inline-flex items-center min-h-[32px] hover:text-white hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  {t.feedbackFormLink}
                </a>
              </li>
              <li>
                <a
                  href="#top"
                  className="inline-flex items-center min-h-[32px] hover:text-white hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  {t.backToTopLink}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onLanguageChange(nextLang)}
                  className="inline-flex items-center min-h-[32px] text-left hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  {t.switchLanguageLabel}
                </button>
              </li>
            </ul>
          </nav>

          {/* Direct Committee Channel */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C158]">
              {t.committeeTitle}
            </h2>
            <div>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl border border-[#D4AF37]/40 bg-white/5 text-sm font-medium text-white hover:bg-white/10 hover:border-[#D4AF37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{t.whatsappAction}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8C3B8] shrink-0" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#C8C3B8] tabular-nums">+237 670 973 535</p>
            <p className="text-xs text-[#9E998F]">{t.channelNote}</p>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9E998F]">
          <p>{t.copyright}</p>
          <p>{t.eventChannel}</p>
        </div>
      </div>
    </footer>
  );
}
