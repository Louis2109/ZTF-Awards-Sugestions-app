import { useState } from 'react';
import { Award } from 'lucide-react';

interface ZtfLogoProps {
  size?: 'hero' | 'footer';
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/logo_ZTF_Award_52de66d6.jpeg';

export function ZtfLogo({ size = 'hero' }: ZtfLogoProps) {
  const [imageError, setImageError] = useState(false);
  const isHero = size === 'hero';

  if (!isHero) {
    return (
      <div className="inline-flex items-center gap-3.5 text-left">
        <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 shadow-sm">
          {imageError ? (
            <Award className="w-6 h-6 text-[#8C6A10]" aria-hidden="true" />
          ) : (
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="ZTF Awards — Prix d'Excellence Zacharias Tanee Fomum"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-contain"
            />
          )}
        </div>
        <div>
          <p className="font-display font-semibold tracking-[0.18em] text-[#F5E29F] text-sm uppercase">
            ZTF AWARDS
          </p>
          <p className="mt-0.5 text-xs text-[#C8C3B8]">
            Prix d&apos;Excellence Zacharias Tanee Fomum
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center text-center">
      <div className="bg-white rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 border border-[#D4AF37]/45 shadow-[0_12px_32px_rgba(0,0,0,0.45)] mb-5">
        {imageError ? (
          <div className="w-24 h-20 flex flex-col items-center justify-center gap-1 text-[#8C6A10]">
            <Award className="w-8 h-8" aria-hidden="true" />
            <span className="font-display text-xs font-bold tracking-widest">ZTF</span>
          </div>
        ) : (
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="ZTF Awards — Prix d'Excellence Zacharias Tanee Fomum"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-24 sm:h-28 w-auto max-w-[200px] object-contain mx-auto block"
          />
        )}
      </div>

      <p className="font-display font-semibold tracking-[0.22em] text-[#F5E29F] uppercase text-sm sm:text-base">
        ZTF AWARDS
      </p>
      <p className="mt-1 text-[#C8C3B8] tracking-wide text-xs sm:text-sm">
        Prix d&apos;Excellence Zacharias Tanee Fomum
      </p>
    </div>
  );
}
