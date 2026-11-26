// Edit this file to replace media, links and contact details.
// Leave a value as "" until the real one is confirmed.

import coachPhotoAsset from "@/assets/harshwardhan_limaye.jpeg.asset.json";

// WhatsApp number in international format, digits only (e.g. "919876543210").
export const WHATSAPP_NUMBER = "919322380133";
export const WHATSAPP_TEXT = "Hi, I want to book a free call";
export const CTA_URL = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}` : undefined;
export const CTA_TEXT = "BOOK A FREE CALL NOW";

// Supply a real Calendly or Google Calendar appointment scheduling URL.
export const BOOKING_URL = "";
export const BOOKING_TIME_ZONE = "Asia/Kolkata";

// Supply the real introduction video file URL; no substitute footage.
export const INTRO_VIDEO_URL = "";

export function getBookingUrl(value: string): string | undefined {
  if (!value.trim()) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return undefined;
    if (url.hostname === "calendly.com") {
      url.searchParams.set("timezone", BOOKING_TIME_ZONE);
      return url.toString();
    }
    if (url.hostname === "calendar.google.com" && url.pathname.startsWith("/calendar/appointments/")) {
      url.searchParams.set("ctz", BOOKING_TIME_ZONE);
      return url.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

// Coach portrait: the real photograph supplied by the owner.
export const COACH_PHOTO = coachPhotoAsset.url;

// Proof stats — placeholders until real numbers are confirmed.
export const STATS = [
  { value: "[X]%", caption: "of clients reach their goal" },
  { value: "[X]+", caption: "years of coaching experience" },
  { value: "[X]+", caption: "people guided to better health" },
];

export type Testimonial = { name: string; text: string; photo?: string };
export const TESTIMONIALS: Testimonial[] = [];
