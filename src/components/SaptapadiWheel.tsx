import { useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

export function SaptapadiWheel() {
  const vows = WEDDING_DATA.saptapadiVows;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentVow = vows[activeIndex];

  const radius = 112;
  const center = 148;

  return (
    <section
      id="saptapadi-section"
      className="reveal-section px-page-margin py-section bg-gradient-to-b from-[#4F1323] via-[#5E1629] to-[#46101E] text-champagne-cream border-y-2 border-royal-gold flex flex-col items-center text-center gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-sm text-royal-gold tracking-wide">
          સપ્તપદી • સાત પવિત્ર ફેરા
        </p>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-secondary-container">
          સાત જન્મોના સાત વચન
        </h2>
        <p className="font-body text-body-md text-peach/90">
          દરેક દીવા પર ટૅપ કરી સાત ફેરાનું મહત્વ જાણો
        </p>
      </div>

      {/* Circular Interactive 7-Diya Stage */}
      <div className="relative w-[296px] h-[296px] flex items-center justify-center">
        {/* Outer & Inner Dotted Sacred Rings */}
        <svg
          viewBox="0 0 296 296"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#C49A45"
            strokeWidth="1.2"
            strokeDasharray="4 5"
            strokeOpacity="0.65"
          />
          <circle
            cx={center}
            cy={center}
            r={58}
            fill="none"
            stroke="#C49A45"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </svg>

        {/* Central Sacred Agni / Diya */}
        <div className="relative z-10 w-24 h-24 rounded-full bg-radial from-[#7C2038] to-[#3B0C18] border border-royal-gold/60 shadow-[0_0_32px_rgba(217,155,22,0.35)] flex flex-col items-center justify-center">
          <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none" aria-hidden="true">
            {/* Flame */}
            <path
              className="animate-diya"
              d="M32 10C37 18 40 23 40 28C40 32.5 36.4 36 32 36C27.6 36 24 32.5 24 28C24 23 27 18 32 10Z"
              fill="#FFD166"
            />
            <path
              className="animate-diya"
              d="M32 18C34.5 22 36 25 36 28C36 30.5 34.2 32.5 32 32.5C29.8 32.5 28 30.5 28 28C28 25 29.5 22 32 18Z"
              fill="#FFF3C4"
            />
            {/* Brass Diya Bowl */}
            <path
              d="M16 38H48C46 46 40 50 32 50C24 50 18 46 16 38Z"
              fill="#C49A45"
              stroke="#FFE7A3"
              strokeWidth="1.5"
            />
          </svg>
          <span className="font-label text-[10px] text-secondary-container -mt-1">
            ફેરો {currentVow.gujNum} / ૭
          </span>
        </div>

        {/* 7 Clickable Orbiting Diyas */}
        {vows.map((vow, idx) => {
          const angleDeg = -90 + idx * (360 / 7);
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = center + radius * Math.cos(angleRad);
          const y = center + radius * Math.sin(angleRad);
          const isActive = idx === activeIndex;

          return (
            <button
              key={vow.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`ફેરો ${vow.gujNum}: ${vow.title}`}
              aria-pressed={isActive}
              style={{ left: `${x}px`, top: `${y}px` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex flex-col items-center justify-center transition-all duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold ${
                isActive
                  ? 'bg-royal-gold text-on-secondary scale-115 shadow-[0_0_20px_rgba(245,218,138,0.75)] border-2 border-champagne-cream z-20'
                  : 'bg-[#3A0C19] text-secondary-container border border-royal-gold/60 hover:scale-105 hover:border-royal-gold z-10'
              }`}
            >
              <span className="text-[11px] leading-none" aria-hidden="true">
                {isActive ? '🪔' : '✨'}
              </span>
              <span className="font-display text-label-sm font-bold leading-none mt-0.5">
                {vow.gujNum}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Vow Card */}
      <div className="w-full rounded-xl bg-white/10 border border-royal-gold/60 p-gutter-md flex flex-col gap-2 text-center">
        <h3 className="font-headline text-title-lg text-secondary-container">
          {currentVow.title}
        </h3>
        <p className="font-body text-body-md text-champagne-cream/95 text-pretty">
          {currentVow.meaning}
        </p>

        {/* Prev / Next Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-royal-gold/30 mt-1">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + vows.length) % vows.length)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-secondary-container text-label-sm font-label transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              chevron_left
            </span>
            <span>અગાઉનો ફેરો</span>
          </button>
          <span className="font-label text-label-sm text-peach tabular-nums">
            {currentVow.gujNum} / ૭
          </span>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % vows.length)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-secondary-container text-label-sm font-label transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>આગળનો ફેરો</span>
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
