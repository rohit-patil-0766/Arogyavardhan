import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database } from '@/integrations/supabase/types';
import { bookingSchema, settingsSchema } from './booking-schema';

export const getSlots = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
  .handler(async ({ data }) => {
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    const url = process.env['SUPABASE_URL'];
    if (!key || !url) throw new Error('Calendar is temporarily unavailable.');
    const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const h = new Headers(init?.headers); if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization'); h.set('apikey',key); return fetch(input,{...init,headers:h}); } } });
    const result = await client.rpc('available_call_slots', { from_date: data.from, to_date: data.to });
    if (result.error) throw new Error('Could not load availability. Please retry.');
    return result.data ?? [];
  });

export const confirmBooking = createServerFn({ method: 'POST' }).inputValidator(bookingSchema)
  .handler(async ({ data }) => {
    // Anonymous visitors may create only a validated booking via this narrow RPC;
    // the database rechecks availability under a transaction lock and returns no other visitor data.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const result = await supabaseAdmin.rpc('confirm_call_booking', { slot: data.slot, visitor_name: data.fullName, visitor_email: data.email, visitor_phone: data.phone });
    if (result.error) throw new Error('Booking could not be saved. Please try again.');
    return z.object({ ok: z.boolean(), conflict: z.boolean().optional(), id: z.string().optional(), starts_at: z.string().optional(), ends_at: z.string().optional() }).parse(result.data);
  });

export const getOwnerBookingData = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: owner, error } = await context.supabase.rpc('is_booking_owner');
  if (error || !owner) return { authorized: false as const };
  const [settings, blocks, bookings, profile] = await Promise.all([
    context.supabase.from('booking_settings').select('*').eq('id',1).maybeSingle(),
    context.supabase.from('booking_blocks').select('*').order('starts_at'),
    context.supabase.from('call_bookings').select('id,starts_at,ends_at,full_name,email,phone').gte('starts_at',new Date().toISOString()).order('starts_at').limit(500),
    context.supabase.from('profiles').select('*').eq('id',context.userId).maybeSingle(),
  ]);
  if (settings.error || blocks.error || bookings.error || profile.error) throw new Error('Could not load owner appointments.');
  return { authorized: true as const, settings: settings.data, blocks: blocks.data ?? [], bookings: bookings.data ?? [], profile: profile.data };
});

export const saveSettings = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(settingsSchema).handler(async ({ context, data }) => {
  const { data: owner } = await context.supabase.rpc('is_booking_owner');
  if (!owner) throw new Error('Owner access required.');
  const { error } = await context.supabase.from('booking_settings').upsert({id:1,...data});
  if (error) throw new Error('Could not save working hours.');
  return { ok: true };
});
export const addBlock = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(z.object({ starts_at: z.string().datetime({offset:true}), ends_at: z.string().datetime({offset:true}) }).refine(d => d.ends_at > d.starts_at))
  .handler(async ({context,data}) => { const { data: owner } = await context.supabase.rpc('is_booking_owner'); if (!owner) throw new Error('Owner access required.'); const {error} = await context.supabase.from('booking_blocks').insert(data); if(error) throw new Error('Could not block this time.'); return {ok:true}; });
export const removeBlock = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.string().uuid()).handler(async ({context,data}) => { const {data:owner} = await context.supabase.rpc('is_booking_owner'); if(!owner) throw new Error('Owner access required.'); const {error} = await context.supabase.from('booking_blocks').delete().eq('id',data); if(error) throw new Error('Could not remove block.'); return {ok:true}; });
export const saveOwnerProfile = createServerFn({ method:'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.string().trim().max(100)).handler(async ({context,data}) => { const {error} = await context.supabase.from('profiles').update({display_name:data}).eq('id',context.userId); if(error) throw new Error('Could not save profile.'); return {ok:true}; });