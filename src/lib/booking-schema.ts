import { z } from 'zod';

export const CONFLICT_MESSAGE = 'Sorry, this time slot has just been booked. Please select another available time.';
export const bookingSchema = z.object({
  slot: z.string().datetime({ offset: true }),
  fullName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,25}$/, 'Enter a valid phone number'),
});
export const settingsSchema = z.object({
  duration: z.number().int().min(10).max(180), gap: z.number().int().min(0).max(120), enabled: z.boolean(),
  windows: z.array(z.object({ day: z.number().int().min(0).max(6), start: z.number().int().min(0).max(1439), end: z.number().int().min(1).max(1440) }).refine(w => w.end > w.start, 'End must follow start')).max(21),
});
export type BookingSettings = z.infer<typeof settingsSchema>;
export type Slot = { starts_at: string; ends_at: string };
export const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
export const istDay = (iso: string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
export const timeLabel = (iso: string) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
export const appointmentLabel = (iso: string) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));