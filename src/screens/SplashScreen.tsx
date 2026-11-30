import { useEffect } from "react";
import { images } from "@/lib/images";
import { CONTACT } from "@/lib/mock-data";

export function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2500);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-navy">
      <img
        src={images.heroHangar}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/80 to-navy" />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-8 safe-top safe-bottom">
        <img
          src={images.logoWhite}
          alt="Brioso Detail LLC"
          className="anim-splash-logo h-auto w-[300px] max-w-[86%]"
        />
        <div className="anim-splash-line mt-5 h-px w-24 origin-center bg-white/80" />
        <p className="anim-splash-tag mt-4 text-center text-[15px] font-medium tracking-wide text-white/90">
          {CONTACT.tagline}
        </p>
      </div>
    </div>
  );
}
