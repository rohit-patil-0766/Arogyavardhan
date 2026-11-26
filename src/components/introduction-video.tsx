import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/arogyavardhan-logo.png.asset.json";
import { INTRO_VIDEO_URL } from "@/lib/site-content";

export function IntroductionVideo() {
  return (
    <div className="mx-auto mt-10 aspect-video w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-secondary">
      {INTRO_VIDEO_URL ? (
        <video controls playsInline preload="none" poster={logo.url} className="h-full w-full object-contain" aria-label="Arogyavardhan introduction video">
          <source src={INTRO_VIDEO_URL} />
          Your browser does not support video playback.
        </video>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4">
          <img src={logo.url} alt="Arogyavardhan" className="h-20 w-auto object-contain sm:h-28" />
          <Button disabled size="icon" className="h-12 w-12 rounded-full" aria-label="Introduction video coming soon"><Play /></Button>
          <p className="text-sm text-muted-foreground">Arogyavardhan introduction · Coming soon</p>
        </div>
      )}
    </div>
  );
}