import { ArrowDown } from 'lucide-react';
import { ZtfLogo } from './ZtfLogo';

interface HeroSectionProps {
  onShareClick: () => void;
}

export function HeroSection({ onShareClick }: HeroSectionProps) {
  return (
    <header className="relative bg-[#0F0F0E] text-white border-b border-[#D4AF37]/25">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-11 sm:py-16 lg:py-[4.5rem] flex flex-col items-center text-center">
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
          Your Voice Matters.
        </h1>

        <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#D4CFC5]">
          Your questions, ideas and suggestions help us make the ZTF Awards experience even better.
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={onShareClick}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#0F0F0E] font-semibold text-sm sm:text-base tracking-wide hover:bg-[#E2C04F] active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DC8A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0E] whitespace-nowrap shrink-0"
          >
            <span>Share Your Feedback</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
