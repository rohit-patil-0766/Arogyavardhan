import { describe, expect, it } from "vitest";
import { BOOKING_URL, getBookingUrl } from "@/lib/site-content";

describe("Hosted booking configuration", () => {
  it("does not offer appointments when no scheduling service is configured", () => {
    expect(getBookingUrl(BOOKING_URL)).toBeUndefined();
  });
  it("sets Calendly scheduling to Asia/Kolkata", () => {
    expect(new URL(getBookingUrl("https://calendly.com/coach/free-call") ?? "https://invalid.test").searchParams.get("timezone")).toBe("Asia/Kolkata");
  });
  it("sets Google appointment scheduling to Asia/Kolkata", () => {
    expect(new URL(getBookingUrl("https://calendar.google.com/calendar/appointments/schedules/example") ?? "https://invalid.test").searchParams.get("ctz")).toBe("Asia/Kolkata");
  });
  it("rejects unrelated or insecure links rather than presenting fake booking", () => {
    expect(getBookingUrl("https://example.com/fake-calendar")).toBeUndefined();
    expect(getBookingUrl("http://calendly.com/coach/free-call")).toBeUndefined();
  });
});