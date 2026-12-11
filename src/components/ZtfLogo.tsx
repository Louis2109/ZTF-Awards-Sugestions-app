interface ZtfLogoProps {
  size?: 'hero' | 'footer';
}

export function ZtfLogo({ size = 'hero' }: ZtfLogoProps) {
  const isHero = size === 'hero';

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      <div
        className={`flex items-center justify-center ${
          isHero ? 'w-20 h-20 sm:w-24 sm:h-24 mb-5' : 'w-12 h-12 mb-3'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="ztfGold" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3DC8A" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A67C1E" />
            </linearGradient>
          </defs>

          {/* Outer ceremonial ring */}
          <circle
            cx="60"
            cy="60"
            r="55"
            stroke="url(#ztfGold)"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <circle
            cx="60"
            cy="60"
            r="49"
            stroke="url(#ztfGold)"
            strokeWidth="2.2"
          />

          {/* Left & right laurel arcs */}
          <path
            d="M30 84C21 73 19 57 25 43C28 36 33 30 39 26"
            stroke="url(#ztfGold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M90 84C99 73 101 57 95 43C92 36 87 30 81 26"
            stroke="url(#ztfGold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />

          {/* Crown star apex */}
          <path
            d="M60 15L62.6 21.2L69.2 21.8L64.2 26.1L65.7 32.6L60 29.1L54.3 32.6L55.8 26.1L50.8 21.8L57.4 21.2L60 15Z"
            fill="url(#ztfGold)"
          />

          {/* Monogram */}
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="url(#ztfGold)"
            fontFamily="Cinzel, Georgia, serif"
            fontWeight="700"
            fontSize="27"
            letterSpacing="2"
          >
            ZTF
          </text>

          {/* Base hairline */}
          <line
            x1="39"
            y1="81"
            x2="81"
            y2="81"
            stroke="url(#ztfGold)"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
        </svg>
      </div>

      <p
        className={`font-display font-semibold tracking-[0.22em] text-[#F5E29F] uppercase ${
          isHero ? 'text-sm sm:text-base' : 'text-xs'
        }`}
      >
        ZTF AWARDS
      </p>
      <p
        className={`mt-1 text-[#C8C3B8] tracking-wide ${
          isHero ? 'text-xs sm:text-sm' : 'text-xs'
        }`}
      >
        Prix d&apos;Excellence Zacharias Tanee Fomum
      </p>
    </div>
  );
}
