interface LoadingBufferScreenProps {
  progress: number;
}

export function LoadingBufferScreen({ progress }: LoadingBufferScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="આમંત્રણ લોડ થઈ રહ્યું છે"
      className="fixed inset-0 z-50 bg-surface flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="w-full max-w-xs flex flex-col items-center gap-gutter-md">
        {/* Spinning Sacred Mandala Loader */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg
            className="animate-mandala absolute inset-0 w-full h-full text-royal-gold"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
            <path
              d="M60 6L64 16H56L60 6ZM60 114L64 104H56L60 114ZM6 60L16 56V64L6 60ZM114 60L104 56V64L114 60Z"
              fill="currentColor"
            />
          </svg>
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary-container to-peach border-2 border-royal-gold shadow-sm flex items-center justify-center">
            <span className="font-display text-title-lg font-bold text-primary">ઉ ♥ પિ</span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <p className="font-label text-label-sm text-royal-gold">|| શ્રી ગણેશાય નમઃ ||</p>
          <h2 className="font-display text-headline-lg-mobile text-primary">ઉમંગ ❤️ પિનલ</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            શુભ લગ્ન આમંત્રણ અને સંગીત લોડ થઈ રહ્યું છે...
          </p>
        </div>

        {/* Smooth Gold Progress Bar */}
        <div className="w-full h-2 rounded-full bg-surface-container border border-royal-gold/50 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary via-royal-gold to-primary transition-all duration-300 ease-out rounded-full"
            style={{ width: `${Math.min(100, Math.max(12, progress))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
