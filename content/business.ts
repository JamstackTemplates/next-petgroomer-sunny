import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export interface ParlourHours extends OpeningHours {
  /** Optional short label shown beside the day's hours, e.g. "late tubs". */
  note?: string;
}

export interface Business {
  /** Public contact address, always visible on Contact and in the footer. */
  email: string;
  /** Public display phone number; leave blank to hide the phone link and icon. */
  phone: string;
  /** Street address used on Home, Your visit, Footer and Google Maps; leave blank to hide map/address. */
  address: string;
  /** Seven weekday schedules in local time (site.config.json timeZone); empty array hides hours/badge. */
  hours: readonly ParlourHours[];
  /** Literal note displayed alongside opening hours. */
  lastDropOffNote: string;
  /** Contact page copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Plain-text intro clarifying that requests are enquiries, not instant confirmations. */
    introduction: string;
    /** Suggestions for the message box, not extra form inputs. */
    usefulToInclude: readonly string[];
  };
}

// Setup literals bound by jamstacks/setup.json (double-quoted JSON strings).
export const headline: string = "Sunny baths and tidy coats for dogs of every size.";
export const introduction: string = "Pick your dog's coat size, choose a wash, a tidy or the full groom, and send us an enquiry. We'll reply with a time that suits you both.";
export const publicEmail: string = "hello@brambleandsuds.com";
export const publicPhone: string = "(619) 555-0147";
export const mapAddress: string = "2871 Juniper Street, San Diego, CA, 92104, US";
export const openingSchedule: string = "Tu-We 08:00–17:00; Th 08:00–19:00; Fr 08:00–17:00; Sa 08:00–15:00";

const parsedHours: ParlourHours[] = parseOpeningHours(openingSchedule).map((entry) =>
  entry.day === 'Thursday' && entry.opens === '08:00' && entry.closes === '19:00'
    ? { ...entry, note: 'late tubs' }
    : entry,
);

/** Convert a display phone number into a clean tel: URI value. */
export function formatTelHref(phone: string): string {
  const trimmed = phone.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('+')) return `+${trimmed.slice(1).replace(/\D/g, '')}`;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  return digits;
}

export const business: Business = {
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  hours: parsedHours,
  lastDropOffNote: 'Last drop-off is two hours before closing.',
  enquiries: {
    title: 'Send an appointment enquiry',
    introduction:
      "Tell us about your dog and when you'd like to come in. This is an enquiry, not a booking: we'll reply by email to offer a time, and your appointment is confirmed only when we do.",
    usefulToInclude: [
      "Your dog's name, breed or mix, and rough weight",
      'The package you’re thinking of, or "not sure"',
      'A few days and times that suit you',
      'Anything we should know: matting, nerves, health or age',
      'For puppies, their age and when vaccinations started',
    ],
  },
};
