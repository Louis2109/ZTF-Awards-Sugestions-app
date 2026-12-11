/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FeedbackFormSection } from './components/FeedbackFormSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';

export default function App() {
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
      <HeroSection onShareClick={handleScrollToForm} />
      <main className="flex-1">
        <FeedbackFormSection />
      </main>
      <Footer />
    </div>
  );
}
