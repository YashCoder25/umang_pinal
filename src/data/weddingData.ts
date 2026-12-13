import type { CalendarEventSpec } from '../utils/calendar';

export type EventTheme = 'royal' | 'mehndi' | 'garba' | 'haldi' | 'jaan';

export interface WeddingEventItem {
  num?: string;
  title: string;
  time: string;
  description: string;
  detailNote: string;
  dressNote?: string;
}

export interface WeddingDay {
  id: string;
  shortLabel: string;
  date: string;
  heading: string;
  theme: EventTheme;
  image: string;
  imageAlt: string;
  calendarEvent: CalendarEventSpec;
  events: WeddingEventItem[];
}

export interface SaptapadiVow {
  step: number;
  gujNum: string;
  title: string;
  meaning: string;
}

export const IMAGES = {
  ganpati: '/src/assets/images/ganpati_blessings_1797169159228.jpg',
  shreenathji: '/src/assets/images/shreenathji_pichwai_1797169161157.jpg',
  coupleMandap: '/assets/aistudio/image_d7aabeed.png',
  marriageStart: '/src/assets/images/marriage_start_date_1797171247624.jpg',
  mehndiDecor: '/src/assets/images/mehndi_ceremony_art_1797169443694.jpg',
  garbaUtsav: '/src/assets/images/garba_raas_art_1797169445863.jpg',
  haldiMandap: '/src/assets/images/haldi_mandvo_art_1797169446625.jpg',
  jaanProcession: '/src/assets/images/jaan_baraat_art_1797169446909.jpg',
} as const;

