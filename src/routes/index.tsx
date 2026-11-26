import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, UserRound } from "lucide-react";
import { CTA_URL, COACH_PHOTO, STATS, TESTIMONIALS } from "@/lib/site-content";
import { BookingButton, BookingProvider } from "@/components/booking";
import { IntroductionVideo } from "@/components/introduction-video";
import logo from "@/assets/arogyavardhan-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Book a Free Wellness Call with Harshwardhan Limaye — Arogyavardhan" },
      { name: "description", content: "Feel fitter and more energetic without extreme diets. Book a free call with coach Harshwardhan Limaye." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Book a Free Wellness Call with Harshwardhan Limaye" },
      { property: "og:description", content: "Feel fitter and more energetic without extreme diets. Book a free call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Cta({ className = "" }: { className?: string }) {
  return (
    <div className={`mt-10 text-center ${className}`}>
      <BookingButton className="w-full max-w-md text-base sm:text-lg" />
    </div>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-center text-3xl leading-tight sm:text-5xl">{children}</h2>
);

const expect = [
  "We look at **your goals** and your current routine.",
  "We find **what's really holding you back**.",
  "You get **simple fixes** for food, movement and sleep.",
  "We build a plan that **fits your daily life**.",
  "You leave with **clear next steps** — no pressure.",
];

function Bold({ text }: { text: string }) {
  return <>{text.split("**").map((p, i) => (i % 2 ? <strong key={i} className="text-foreground">{p}</strong> : p))}</>;
}

function Index() {
  return (
    <BookingProvider><div className="min-h-screen pb-24 text-lg md:pb-0">
      {/* Hero */}
      <section className="bg-brown-gradient px-5 pb-20 pt-14 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <img src={logo.url} alt="Arogyavardhan" className="mx-auto mb-4 h-24 w-auto object-contain" />
          <p className="mb-6 text-sm uppercase tracking-widest text-muted-foreground">Arogyavardhan · Coach Harshwardhan Limaye</p>
          <h1 className="text-4xl leading-[1.12] tracking-tight sm:text-6xl">
            <span className="text-muted-foreground">Still tired? Still stuck?</span>
            <span className="mt-3 block text-accent sm:mt-5">Let's change that.</span>
          </h1>
          <p className="mt-6 text-xl text-muted-foreground sm:text-2xl">
            Turn <strong className="text-foreground">run-down days</strong> into <strong className="text-foreground">strong, healthy and confident ones</strong>.
          </p>
          <p className="mt-4 text-muted-foreground">Even if you're busy and have never stuck to a plan before.</p>
          <IntroductionVideo />
          <Cta />
        </div>
      </section>

      {/* Proof */}
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.caption} className="rounded-2xl border border-border bg-card p-8 text-center">
              <p className="font-display text-5xl">{s.value}</p>
              <p className="mt-2 text-muted-foreground">{s.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brown-deep px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <H2>They transformed their health. You can too.</H2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {(TESTIMONIALS.length ? TESTIMONIALS : [1, 2, 3].map((n) => ({ name: `Client ${n}`, text: "Placeholder — genuine client story to be added.", photo: "" }))).map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-background p-7">
                <div className="flex items-center gap-3">
                  {t.photo ? (
                    <img src={t.photo} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-card"><UserRound className="h-6 w-6 text-muted-foreground" /></span>
                  )}
                  <p className="font-semibold">{t.name}</p>
                </div>
                <p className="mt-4 text-muted-foreground">“{t.text}”</p>
              </div>
            ))}
          </div>
          <Cta />
        </div>
      </section>

      {/* What to expect */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <H2>What you can expect in your FREE call</H2>
          <ol className="mt-12 space-y-5">
            {expect.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="font-display text-2xl">{i + 1}</span>
                <span className="pt-0.5 text-muted-foreground"><Bold text={s} /></span>
              </li>
            ))}
          </ol>
          <Cta />
        </div>
      </section>

      {/* Mentor */}
      <section className="bg-brown-deep px-5 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="aspect-[3/4] overflow-hidden rounded-3xl border border-border bg-card">
            {COACH_PHOTO ? (
              <img src={COACH_PHOTO} alt="Harshwardhan Limaye" loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
                <UserRound className="h-20 w-20" />
                <p className="text-sm">Coach photo coming soon</p>
              </div>
            )}
          </div>
          <div className="space-y-4 text-muted-foreground">
            <h2 className="text-3xl leading-tight text-foreground sm:text-4xl">Meet your mentor, Harshwardhan Limaye</h2>
            <p>My approach starts with a simple belief: <strong className="text-foreground">temporary trends aren't lasting health</strong>.</p>
            <p>Instead of another quick fix, I focus on <strong className="text-foreground">understanding your habits</strong> and making informed choices.</p>
            <p>Today, through Arogyavardhan, I help people <strong className="text-foreground">build a lifestyle they can actually sustain</strong>.</p>
            <p>Simple fitness. Practical food. Real routines.</p>
          </div>
        </div>
        <Cta />
      </section>

      {/* Final CTA */}
      <section className="bg-brown-gradient px-5 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <H2>Your Healthier, More Balanced Life Starts With One Conversation.</H2>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">Take the first step toward better habits, improved well-being, and a healthier lifestyle. Book a call with Harshwardhan Limaye to explore the right next steps for you.</p>
        </div>
        <Cta />
      </section>

      <footer className="px-5 py-8 text-center text-xs text-muted-foreground">
        <img src={logo.url} alt="Arogyavardhan" loading="lazy" className="mx-auto mb-5 h-20 w-auto object-contain" />
        <p>Disclaimer: Results vary from person to person. This guidance does not replace medical advice.</p>
        <p className="mt-1">© {new Date().getFullYear()} Arogyavardhan</p>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
        <BookingButton className="w-full text-sm" />
      </div>

      {/* Floating WhatsApp */}
      <a href={CTA_URL} aria-disabled={!CTA_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow md:bottom-6">
        <MessageCircle className="h-7 w-7" />
      </a>
    </div></BookingProvider>
  );
}