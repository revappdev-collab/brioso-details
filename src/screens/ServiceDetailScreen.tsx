import { useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  AppHeader,
  ArrowCTA,
  Chip,
  StickyActionBar,
} from "@/components/native";
import { images } from "@/lib/images";
import { AIRPORTS, serviceById, services } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const PROCESS = [
  {
    title: "Preparation",
    body: "Surface assessment, workspace setup, and aviation-approved product selection for your aircraft.",
  },
  {
    title: "Precision",
    body: "Methodical detailing across every specified surface — cabin, exterior, leather, carpet, or brightwork.",
  },
  {
    title: "Protection",
    body: "Conditioners, sealants, and final presentation checks so the finish lasts after we leave.",
  },
];

export function ServiceDetailScreen() {
  const { current, pop, push } = useNav();
  const { resetDraft, user, isGuest } = useApp();
  const service = serviceById(current?.params?.id ?? "");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrollY, setScrollY] = useState(0);

  if (!service) {
    return (
      <div className="flex h-full flex-col bg-[#F7F8FB]">
        <AppHeader title="Service" onBack={pop} backLabel="Services" />
        <p className="px-4 pt-8 text-[15px] text-muted-foreground">Service not found.</p>
      </div>
    );
  }

  const related = services.filter((s) => s.id !== service.id).slice(0, 3);
  const parallax = Math.min(48, scrollY * 0.35);
  const scrolled = scrollY > 180;

  const start = () => {
    if (isGuest || !user) {
      push("login");
      return;
    }
    resetDraft({ serviceIds: [service.id] });
    push("booking-flow");
  };

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col bg-[#F7F8FB]">
      <div
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden pb-[120px]"
        onScroll={(e) => setScrollY((e.target as HTMLDivElement).scrollTop)}
      >
        {/* Hero */}
        <div className="relative h-[340px] overflow-hidden">
          <img
            src={service.image}
            alt=""
            className="absolute inset-x-0 top-0 h-[390px] w-full object-cover"
            style={{ transform: `translateY(${-parallax}px)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-navy/25" />
          <div className="absolute inset-x-0 top-0 z-20">
            <AppHeader
              onBack={pop}
              backLabel="Services"
              transparent={!scrolled}
              light={!scrolled}
              hairline={scrolled}
              title={scrolled ? service.title : undefined}
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 px-4 pb-6">
            <Chip className="bg-white/15 text-white">Service</Chip>
            <h1 className="mt-3 text-[30px] font-bold leading-[1.1] tracking-tight text-white">
              {service.title}
            </h1>
            <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-white/80">
              {service.short}
            </p>
          </div>
        </div>

        {/* Meta strip */}
        <div className="grid grid-cols-3 gap-2 px-4 pt-4">
          {[
            { icon: Clock, label: "Duration", value: service.duration },
            { icon: ShieldCheck, label: "Standard", value: "Aviation-grade" },
            { icon: Sparkles, label: "Finish", value: "Quote-based" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-[16px] border border-hairline bg-white px-3 py-3 text-center"
            >
              <m.icon size={18} className="mx-auto text-primary" />
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-foreground">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-7 px-4 pt-6">
          {/* Overview */}
          <section>
            <h2 className="text-[20px] font-semibold tracking-tight text-foreground">Overview</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-foreground/85">{service.lead}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Best for: <span className="font-medium text-foreground">{service.bestFor}</span>
            </p>
          </section>

          {/* Included */}
          <section className="rounded-[20px] border border-hairline bg-white p-4">
            <h2 className="text-[18px] font-semibold tracking-tight">What&apos;s included</h2>
            <ul className="mt-4 space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-[15px] leading-snug text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Products */}
          <section>
            <h2 className="text-[18px] font-semibold tracking-tight">Products we use</h2>
            <p className="mt-1 text-[14px] text-muted-foreground">
              Aviation-approved chemistry selected for high-value aircraft finishes.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.products.map((p) => (
                <span
                  key={p}
                  className="inline-flex rounded-full border border-hairline bg-white px-3 py-1.5 text-[12px] font-semibold text-brand"
                >
                  {p}
                </span>
              ))}
            </div>
          </section>

          {/* Process */}
          <section className="overflow-hidden rounded-[20px] bg-navy p-5 text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Workmanship
            </p>
            <h2 className="mt-2 text-[22px] font-semibold leading-tight">
              Our three-step standard
            </h2>
            <div className="mt-5 space-y-4">
              {PROCESS.map((step, i) => (
                <div key={step.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[16px] font-semibold">{step.title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-white/70">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Airports */}
          <section>
            <h2 className="text-[18px] font-semibold tracking-tight">Available at</h2>
            <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
              {AIRPORTS.map((a) => (
                <div
                  key={a.code}
                  className="flex min-w-[120px] flex-col overflow-hidden rounded-[16px] border border-hairline bg-white"
                >
                  <img src={a.image} alt="" className="h-16 w-full object-cover" />
                  <div className="px-3 py-2">
                    <p className="text-[14px] font-semibold">{a.code}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{a.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section>
            <h2 className="text-[18px] font-semibold tracking-tight">Gallery</h2>
            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
              {[service.image, images.workmanship, images.about2].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-36 w-[72%] shrink-0 rounded-[18px] object-cover"
                />
              ))}
            </div>
          </section>

          {/* Trust */}
          <section className="grid grid-cols-2 gap-2">
            {[
              { t: "Precision", d: "Surface-by-surface care" },
              { t: "Safety", d: "Aviation-approved products" },
              { t: "Luxury", d: "Cabin-ready presentation" },
              { t: "Protection", d: "Lasting finish quality" },
            ].map((item) => (
              <div key={item.t} className="rounded-[16px] border border-hairline bg-white p-3.5">
                <div className="flex items-center gap-1.5 text-primary">
                  <Star size={14} fill="currentColor" />
                  <p className="text-[14px] font-semibold text-foreground">{item.t}</p>
                </div>
                <p className="mt-1 text-[12px] text-muted-foreground">{item.d}</p>
              </div>
            ))}
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-[18px] font-semibold tracking-tight">FAQ</h2>
            <div className="mt-3 overflow-hidden rounded-[18px] border border-hairline bg-white">
              {service.faq.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className={cn(i > 0 && "border-t-[0.5px] border-hairline")}>
                    <button
                      type="button"
                      className="pressable flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      <span className="text-[15px] font-medium">{f.q}</span>
                      <ChevronDown
                        size={18}
                        className={cn(
                          "shrink-0 text-muted-foreground transition-transform",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                    {open && (
                      <p className="px-4 pb-4 text-[14px] leading-relaxed text-muted-foreground">
                        {f.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Related */}
          <section className="pb-2">
            <h2 className="text-[18px] font-semibold tracking-tight">Related services</h2>
            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
              {related.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => push("service-detail", { id: s.id })}
                  className="pressable w-[150px] shrink-0 overflow-hidden rounded-[16px] border border-hairline bg-white text-left"
                >
                  <img src={s.image} alt="" className="h-24 w-full object-cover" />
                  <p className="p-3 text-[13px] font-semibold leading-snug">{s.title}</p>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      <StickyActionBar>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium text-muted-foreground">Request quote</p>
            <p className="truncate text-[15px] font-semibold">{service.duration}</p>
          </div>
          <ArrowCTA onClick={start}>Get Started</ArrowCTA>
        </div>
      </StickyActionBar>
    </div>
  );
}
