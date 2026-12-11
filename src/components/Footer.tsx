import { ZtfLogo } from './ZtfLogo';

export function Footer() {
  return (
    <footer className="bg-[#0F0F0E] text-white border-t border-[#D4AF37]/25 py-12 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <ZtfLogo size="footer" />
        <div className="w-10 h-px bg-[#D4AF37]/40 my-5" aria-hidden="true" />
        <p className="text-sm text-[#C8C3B8] italic">
          &ldquo;Thank you for contributing to excellence.&rdquo;
        </p>
      </div>
    </footer>
  );
}
