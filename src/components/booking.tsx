import { createContext, useContext, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { CTA_TEXT } from "@/lib/site-content";
import { BookingCalendar } from "@/components/booking-calendar";

const BookingContext = createContext<(() => void) | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <BookingContext.Provider value={() => setOpen(true)}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-xl max-h-[90dvh] overflow-y-auto rounded-lg">
          {open && <BookingCalendar />}
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}

export function BookingButton({ className = "" }: { className?: string }) {
  const open = useContext(BookingContext);
  return <Button onClick={open} variant="booking" size="booking" className={`whitespace-normal ${className}`}>{CTA_TEXT}</Button>;
}