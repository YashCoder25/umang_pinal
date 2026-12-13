interface MusicControlProps {
  isPlaying: boolean;
  isBuffering?: boolean;
  awaitingGesture?: boolean;
  onToggle: () => void;
}

export function MusicControl({
  isPlaying,
  isBuffering = false,
  awaitingGesture = false,
  onToggle,
}: MusicControlProps) {
  const pillText = isBuffering
    ? 'સંગીત લોડ થાય છે...'
    : isPlaying
      ? 'લગ્ન સંગીત: ચાલુ'
      : awaitingGesture
        ? 'સંગીત ચાલુ કરવા ટૅપ કરો'
        : 'લગ્ન સંગીત: બંધ';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-gutter-sm">
      <span
        id="music-status-pill"
        className={`${
          awaitingGesture && !isPlaying ? 'inline-flex' : 'hidden sm:inline-flex'
        } items-center px-3 py-1.5 rounded-full bg-surface-container border border-royal-gold text-on-surface shadow-md font-label text-label-sm whitespace-nowrap shrink-0`}
      >
        {pillText}
      </span>
      <button
        id="music-toggle-btn"
        type="button"
        onClick={onToggle}
        aria-label="લગ્ન સંગીત ચાલુ અથવા બંધ કરો"
        aria-pressed={isPlaying}
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-on-primary border-2 border-royal-gold shadow-lg transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold cursor-pointer"
      >
        <span
          id="music-icon"
          className={`material-symbols-outlined text-title-lg ${isBuffering ? 'animate-pulse' : ''}`}
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {isPlaying ? 'music_note' : 'music_off'}
        </span>
      </button>
    </div>
  );
}
