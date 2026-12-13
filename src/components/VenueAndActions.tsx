import { useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';
import { downloadICS } from '../utils/calendar';

export function VenueAndActions() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [savedAllDates, setSavedAllDates] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${WEDDING_DATA.venueName}, ${WEDDING_DATA.venueAddress}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    }
  };

  const handleSaveAllDates = () => {
    const allEvents = WEDDING_DATA.days.map((d) => d.calendarEvent);
    downloadICS(allEvents, 'umang-pinal-wedding-all-events.ics');
    setSavedAllDates(true);
    setTimeout(() => setSavedAllDates(false), 2500);
  };

  const handleShare = async () => {
    const shareText =
      'ઉમંગ ❤️ પિનલના શુભ લગ્ન પ્રસંગે આપ સહપરિવાર પધારવા ભાવભર્યું આમંત્રણ • ૨૪ થી ૨૮ જાન્યુઆરી ૨૦૨૭ • ગોંડલ';
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ઉમંગ ❤️ પિનલ — લગ્ન આમંત્રણ',
          text: shareText,
          url: shareUrl,
        });
        setShareStatus('આમંત્રણ શેર થયું!');
      } catch {
        // User cancelled share sheet
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        setShareStatus('આમંત્રણ લિંક કૉપિ થઈ ગઈ!');
      } catch {
        setShareStatus('શેર કરવા લિંક તૈયાર છે');
      }
    }
    setTimeout(() => setShareStatus(null), 2600);
  };

  return (
    <section
      id="venue-rsvp-section"
      className="reveal-section px-page-margin py-section flex flex-col gap-gutter-xl"
    >
      {/* 1. Interactive Venue & Map Card */}
      <div className="rounded-xl bg-white border-2 border-royal-gold p-gutter-lg shadow-sm flex flex-col gap-gutter-md text-center">
        <div className="flex flex-col gap-1">
          <p className="font-label text-label-sm text-royal-gold">શુભ સ્થળ</p>
          <h2 className="font-headline text-headline-md text-primary">
            {WEDDING_DATA.venueName}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {WEDDING_DATA.venueAddress}
          </p>
        </div>

        {/* Stylized Heritage Map Preview */}
        <div className="relative h-40 rounded-lg overflow-hidden border border-royal-gold/60 bg-gradient-to-br from-surface-container-low via-peach/35 to-secondary-container flex flex-col items-center justify-center p-4">
          <svg
            viewBox="0 0 320 140"
            className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 40 Q90 25 180 60 T320 45" stroke="#C49A45" strokeWidth="2" fill="none" />
            <path d="M20 120 Q130 95 220 110 T320 85" stroke="#8F715A" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <path d="M90 0 L110 140 M230 0 L205 140" stroke="#E4C0A5" strokeWidth="1.5" fill="none" />
          </svg>
          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <span className="w-10 h-10 rounded-full bg-primary text-on-primary border-2 border-royal-gold shadow-md flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                location_on
              </span>
            </span>
            <span className="font-headline text-title-md text-primary bg-champagne-cream/95 px-3 py-0.5 rounded-full border border-royal-gold/60 shadow-xs">
              ગોંડલ, ગુજરાત
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <a
            href={WEDDING_DATA.venueMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-primary text-on-primary border border-royal-gold font-label text-label-sm shadow-xs hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              directions
            </span>
            <span>નકશામાં જુઓ</span>
          </a>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-secondary-container text-on-secondary-container border border-royal-gold font-label text-label-sm hover:bg-peach/45 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {copiedAddress ? 'check' : 'content_copy'}
            </span>
            <span>{copiedAddress ? 'કૉપિ થયું!' : 'સરનામું કૉપિ'}</span>
          </button>
        </div>
      </div>

      {/* 2. Host Family Welcome Card (Chauhan Parivar) */}
      <div className="rounded-xl bg-surface-container border-2 border-royal-gold/80 p-gutter-lg shadow-sm flex flex-col items-center text-center gap-gutter-sm">
        <span
          role="status"
          className="inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-primary-container text-on-primary-container border border-royal-gold/70 font-label text-label-sm whitespace-nowrap"
        >
          સ્વાગતાકાંક્ષી
        </span>
        <h3 className="font-headline text-headline-md text-primary">
          ચૌહાણ પરિવાર
        </h3>
        <div className="w-16 h-px bg-royal-gold/60" aria-hidden="true" />
        <p className="font-body text-body-md text-on-surface max-w-xs text-pretty">
          સ્નેહીશ્રી, આપની સ્નેહભરી ઉપસ્થિતિ અને શુભ આશીર્વાદ અમારા પરિવાર માટે પરમ આનંદ અને સૌભાગ્ય સમાન છે. આપ સહપરિવાર પધારશો એવી ભાવભરી વિનંતી.
        </p>
      </div>

      {/* 3. Save All Dates & Share Invitation Buttons */}
      <div className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={handleSaveAllDates}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-secondary-container text-on-secondary-container border-2 border-royal-gold font-label text-label-lg shadow-sm hover:bg-peach/45 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {savedAllDates ? 'event_available' : 'calendar_month'}
          </span>
          <span>{savedAllDates ? 'તમામ તારીખો સેવ થઈ ગઈ!' : 'તમામ તારીખો કેલેન્ડરમાં સેવ કરો'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-white text-primary border-2 border-royal-gold font-label text-label-lg shadow-sm hover:bg-primary-container/50 transition-colors cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            share
          </span>
          <span>{shareStatus || 'પરિવાર અને મિત્રોને આમંત્રણ શેર કરો'}</span>
        </button>
      </div>
    </section>
  );
}
