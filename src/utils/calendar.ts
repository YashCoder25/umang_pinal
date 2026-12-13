export interface CalendarEventSpec {
  uid: string;
  title: string;
  startLocal: string; // YYYYMMDDTHHMMSS
  endLocal: string;
  location: string;
  description: string;
}

function escapeICS(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function buildVEvent(ev: CalendarEventSpec): string {
  return [
    'BEGIN:VEVENT',
    `UID:${ev.uid}@umang-pinal-wedding.local`,
    `DTSTAMP:20261213T000000Z`,
    `DTSTART;TZID=Asia/Kolkata:${ev.startLocal}`,
    `DTEND;TZID=Asia/Kolkata:${ev.endLocal}`,
    `SUMMARY:${escapeICS(ev.title)}`,
    `LOCATION:${escapeICS(ev.location)}`,
    `DESCRIPTION:${escapeICS(ev.description)}`,
    'END:VEVENT',
  ].join('\r\n');
}

export function downloadICS(events: CalendarEventSpec[], filename: string) {
  const calendarLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Umang & Pinal Wedding//Gujarati Invitation//GU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events.map(buildVEvent),
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([calendarLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
