/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { FeedbackFormSection } from './components/FeedbackFormSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  detectDefaultLanguage,
  LANG_STORAGE_KEY,
  TRANSLATIONS,
  type Language,
} from './utils/i18n';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  let storedLang: string | null = null;
  try {
    storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    storedLang = null;
  }

  return detectDefaultLanguage({
    search: window.location.search,
    storedLang,
    navigatorLanguages: navigator.languages,
    navigatorLanguage: navigator.language,
  });
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].documentTitle;
  }, [lang]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleScrollToForm = () => {
    const formSection = document.getElementById('feedback-form');
    if (formSection) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#111111]">
      <HeroSection
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onShareClick={handleScrollToForm}
      />
      <main className="flex-1">
        <FeedbackFormSection lang={lang} />
      </main>
      <Footer lang={lang} onLanguageChange={handleLanguageChange} />
    </div>
  );
}