export const WEDDING_DATA: {
  targetDateISO: string;
  venueName: string;
  venueAddress: string;
  venueMapsUrl: string;
  days: WeddingDay[];
  saptapadiVows: SaptapadiVow[];
} = {
  targetDateISO: '2027-01-24T16:30:00+05:30',
  venueName: 'શ્રી ગોંડલ મંડપ સ્થળ',
  venueAddress: 'ગોંડલ, જિલ્લો રાજકોટ, ગુજરાત — ૩૬૦૩૧૧',
  venueMapsUrl: 'https://maps.google.com/?q=Gondal,Gujarat,360311',
  days: [
    {
      id: 'day-24',
      shortLabel: '૨૪ જાન્યુ',
      date: '૨૪ જાન્યુઆરી ૨૦૨૭',
      heading: 'લગ્ન પ્રસંગ',
      theme: 'royal',
      image: IMAGES.marriageStart,
      imageAlt: 'શુભ લગ્ન પ્રસંગની શરૂઆત — મંગલ કળશ, કંકોત્રી અને દીપ પ્રજ્વલન',
      calendarEvent: {
        uid: 'umang-pinal-day24',
        title: 'ઉમંગ ❤️ પિનલ — શુભ લગ્ન પ્રસંગ',
        startLocal: '20270124T163000',
        endLocal: '20270124T170000',
        location: 'ગોંડલ, ગુજરાત',
        description: 'ઉમંગ અને પિનલના શુભ લગ્ન પ્રસંગે આપ સહપરિવાર પધારવા ભાવભર્યું આમંત્રણ.',
      },
      events: [
        {
          title: 'લગ્ન પ્રસંગ',
          time: 'સમય: સાંજે ૪:૩૦ થી ૫:૦૦ વાગ્યા સુધી',
          description: '',
          detailNote: 'મંગલ મુહૂર્તે લગ્ન પ્રસંગની શુભ શરૂઆત, મંગળ કળશ સ્થાપન અને વડીલોના શુભ આશીર્વાદ.',
          dressNote: 'પરંપરાગત ભારતીય પરિધાન',
        },
      ],
    },
    {
      id: 'day-25',
      shortLabel: '૨૫ જાન્યુ',
      date: '૨૫ જાન્યુઆરી ૨૦૨૭',
      heading: 'મહેંદી રસમ',
      theme: 'mehndi',
      image: IMAGES.mehndiDecor,
      imageAlt: 'મહેંદી રસમ અને લીલા-પીળા ફૂલોની સજાવટ',
      calendarEvent: {
        uid: 'umang-pinal-day25',
        title: 'ઉમંગ ❤️ પિનલ — મહેંદી રસમ',
        startLocal: '20270125T100000',
        endLocal: '20270125T160000',
        location: 'ગોંડલ, ગુજરાત',
        description: 'લીલીછમ મહેંદી, મોગરાના ગજરા અને લોકગીતો સાથે મહેંદી રસમ.',
      },
      events: [
        {
          title: 'મહેંદી રસમ',
          time: 'સમય: સવારથી',
          description: '',
          detailNote: 'સૌ પરિવારજનો અને સખીઓ સાથે હરખભેર મહેંદી મૂકવાનો આનંદમય પ્રસંગ.',
          dressNote: 'લીલો અથવા પીળો પરિધાન',
        },
      ],
    },
    {
      id: 'day-26',
      shortLabel: '૨૬ જાન્યુ',
      date: '૨૬ જાન્યુઆરી ૨૦૨૭',
      heading: 'લગ્ન ઉત્સવ',
      theme: 'garba',
      image: IMAGES.garbaUtsav,
      imageAlt: 'ગરબા અને દાંડિયા ઉત્સવ',
      calendarEvent: {
        uid: 'umang-pinal-day26',
        title: 'ઉમંગ ❤️ પિનલ — વાણા રસમ, ગીત અને ગરબા',
        startLocal: '20270126T140000',
        endLocal: '20270126T223000',
        location: 'ગોંડલ, ગુજરાત',
        description: 'વાણા રસમ (૨:૦૦), લગ્ન ગીત (૪:૦૦) અને રાત્રે ૮:૦૦ વાગ્યે ભવ્ય ગરબા ઉત્સવ.',
      },
      events: [
        {
          num: '૧',
          title: '૧. વાણા રસમ',
          time: 'સમય: બપોરે ૨:૦૦ થી ૪:૦૦ વાગ્યા સુધી.',
          description: '',
          detailNote: 'પરંપરાગત વિધિ-વિધાન સાથે શુભ વાણાની રસમ.',
          dressNote: 'પરંપરાગત ઉત્સવ પરિધાન',
        },
        {
          num: '૨',
          title: '૨. ગીત',
          time: 'સમય: સાંજે ૪:૦૦ થી ૬:૦૦ વાગ્યા સુધી.',
          description: '',
          detailNote: 'મધુર ગુજરાતી લગ્ન ગીતો અને ફટાણાની મહેફિલ.',
          dressNote: 'રંગબેરંગી બાંધણી',
        },
        {
          num: '૩',
          title: '૩. ગરબા',
          time: 'સમય: રાત્રે ૮:૦૦ વાગ્યે.',
          description: '',
          detailNote: 'ઢોલના તાલે, દાંડિયા અને ગરબાની રમઝટ સાથે ભવ્ય રાત્રિ ઉત્સવ.',
          dressNote: 'ચણિયા ચોળી અને કેડિયું',
        },
      ],
    },
    {
      id: 'day-27',
      shortLabel: '૨૭ જાન્યુ',
      date: '૨૭ જાન્યુઆરી ૨૦૨૭',
      heading: 'લગ્નની પરંપરાગત રસમો',
      theme: 'haldi',
      image: IMAGES.haldiMandap,
      imageAlt: 'માંડવો, મામેરું અને હલ્દીની સજાવટ',
      calendarEvent: {
        uid: 'umang-pinal-day27',
        title: 'ઉમંગ ❤️ પિનલ — માંડવો, મામેરું અને હલ્દી',
        startLocal: '20270127T070000',
        endLocal: '20270127T210000',
        location: 'ગોંડલ જવા માટે પ્રસ્થાન',
        description: 'માંડવો (૭:૦૦), મામેરું (૨:૦૦), હલ્દી (૪:૦૦) અને રાત્રે ગોંડલ જવા માટે પ્રસ્થાન.',
      },
      events: [
        {
          num: '૧',
          title: '૧. માંડવો',
          time: 'સમય: સવારે ૭:૦૦ વાગ્યે.',
          description: '',
          detailNote: 'માંડવા મુહૂર્ત, કુળદેવી પૂજન અને માણેકસ્તંભ સ્થાપન.',
          dressNote: 'શુભ સવારનો સાદો પરિધાન',
        },
        {
          num: '૨',
          title: '૨. મામેરું',
          time: 'સમય: બપોરે ૨:૦૦ વાગ્યે.',
          description: '',
          detailNote: 'મામા-મોસાળ પક્ષનું સ્નેહભર્યું સ્વાગત અને મામેરાની શુભ વિધિ.',
          dressNote: 'પટોળા અને કેસરિયા પરિધાન',
        },
        {
          num: '૩',
          title: '૩. હલ્દી',
          time: 'સમય: સાંજે ૪:૦૦ વાગ્યે.',
          description: '',
          detailNote: 'ગલગોટાના ફૂલો અને પીઠી-હલ્દીના મંગલ રંગોની રમઝટ.',
          dressNote: 'પીળો પરિધાન',
        },
        {
          num: '૪',
          title: '૪. ગોંડલ જવા માટે પ્રસ્થાન',
          time: 'સમય: રાત્રે.',
          description: 'રાત્રે ગોંડલ જવા માટે ગાડી ઉપડશે.',
          detailNote: 'સૌ પરિવારજનોને સમયસર તૈયાર રહેવા નમ્ર વિનંતી.',
          dressNote: 'આરામદાયક પ્રવાસી પરિધાન',
        },
      ],
    },
    {
      id: 'day-28',
      shortLabel: '૨૮ જાન્યુ',
      date: '૨૮ જાન્યુઆરી ૨૦૨૭',
      heading: 'જાન પ્રસ્થાન',
      theme: 'jaan',
      image: IMAGES.jaanProcession,
      imageAlt: 'જાન પ્રસ્થાન અને ફૂલોથી સજાવેલી ગાડી',
      calendarEvent: {
        uid: 'umang-pinal-day28',
        title: 'ઉમંગ ❤️ પિનલ — જાન પ્રસ્થાન',
        startLocal: '20270128T080000',
        endLocal: '20270128T120000',
        location: 'ગોંડલ, ગુજરાત',
        description: 'સવારે ૮:૦૦ વાગ્યે જાન લઈને જવાનું રહેશે.',
      },
      events: [
        {
          title: 'જાન પ્રસ્થાન',
          time: 'સમય: સવારે ૮:૦૦ વાગ્યે',
          description: 'સવારે ૮:૦૦ વાગ્યે જાન લઈને જવાનું રહેશે.',
          detailNote: 'શરણાઈ, ઢોલ-નગારા અને વરરાજાની શાહી સવારી સાથે જાનનું ભવ્ય પ્રસ્થાન.',
          dressNote: 'સાફો અને શાહી પરિધાન',
        },
      ],
    },
  ],
  saptapadiVows: [
    {
      step: 1,
      gujNum: '૧',
      title: 'પ્રથમ ફેરો • પોષણ અને સમૃદ્ધિ',
      meaning: 'જીવનભર એકબીજાના પોષણ, સુખ અને સમૃદ્ધિ માટે સાથે ચાલવાનો પવિત્ર સંકલ્પ.',
    },
    {
      step: 2,
      gujNum: '૨',
      title: 'બીજો ફેરો • શક્તિ અને આરોગ્ય',
      meaning: 'શારીરિક, માનસિક અને આધ્યાત્મિક શક્તિ સાથે દરેક પડકારને પાર કરવાનો વચન.',
    },
    {
      step: 3,
      gujNum: '૩',
      title: 'ત્રીજો ફેરો • ધર્મ અને સંપત્તિ',
      meaning: 'સદમાર્ગે ચાલીને પરિવારની આસ્થા, મર્યાદા અને સમૃદ્ધિને વધારવાનો સંકલ્પ.',
    },
    {
      step: 4,
      gujNum: '૪',
      title: 'ચોથો ફેરો • પ્રેમ અને આદર',
      meaning: 'એકબીજાના પરિવાર, લાગણીઓ અને વિશ્વાસને આજીવન પ્રેમ અને સન્માન આપવું.',
    },
    {
      step: 5,
      gujNum: '૫',
      title: 'પાંચમો ફેરો • સંતાન અને વંશ',
      meaning: 'શુભ સંસ્કારોથી ભરપૂર સુખી, સંસ્કારી અને પ્રેમાળ પરિવારનું નિર્માણ કરવું.',
    },
    {
      step: 6,
      gujNum: '૬',
      title: 'છઠ્ઠો ફેરો • શાંતિ અને સંગાથ',
      meaning: 'સુખ-દુઃખની દરેક ઋતુમાં અતૂટ ધૈર્ય અને શાંતિથી એકમેકનો સાથ નિભાવવો.',
    },
    {
      step: 7,
      gujNum: '૭',
      title: 'સાતમો ફેરો • અનંત મિત્રતા',
      meaning: 'સાત જન્મો સુધી સાચા મિત્ર અને જીવનસાથી બનીને આત્મીય પ્રેમ જાળવી રાખવો.',
    },
  ],
};

