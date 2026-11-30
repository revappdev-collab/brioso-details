import { useRef, useState } from "react";
import { ArrowCTA, PageControl, ScreenContainer } from "@/components/native";
import { onboardingSlides } from "@/lib/mock-data";

export function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const last = index === onboardingSlides.length - 1;
  const slide = onboardingSlides[index];

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(onboardingSlides.length - 1, i));
    setIndex(next);
    const el = scroller.current;
    if (el) {
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }
  };

  return (
    <ScreenContainer scroll={false} bottomPad={false} className="bg-navy">
      <div className="relative h-full min-h-0 overflow-hidden">
        {/* Full-screen swipeable imagery */}
        <div
          ref={scroller}
          className="no-scrollbar absolute inset-0 flex snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
            if (i !== index) setIndex(i);
          }}
        >
          {onboardingSlides.map((s, i) => (
            <div key={i} className="relative h-full w-full shrink-0 snap-center">
              <img src={s.image} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        {/* Readability overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/55 via-transparent to-navy/85" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-navy via-navy/75 to-transparent" />

        {/* Skip */}
        <div className="absolute right-2 top-[max(12px,env(safe-area-inset-top))] z-20">
          <button
            type="button"
            onClick={onComplete}
            className="pressable flex h-11 items-center px-3 text-[17px] font-semibold text-white"
          >
            Skip
          </button>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-10">
          <PageControl count={onboardingSlides.length} index={index} light />
          <h1 className="mt-5 text-[28px] uppercase leading-[1.15] tracking-tight text-white drop-shadow-sm">
            <span className="font-light">{slide.titleLight} </span>
            <span className="font-bold">{slide.titleBold}</span>
          </h1>
          <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-white/85">
            {slide.body}
          </p>
          <div className="mt-7">
            <ArrowCTA
              full
              onClick={() => {
                if (last) onComplete();
                else goTo(index + 1);
              }}
            >
              {last ? "Get Started" : "Next"}
            </ArrowCTA>
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}
