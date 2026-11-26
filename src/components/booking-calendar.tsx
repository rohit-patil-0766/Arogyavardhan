import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, CheckCircle2, RefreshCw, Clock3 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { getSlots, confirmBooking } from '@/lib/booking.functions';
import { bookingSchema, dateKey, istDay, timeLabel, appointmentLabel, CONFLICT_MESSAGE, type Slot } from '@/lib/booking-schema';

export function BookingCalendar() {
  const [month,setMonth] = useState(() => new Date());
  const [day,setDay] = useState<Date>();
  const [slot,setSlot] = useState<Slot>();
  const [step,setStep] = useState<'calendar'|'details'|'summary'|'confirmed'>('calendar');
  const [details,setDetails] = useState({fullName:'',email:'',phone:''});
  const [error,setError] = useState('');
  const [saving,setSaving] = useState(false);
  const [reference,setReference] = useState('');
  const fetchSlots = useServerFn(getSlots);
  const book = useServerFn(confirmBooking);
  const from = dateKey(new Date(month.getFullYear(),month.getMonth(),1));
  const to = dateKey(new Date(month.getFullYear(),month.getMonth()+1,0));
  const availability = useQuery({queryKey:['call-slots',from,to],queryFn:()=>fetchSlots({data:{from,to}}),staleTime:0,refetchOnWindowFocus:true});
  const slots = availability.data ?? [];
  const days = new Set(slots.map(s => istDay(s.starts_at)));
  const selectedSlots = day ? slots.filter(s=>istDay(s.starts_at)===dateKey(day)) : [];
  const summary = slot ? <div className="space-y-2 border-y border-border py-4 text-sm"><p className="font-semibold">Free wellness call · Harshwardhan Limaye</p><p>{appointmentLabel(slot.starts_at)}</p><p>{timeLabel(slot.starts_at)} – {timeLabel(slot.ends_at)} · IST</p></div> : null;
  return <>
    <DialogTitle className="pr-6 text-xl">{step==='confirmed'?'Appointment confirmed':'Book your free call'}</DialogTitle>
    <DialogDescription>{step==='calendar'?'Select a date and time · Asia/Kolkata (IST)':step==='confirmed'?'Your appointment has been saved.':'Free wellness call · Asia/Kolkata (IST)'}</DialogDescription>
    {step==='calendar' && <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
      <Calendar mode="single" month={month} onMonthChange={m=>{setMonth(m);setDay(undefined);setSlot(undefined);setError('');}} selected={day} onSelect={d=>{setDay(d);setSlot(undefined);setError('');}} disabled={d=>!days.has(dateKey(d))} startMonth={new Date()} endMonth={new Date(new Date().getFullYear(),new Date().getMonth()+2,0)} className="w-full rounded-md p-0 [--cell-size:2.25rem]" classNames={{root:'w-full',month:'w-full flex flex-col gap-4'}} />
      <div className="min-w-0 border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold"><Clock3 className="size-4 text-primary"/>{day ? day.toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : 'Available times'}</p>
        {availability.isPending ? <p role="status" className="text-sm text-muted-foreground">Loading availability…</p> : availability.isError ? <><p role="alert" className="text-sm text-destructive">Could not load availability.</p><Button variant="outline" className="mt-3" onClick={()=>availability.refetch()}><RefreshCw/>Retry</Button></> : !slots.length ? <p className="text-sm text-muted-foreground">No available appointments this month.</p> : !day ? <p className="text-sm text-muted-foreground">Choose an available date.</p> : <div className="grid max-h-64 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-1">{selectedSlots.map(s=><Button key={s.starts_at} variant="outline" onClick={()=>{setSlot(s);setStep('details');}}>{timeLabel(s.starts_at)}</Button>)}{!selectedSlots.length && <p className="col-span-full text-sm text-muted-foreground">No remaining times on this date.</p>}</div>}
      </div>
    </div>}
    {step==='details' && <form className="space-y-4" onSubmit={e=>{e.preventDefault();const result=bookingSchema.safeParse({slot:slot?.starts_at,...details});if(!result.success){setError(result.error.issues[0]?.message ?? 'Check your details.');return;}setError('');setStep('summary');}}>
      {summary}
      {(['fullName','email','phone'] as const).map(key=><div key={key} className="space-y-2"><Label htmlFor={`booking-${key}`}>{key==='fullName'?'Full name':key==='email'?'Email address':'Phone number'}</Label><Input id={`booking-${key}`} type={key==='email'?'email':key==='phone'?'tel':'text'} autoComplete={key==='fullName'?'name':key==='email'?'email':'tel'} required maxLength={key==='fullName'?100:key==='email'?255:25} value={details[key]} onChange={e=>setDetails({...details,[key]:e.target.value})}/></div>)}
      <div className="flex justify-between gap-2"><Button type="button" variant="ghost" onClick={()=>setStep('calendar')}><ArrowLeft/>Back</Button><Button type="submit">Review booking</Button></div>
    </form>}
    {step==='summary' && <div className="space-y-4">{summary}<div className="break-words text-sm"><p>{details.fullName}</p><p>{details.email}</p><p>{details.phone}</p></div><div className="flex justify-between gap-2"><Button variant="ghost" disabled={saving} onClick={()=>setStep('details')}><ArrowLeft/>Edit</Button><Button disabled={saving} onClick={async()=>{if(!slot)return;setSaving(true);setError('');try{const result=await book({data:{slot:slot.starts_at,...details}});if(!result.ok){setError(CONFLICT_MESSAGE);setSlot(undefined);setStep('calendar');await availability.refetch();}else{setReference(result.id ?? '');setStep('confirmed');}}catch{setError('Booking could not be saved. Please try again.');}finally{setSaving(false);}}}>{saving?'Confirming…':'Confirm Booking'}</Button></div></div>}
    {step==='confirmed' && <div className="space-y-4"><CheckCircle2 className="size-10 text-primary"/>{summary}<p className="text-sm">Thank you, {details.fullName}.</p><p className="break-all text-xs text-muted-foreground">Booking reference: {reference}</p></div>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </>;
}