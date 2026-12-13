export type EnvelopePhase = 'closed' | 'flap' | 'letter' | 'expanded';

interface EnvelopeHeroProps {
  phase: EnvelopePhase;
  isOpened: boolean;
  onOpen: () => void;
  onReplay: () => void;
}

export function EnvelopeHero({ phase, isOpened, onOpen, onReplay }: EnvelopeHeroProps) {
  return (
    <section
      id="envelope-section"
      className="min-h-screen px-page-margin pt-gutter-xl pb-section flex flex-col items-center justify-center text-center gap-gutter-lg relative bg-gradient-to-b from-peach/35 via-surface to-surface"
    >
      {/* Corner Floral Filigree */}
      <svg className="w-28 h-8 text-royal-gold" viewBox="0 0 120 32" fill="none" aria-hidden="true">
        <path d="M10 16H46M74 16H110" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M60 4C63 10 66 13 72 16C66 19 63 22 60 28C57 22 54 19 48 16C54 13 57 10 60 4Z"
          fill="currentColor"
          fillOpacity="0.25"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="38" cy="16" r="2.5" fill="currentColor" />
        <circle cx="82" cy="16" r="2.5" fill="currentColor" />
      </svg>

      <div className="flex flex-col gap-gutter-xs">
        <span
          role="status"
          className="self-center inline-flex items-center justify-center px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container border border-royal-gold"
        >
          <span className="font-label text-label-sm whitespace-nowrap">
            ૨૪ – ૨૮ જાન્યુઆરી ૨૦૨૭ • ગોંડલ
          </span>
        </span>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mt-2 text-balance">
          લગ્નનું ભાવભર્યું આમંત્રણ
        </h1>
      </div>

      {/* Luxury 3D Pocket Envelope Stage */}
      <div
        id="envelope-stage"
        data-phase={phase}
        className={`envelope-stage w-full max-w-[330px] pt-14 pb-4 ${phase === 'closed' ? 'envelope-float' : ''}`}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label="પરબિડીયા પર ટૅપ કરી આમંત્રણ ખોલો"
          className="relative w-full h-[226px] rounded-lg shadow-[0_18px_40px_-14px_rgba(112,29,50,0.28)] border border-royal-gold/70 bg-gradient-to-b from-[#B9725B] to-[#9E5B47] cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {/* Inner Sliding Sacred Invitation Card */}
          <div className="envelope-letter-card absolute inset-x-3 top-2 bottom-3 rounded-lg bg-champagne-cream border-2 border-royal-gold p-4 flex flex-col items-center justify-center text-center gap-1.5 z-10 pointer-events-none">
            <span className="font-headline text-[11px] font-semibold text-primary tracking-wide">
              || શ્રી ગણેશાય નમઃ ||
            </span>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-surface-container to-blush-pink/60 border-2 border-royal-gold/80 shadow-inner flex flex-col items-center justify-center my-0.5">
              <span className="font-display text-[17px] font-bold text-primary leading-tight">
                ઉ <span className="text-[13px]">♥</span> પિ
              </span>
              <span className="font-label text-[9px] text-on-surface-variant mt-0.5">
                ૨૪ જાન્યુ ૨૦૨૭
              </span>
            </div>
            <p className="font-display text-title-lg font-bold text-primary leading-tight">
              ઉમંગ ❤️ પિનલ
            </p>
            <p className="font-body text-[11px] text-on-surface-variant">
              શુભ લગ્ન આમંત્રણ પત્રિકા
            </p>
          </div>

          {/* Left & Right Envelope Side Folds + Bottom Pocket Flap */}
          <svg
            viewBox="0 0 330 226"
            className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-lg"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pocketLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F6D5BF" />
                <stop offset="100%" stopColor="#EBC0A8" />
              </linearGradient>
              <linearGradient id="pocketRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F6D5BF" />
                <stop offset="100%" stopColor="#EBC0A8" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#F8DFCC" />
                <stop offset="100%" stopColor="#F1C7B0" />
              </linearGradient>
            </defs>

            {/* Left Fold */}
            <polygon points="0,0 165,120 0,226" fill="url(#pocketLeft)" stroke="#C49A45" strokeWidth="1" />
            {/* Right Fold */}
            <polygon points="330,0 165,120 330,226" fill="url(#pocketRight)" stroke="#C49A45" strokeWidth="1" />
            {/* Bottom Flap */}
            <polygon points="0,226 165,104 330,226" fill="url(#pocketBottom)" stroke="#C49A45" strokeWidth="1.2" />

            {/* Decorative Dashed Gold Stitching Along Bottom Flap */}
            <polyline
              points="18,218 165,112 312,218"
              fill="none"
              stroke="#C49A45"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              strokeOpacity="0.85"
            />

            {/* Delicate Ornamental Floral Emblem on Bottom Flap */}
            <g transform="translate(165, 186)" stroke="#701D32" strokeOpacity="0.6" fill="none">
              <path d="M-36 0H-10M10 0H36" strokeWidth="1" stroke="#C49A45" />
              <path
                d="M0 -8C3 -3 6 0 0 8C-6 0 -3 -3 0 -8Z"
                fill="#C49A45"
                fillOpacity="0.35"
                stroke="#C49A45"
                strokeWidth="1"
              />
              <circle cx="-18" cy="0" r="2" fill="#C49A45" />
              <circle cx="18" cy="0" r="2" fill="#C49A45" />
            </g>
          </svg>

          {/* 3D Animated Top Flap */}
          <div className="envelope-flap-top absolute inset-x-0 top-0 h-[132px] z-30 pointer-events-none">
            <svg
              viewBox="0 0 330 132"
              className="w-full h-full drop-shadow-md"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="topFlapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FCE9DC" />
                  <stop offset="100%" stopColor="#F4CBB5" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 330,0 165,126"
                fill="url(#topFlapGrad)"
                stroke="#C49A45"
                strokeWidth="1.8"
              />
              <polyline
                points="14,6 165,118 316,6"
                fill="none"
                stroke="#C49A45"
                strokeWidth="1.1"
                strokeDasharray="4 4"
                strokeOpacity="0.85"
              />
            </svg>
          </div>

          {/* Centered Embossed Golden Wax Seal */}
          <button
            id="wax-seal-btn"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            aria-label="સોનેરી મહોર પર ક્લિક કરી આમંત્રણ ખોલો"
            style={{
              background:
                'radial-gradient(circle at 32% 30%, #F5DA8A 0%, #D4A446 48%, #9D7121 100%)',
            }}
            className="wax-seal absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[74px] h-[74px] rounded-full border-[3px] border-[#FFF5D6] shadow-[0_8px_20px_rgba(65,45,0,0.45)] flex flex-col items-center justify-center cursor-pointer hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="absolute inset-1.5 rounded-full border border-[#FFF5D6]/60 pointer-events-none" />
            <span className="font-display text-[14px] font-bold text-[#3D2200] leading-none tracking-tight">
              ઉ ♥ પિ
            </span>
            <span className="font-label text-[10px] font-semibold text-[#3D2200]/90 mt-1 leading-none">
              ખોલો
            </span>
          </button>
        </div>
      </div>

      {/* Invitation Prompt & Primary CTA */}
      <div className="flex flex-col items-center gap-gutter-sm mt-2">
        <p className="font-display text-headline-md text-primary">ઉમંગ ❤️ પિનલ</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            id="open-invitation-btn"
            type="button"
            onClick={onOpen}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-on-primary border border-royal-gold shadow-md transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold cursor-pointer whitespace-nowrap shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {isOpened ? 'south' : 'drafts'}
            </span>
            <span className="font-label text-label-lg">
              {isOpened ? 'નીચે આમંત્રણ જુઓ' : 'આમંત્રણ ખોલો'}
            </span>
          </button>

          {isOpened ? (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-secondary-container text-on-secondary-container border border-royal-gold shadow-sm transition-transform duration-state-change hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                replay
              </span>
              <span className="font-label text-label-sm">ફરી ખોલો</span>
            </button>
          ) : null}
        </div>
        <p id="envelope-hint" className="font-body text-body-md text-on-surface-variant max-w-xs">
          {isOpened
            ? 'આમંત્રણ ખુલી ગયું છે — શુભ પ્રસંગો જોવા નીચે સ્ક્રોલ કરો'
            : 'પરબિડીયા પર ટૅપ કરી આમંત્રણ ખોલો અને લગ્ન સંગીત માણો'}
        </p>
      </div>
    </section>
  );
}