export const THEME_STYLES: Record<
  EventTheme,
  {
    cardBg: string;
    border: string;
    badgeBg: string;
    titleColor: string;
    subCardBg: string;
    subCardActive: string;
    metaText: string;
    bodyText: string;
    btnClass: string;
    isDark?: boolean;
  }
> = {
  royal: {
    cardBg: 'bg-white',
    border: 'border-royal-gold',
    badgeBg: 'bg-primary-container text-on-primary-container',
    titleColor: 'text-primary',
    subCardBg: 'bg-surface-container-low',
    subCardActive: 'bg-primary-container/60 border-primary',
    metaText: 'text-on-surface-variant',
    bodyText: 'text-on-surface',
    btnClass: 'bg-secondary-container text-on-secondary-container border-royal-gold hover:bg-peach/45',
  },
  mehndi: {
    cardBg: 'bg-mehndi-tint',
    border: 'border-mehndi-green/50',
    badgeBg: 'bg-white text-on-mehndi-tint',
    titleColor: 'text-on-mehndi-tint',
    subCardBg: 'bg-white/90',
    subCardActive: 'bg-white border-mehndi-green',
    metaText: 'text-on-surface-variant',
    bodyText: 'text-on-surface',
    btnClass: 'bg-white text-on-mehndi-tint border-mehndi-green/50 hover:bg-mehndi-green hover:text-white',
  },
  garba: {
    cardBg: 'bg-gradient-to-b from-[#2A0D18] via-[#1E0A14] to-[#260D1A]',
    border: 'border-royal-gold',
    badgeBg: 'bg-royal-gold/20 text-secondary-container',
    titleColor: 'text-secondary-container',
    subCardBg: 'bg-white/10',
    subCardActive: 'bg-royal-gold/20 border-royal-gold',
    metaText: 'text-peach/90',
    bodyText: 'text-champagne-cream',
    btnClass: 'bg-royal-gold text-on-secondary border-champagne-cream/40 hover:bg-secondary-container',
    isDark: true,
  },
  haldi: {
    cardBg: 'bg-haldi-tint',
    border: 'border-haldi-gold',
    badgeBg: 'bg-white text-on-haldi-tint',
    titleColor: 'text-on-haldi-tint',
    subCardBg: 'bg-white/95',
    subCardActive: 'bg-white border-haldi-gold',
    metaText: 'text-on-surface-variant',
    bodyText: 'text-on-surface',
    btnClass: 'bg-white text-on-haldi-tint border-haldi-gold hover:bg-haldi-gold hover:text-on-haldi-gold',
  },
  jaan: {
    cardBg: 'bg-peach/40',
    border: 'border-royal-gold',
    badgeBg: 'bg-primary-container text-on-primary-container',
    titleColor: 'text-primary',
    subCardBg: 'bg-white/95',
    subCardActive: 'bg-primary-container/45 border-primary',
    metaText: 'text-on-surface-variant',
    bodyText: 'text-on-surface',
    btnClass: 'bg-white text-primary border-royal-gold hover:bg-primary hover:text-white',
  },
};

const GUJ_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

export function toGujaratiNumerals(num: number): string {
  const padded = num < 10 ? `0${num}` : String(num);
  return padded.replace(/\d/g, (d) => GUJ_DIGITS[parseInt(d, 10)] ?? d);
}
