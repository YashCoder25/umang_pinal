import { useEffect, useRef, useState } from 'react';
import {
  IMAGES,
  THEME_STYLES,
  WEDDING_DATA,
  toGujaratiNumerals,
} from '../data/weddingData';
import { downloadICS } from '../utils/calendar';
import { GoldenConnector } from './GoldenConnector';
import { ResilientImage } from './ResilientImage';
import { SaptapadiWheel } from './SaptapadiWheel';
import { ScratchToReveal } from './ScratchToReveal';
import { VenueAndActions } from './VenueAndActions';

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdownState(): CountdownState {
  const targetTime = new Date(WEDDING_DATA.targetDateISO).getTime();
  const diff = Math.max(0, targetTime - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: toGujaratiNumerals(days),
    hours: toGujaratiNumerals(hours),
    minutes: toGujaratiNumerals(minutes),
    seconds: toGujaratiNumerals(seconds),
  };
}

interface InvitationSectionsProps {
  isVisible: boolean;
  ganpatiRef: React.RefObject<HTMLElement | null>;
}

export function InvitationSections({ isVisible, ganpatiRef }: InvitationSectionsProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdownState);
  const [selectedDayFilter, setSelectedDayFilter] = useState<string>('all');
  const [expandedRituals, setExpandedRituals] = useState<Record<string, boolean>>({});
  const [addedCalendarIds, setAddedCalendarIds] = useState<Record<string, boolean>>({});

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCountdown(getCountdownState());
    const intervalId = setInterval(() => {
      setCountdown(getCountdownState());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;
    if (!('IntersectionObserver' in window)) return;

    const sections = containerRef.current.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            entry.target.classList.remove('reveal-pending');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isVisible, selectedDayFilter]);

  if (!isVisible) {
    return null;
  }

  const toggleRitual = (key: string) => {
    setExpandedRituals((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleAddSingleCalendar = (dayId: string) => {
    const day = WEDDING_DATA.days.find((d) => d.id === dayId);
    if (!day) return;
    downloadICS([day.calendarEvent], `umang-pinal-${day.id}.ics`);
    setAddedCalendarIds((prev) => ({ ...prev, [dayId]: true }));
    setTimeout(() => {
      setAddedCalendarIds((prev) => ({ ...prev, [dayId]: false }));
    }, 2400);
  };

  const filteredDays =
    selectedDayFilter === 'all'
      ? WEDDING_DATA.days
      : WEDDING_DATA.days.filter((d) => d.id === selectedDayFilter);

  return (
    <div id="invitation-content" ref={containerRef}>
      <GoldenConnector caption="શ્રી ગણેશ અને શ્રીનાથજી બાવાના આશીર્વાદ સાથે શુભ શરૂઆત..." />

      {/* 2. GANPATI BAPPA BLESSINGS */}
      <section
        id="ganpati-section"
        ref={ganpatiRef}
        className="reveal-section px-page-margin pb-section pt-4 flex flex-col items-center text-center gap-gutter-md"
      >
        <div className="relative w-64 h-64 flex items-center justify-center">
          <svg
            className="animate-mandala absolute inset-0 w-full h-full text-royal-gold/45"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1" />
            <g stroke="currentColor" strokeWidth="1">
              <path d="M100 6L106 22H94L100 6Z" />
              <path d="M100 194L106 178H94L100 194Z" />
              <path d="M6 100L22 94V106L6 100Z" />
              <path d="M194 100L178 94V106L194 100Z" />
              <path d="M33 33L47 41L41 47L33 33Z" />
              <path d="M167 167L153 159L159 153L167 167Z" />
              <path d="M167 33L159 47L153 41L167 33Z" />
              <path d="M33 167L41 153L47 159L33 167Z" />
            </g>
          </svg>
          <ResilientImage
            src={IMAGES.ganpati}
            alt="શ્રી ગણપતિ બાપ્પા"
            fallbackTitle="શ્રી ગણેશાય નમઃ"
            className="relative z-10 w-48 h-48 rounded-full object-cover border-4 border-royal-gold shadow-md"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs max-w-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            શ્રી ગણેશાય નમઃ
          </h2>
          <p className="font-headline text-title-lg text-on-surface">
            શ્રી ગણપતિ બાપ્પાના આશીર્વાદ સાથે
          </p>
        </div>
      </section>

      {/* 3. SHREENATHJI BLESSINGS */}
      <section
        id="shreenathji-section"
        className="reveal-section px-page-margin py-section bg-blush-pink/35 border-y border-royal-gold/40 flex flex-col items-center text-center gap-gutter-lg"
      >
        <div className="w-full max-w-xs rounded-xl bg-white p-gutter-sm border-2 border-royal-gold shadow-md">
          <div className="rounded-lg overflow-hidden border border-royal-gold/50">
            <ResilientImage
              src={IMAGES.shreenathji}
              alt="શ્રીનાથજી બાવાની પિછવાઈ કલાકૃતિ"
              fallbackTitle="|| શ્રીનાથજી બાવાની જય ||"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            શ્રીનાથજી બાવાની અસીમ કૃપાથી
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            || શ્રીનાથજી બાવાની જય ||
          </p>
        </div>
      </section>

      <GoldenConnector caption="બે હૃદય અને બે પરિવારોનું મંગલ મિલન..." />

      {/* 4. COUPLE INTRODUCTION (UMANG & PINAL) */}
      <section
        id="couple-section"
        className="reveal-section px-page-margin pb-section pt-4 flex flex-col items-center text-center gap-gutter-lg"
      >
        <span
          role="status"
          className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-primary-container text-on-primary-container border border-royal-gold"
        >
          <span className="font-label text-label-lg whitespace-nowrap">સહર્ષ આમંત્રણ</span>
        </span>

        <div className="w-full max-w-xs rounded-xl overflow-hidden border-2 border-royal-gold shadow-md bg-white p-1.5">
          <ResilientImage
            src={IMAGES.coupleMandap}
            alt="ઉમંગ અને પિનલ શુભ લગ્ન મંડપ"
            fallbackTitle="ઉમંગ ❤️ પિનલ"
            className="w-full h-80 object-cover rounded-lg"
          />
        </div>

        <div className="flex flex-col items-center gap-gutter-sm">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            ઉમંગ
          </h2>
          <span className="text-headline-md" aria-label="અને">
            ❤️
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            પિનલ
          </h2>
        </div>

        <p className="font-body text-body-lg text-on-surface max-w-xs text-pretty">
          અમારા શુભ લગ્ન પ્રસંગે આપ સહપરિવાર પધારી નવદંપતીને આશીર્વાદ આપશો.
        </p>
      </section>

      {/* 5. SCRATCH TO REVEAL + WEDDING COUNTDOWN (24 JANUARY 2027) */}
      <section
        id="countdown-section"
        className="reveal-section px-page-margin py-gutter-xl bg-primary text-on-primary border-y-2 border-royal-gold flex flex-col items-center text-center gap-gutter-lg"
      >
        <ScratchToReveal />

        <div className="w-20 h-px bg-royal-gold/60" aria-hidden="true" />

        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-secondary-container">
            શુભ લગ્નની મંગલ ઘડી
          </h2>
          <p className="font-label text-label-lg text-on-primary/90">
            ૨૪ જાન્યુઆરી ૨૦૨૭ • ગોંડલ
          </p>
        </div>

        <div id="countdown-grid" className="grid grid-cols-4 gap-gutter-sm w-full">
          <div className="rounded-lg bg-primary-container/10 border border-royal-gold/70 py-3 px-1 flex flex-col items-center gap-1">
            <span id="cd-days" className="font-display text-headline-lg-mobile text-royal-gold tabular-nums">
              {countdown.days}
            </span>
            <span className="font-label text-label-sm text-secondary-container">દિવસ</span>
          </div>
          <div className="rounded-lg bg-primary-container/10 border border-royal-gold/70 py-3 px-1 flex flex-col items-center gap-1">
            <span id="cd-hours" className="font-display text-headline-lg-mobile text-royal-gold tabular-nums">
              {countdown.hours}
            </span>
            <span className="font-label text-label-sm text-secondary-container">કલાક</span>
          </div>
          <div className="rounded-lg bg-primary-container/10 border border-royal-gold/70 py-3 px-1 flex flex-col items-center gap-1">
            <span id="cd-minutes" className="font-display text-headline-lg-mobile text-royal-gold tabular-nums">
              {countdown.minutes}
            </span>
            <span className="font-label text-label-sm text-secondary-container">મિનિટ</span>
          </div>
          <div className="rounded-lg bg-primary-container/10 border border-royal-gold/70 py-3 px-1 flex flex-col items-center gap-1">
            <span id="cd-seconds" className="font-display text-headline-lg-mobile text-royal-gold tabular-nums">
              {countdown.seconds}
            </span>
            <span className="font-label text-label-sm text-secondary-container">સેકન્ડ</span>
          </div>
        </div>
      </section>

      <GoldenConnector caption="મહેંદી, ગરબા અને હલ્દીના રંગો સાથે..." />

      {/* 6. WEDDING EVENTS – INTERACTIVE COMPLETE SCHEDULE */}
      <section id="events-section" className="px-page-margin pb-section pt-2 flex flex-col gap-gutter-lg">
        <header className="text-center flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            માંગલિક પ્રસંગોની રૂપરેખા
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            ૨૪ થી ૨૮ જાન્યુઆરી ૨૦૨૭ • વિગત જોવા પ્રસંગ પર ટૅપ કરો
          </p>
        </header>

        {/* Interactive Day Filter Bar */}
        <div
          role="tablist"
          aria-label="દિવસ મુજબ પ્રસંગ પસંદ કરો"
          className="flex flex-wrap items-center justify-center gap-1.5 bg-surface-container-low p-1.5 rounded-xl border border-royal-gold/40"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDayFilter === 'all'}
            onClick={() => setSelectedDayFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
              selectedDayFilter === 'all'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            બધા દિવસો
          </button>
          {WEDDING_DATA.days.map((day) => (
            <button
              key={`filter-${day.id}`}
              type="button"
              role="tab"
              aria-selected={selectedDayFilter === day.id}
              onClick={() => setSelectedDayFilter(day.id)}
              className={`px-2.5 py-1.5 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                selectedDayFilter === day.id
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {day.shortLabel}
            </button>
          ))}
        </div>

        <div id="events-container" className="flex flex-col gap-gutter-xl">
          {filteredDays.map((day) => {
            const theme = THEME_STYLES[day.theme] || THEME_STYLES.royal;
            const isCalAdded = Boolean(addedCalendarIds[day.id]);

            return (
              <article
                key={day.id}
                className={`reveal-section rounded-xl ${theme.cardBg} border-2 ${theme.border} p-gutter-lg shadow-sm flex flex-col gap-gutter-md relative overflow-hidden`}
              >
                {/* Twinkling Stars Decoration on Garba Night Card */}
                {theme.isDark ? (
                  <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
                    <span className="sparkle-dot absolute top-4 left-6 w-1.5 h-1.5 rounded-full bg-royal-gold" />
                    <span className="sparkle-dot absolute top-8 right-8 w-1.5 h-1.5 rounded-full bg-secondary-container" />
                    <span className="sparkle-dot absolute bottom-10 left-10 w-1 h-1 rounded-full bg-royal-gold" />
                  </div>
                ) : null}

                <header className="flex flex-col items-center text-center gap-gutter-sm relative z-10">
                  <span
                    role="status"
                    className={`inline-flex items-center justify-center px-4 py-1 rounded-full ${theme.badgeBg} border border-royal-gold/70`}
                  >
                    <span className="font-label text-label-sm whitespace-nowrap">{day.date}</span>
                  </span>
                  <h3 className={`font-headline text-headline-md ${theme.titleColor}`}>
                    {day.heading}
                  </h3>
                </header>

                <div className="rounded-lg overflow-hidden border border-royal-gold/50 relative z-10">
                  <ResilientImage
                    src={day.image}
                    alt={day.imageAlt}
                    fallbackTitle={day.heading}
                    loading="lazy"
                    className="w-full h-52 object-cover"
                  />
                </div>

                {/* Tappable Sub-Ritual Cards */}
                <div className="flex flex-col gap-gutter-sm relative z-10">
                  {day.events.map((ev, idx) => {
                    const key = `${day.id}-${idx}`;
                    const isExpanded = Boolean(expandedRituals[key]);

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleRitual(key)}
                        aria-expanded={isExpanded}
                        className={`w-full text-left rounded-lg ${
                          isExpanded ? theme.subCardActive : theme.subCardBg
                        } border border-royal-gold/45 p-gutter-md flex flex-col gap-1 transition-all duration-state-change hover:border-royal-gold cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold`}
                      >
                        <div className="flex items-start justify-between gap-2 w-full">
                          <h4 className={`font-headline text-title-lg ${theme.titleColor}`}>
                            {ev.title}
                          </h4>
                          <span
                            className={`material-symbols-outlined text-title-md shrink-0 mt-1 transition-transform duration-200 ${
                              theme.metaText
                            } ${isExpanded ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </div>
                        <p className={`font-label text-label-lg ${theme.metaText}`}>{ev.time}</p>
                        {ev.description ? (
                          <p className={`font-body text-body-md ${theme.bodyText} mt-1`}>
                            {ev.description}
                          </p>
                        ) : null}

                        {isExpanded ? (
                          <div className="mt-2 pt-2 border-t border-royal-gold/30 flex flex-col gap-1">
                            <p className={`font-body text-body-md ${theme.bodyText}`}>
                              {ev.detailNote}
                            </p>
                            {ev.dressNote ? (
                              <p className={`font-label text-label-sm ${theme.metaText}`}>
                                પરિધાન: {ev.dressNote}
                              </p>
                            ) : null}
                          </div>
                        ) : (
                          <span className={`font-label text-[11px] ${theme.metaText} opacity-80 mt-0.5`}>
                            વધુ વિગત જોવા ટૅપ કરો
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Add to Calendar Action */}
                <button
                  type="button"
                  onClick={() => handleAddSingleCalendar(day.id)}
                  className={`relative z-10 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${theme.btnClass}`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isCalAdded ? 'event_available' : 'calendar_add_on'}
                  </span>
                  <span>{isCalAdded ? 'કેલેન્ડરમાં ઉમેરાયું ✓' : 'કેલેન્ડરમાં ઉમેરો'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <GoldenConnector caption="પવિત્ર અગ્નિની સાક્ષીએ સાત વચનો..." />

      {/* 7. INTERACTIVE SAPTAPADI (SEVEN SACRED VOWS) WHEEL */}
      <SaptapadiWheel />

      {/* 8. VENUE, RSVP WISHES, SAVE ALL & SHARE */}
      <VenueAndActions />

      {/* 9. FINAL BLESSINGS SECTION */}
      <footer
        id="blessings-section"
        className="reveal-section px-page-margin py-section bg-gradient-to-b from-blush-pink/40 via-peach/35 to-champagne-cream border-t-2 border-royal-gold flex flex-col items-center text-center gap-gutter-lg"
      >
        <div className="flex items-center justify-center gap-gutter-md">
          <ResilientImage
            src={IMAGES.ganpati}
            alt="શ્રી ગણપતિ બાપ્પા"
            fallbackTitle="શ્રી ગણેશ"
            className="w-20 h-20 rounded-full object-cover border-2 border-royal-gold shadow-sm"
          />
          <span className="w-2 h-2 rotate-45 bg-royal-gold" aria-hidden="true" />
          <ResilientImage
            src={IMAGES.shreenathji}
            alt="શ્રીનાથજી બાવા"
            fallbackTitle="શ્રીનાથજી"
            className="w-20 h-20 rounded-full object-cover border-2 border-royal-gold shadow-sm"
          />
        </div>

        <div className="flex flex-col gap-gutter-sm max-w-xs">
          <p className="font-body text-body-lg text-on-surface text-pretty">
            આપની ઉપસ્થિતિ અને આશીર્વાદ અમારા જીવનની આ શુભ ઘડીને વધુ યાદગાર બનાવશે.
          </p>
          <p className="font-body text-body-lg text-on-surface text-pretty">
            આપ સહપરિવાર પધારી નવદંપતીને આશીર્વાદ આપશો.
          </p>
        </div>

        <div className="w-24 h-px bg-royal-gold/70" aria-hidden="true" />

        <div className="flex flex-col gap-gutter-xs">
          <p className="font-headline text-title-lg text-primary">સ્નેહભર્યું આમંત્રણ</p>
          <p className="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
            ઉમંગ ❤️ પિનલ
          </p>
        </div>

        <div className="flex flex-col gap-1 pt-2">
          <p className="font-label text-label-lg text-primary">જય શ્રી ગણેશાય નમઃ</p>
          <p className="font-label text-label-lg text-primary">જય શ્રીનાથજી</p>
        </div>
      </footer>
    </div>
  );
}
