import { describe, it, expect } from 'vitest';
import { bookingSchema, settingsSchema, istDay, timeLabel } from '@/lib/booking-schema';
describe('Free-call booking rules',()=>{
 it('requires full name',()=>{expect(bookingSchema.safeParse({slot:'2026-11-10T04:30:00Z',fullName:' ',email:'visitor@example.com',phone:'9322380133'}).success).toBe(false);});
 it('requires valid email',()=>{expect(bookingSchema.safeParse({slot:'2026-11-10T04:30:00Z',fullName:'Visitor',email:'invalid',phone:'9322380133'}).success).toBe(false);});
 it('requires phone number',()=>{expect(bookingSchema.safeParse({slot:'2026-11-10T04:30:00Z',fullName:'Visitor',email:'visitor@example.com',phone:''}).success).toBe(false);});
 it('interprets dates in Asia/Kolkata across UTC midnight',()=>{expect(istDay('2026-11-10T20:00:00Z')).toBe('2026-11-11');expect(timeLabel('2026-11-10T04:30:00Z')).toMatch(/10:00/);});
 it('rejects working periods ending before they begin',()=>{expect(settingsSchema.safeParse({duration:30,gap:10,enabled:true,windows:[{day:1,start:600,end:540}]}).success).toBe(false);});
});