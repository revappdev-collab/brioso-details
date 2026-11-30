import {
  Bell,
  CalendarDays,
  ChevronRight,
  Phone,
  Plane,
} from "lucide-react";
import {
  ArrowCTA,
  Avatar,
  Card,
  Chip,
  IconBadge,
  ScreenContainer,
  StatusBadge,
} from "@/components/native";
import { images } from "@/lib/images";
import {
  AIRPORTS,
  CONTACT,
  greetingForNow,
  services,
} from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";

export function HomeScreen({ tabBar }: { tabBar?: boolean }) {
  const { user, isGuest, bookings, notifications, resetDraft } = useApp();
  const { push, setTab } = useNav();
  const unread = notifications.some((n) => !n.read);
  const upcoming = bookings.find((b) =>
    ["Pending", "Confirmed", "In Progress"].includes(b.status),
  );
  const featured = services.slice(0, 4);

  const startBooking = () => {
    if (isGuest || !user) {
      push("login");
      return;
    }
    resetDraft();
    push("booking-flow");
  };

  return (
    <ScreenContainer tabBar={tabBar} bottomPad className="bg-[#F7F8FB]">
      {/* Header */}
      <div className="safe-top bg-[#F7F8FB] px-4 pb-3 pt-3">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-medium text-muted-foreground">
              {greetingForNow(user?.name ?? (isGuest ? "Guest" : undefined))}
            </p>
            <h1 className="mt-0.5 truncate text-[22px] font-semibold tracking-tight text-foreground">
              Brioso Detail
            </h1>
          </div>
          <button
            type="button"
            aria-label="Notifications"
            className="pressable relative flex h-11 w-11 items-center justify-center rounded-full bg-white"
            onClick={() => push("notifications")}
          >
            <Bell size={20} className="text-foreground" />
            {unread && (
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent" />
            )}
          </button>
          <button
            type="button"
            aria-label="Profile"
            className="pressable flex h-11 w-11 items-center justify-center"
            onClick={() => setTab("profile")}
          >
            <Avatar name={user?.name ?? "Guest"} size={40} />
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="px-4 pt-1">
        <div className="relative overflow-hidden rounded-[22px]">
          <img src={images.heroHangar} alt="" className="h-[240px] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/10" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <Chip className="bg-white/15 text-white">Private Aviation</Chip>
            <h2 className="mt-3 text-[24px] uppercase leading-[1.15] text-white">
              <span className="font-light">Perfection in </span>
              <span className="font-bold">every detail.</span>
            </h2>
            <div className="mt-5">
              <ArrowCTA onClick={startBooking}>Book Appointment</ArrowCTA>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions — 3 only */}
      <section className="mt-6 px-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Book", icon: CalendarDays, onClick: startBooking },
            { label: "Bookings", icon: Plane, onClick: () => setTab("bookings") },
            {
              label: "Call",
              icon: Phone,
              onClick: () => {
                window.location.href = CONTACT.phoneHref;
              },
            },
          ].map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className="pressable flex flex-col items-center gap-2.5 rounded-[18px] bg-white px-2 py-4"
            >
              <IconBadge size={44}>
                <a.icon size={20} strokeWidth={2.2} />
              </IconBadge>
              <span className="text-[13px] font-semibold text-foreground">{a.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Upcoming */}
      <section className="mt-8 px-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[17px] font-semibold text-foreground">Upcoming</h3>
          <button
            type="button"
            className="pressable flex h-11 items-center text-[14px] font-semibold text-primary"
            onClick={() => setTab("bookings")}
          >
            See all
          </button>
        </div>
        {upcoming ? (
          <Card
            className="border-0 bg-white p-4 shadow-[0_8px_24px_rgba(2,10,20,0.04)]"
            onClick={() => push("booking-detail", { id: upcoming.id })}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[16px] font-semibold">
                  {upcoming.packageId
                    ? "Package detail"
                    : services.find((s) => s.id === upcoming.serviceIds[0])?.title ?? "Detail"}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">{upcoming.aircraftLabel}</p>
                <p className="mt-2 text-[13px] font-medium text-foreground/80">
                  {upcoming.date} · {upcoming.timeSlot} · {upcoming.airport}
                </p>
              </div>
              <StatusBadge status={upcoming.status} />
            </div>
          </Card>
        ) : (
          <Card className="border-0 bg-white p-5 shadow-[0_8px_24px_rgba(2,10,20,0.04)]">
            <p className="text-[15px] text-muted-foreground">No upcoming appointments.</p>
            <button
              type="button"
              className="pressable mt-3 text-[15px] font-semibold text-primary"
              onClick={startBooking}
            >
              Schedule one
            </button>
          </Card>
        )}
      </section>

      {/* Services — compact */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between px-4">
          <h3 className="text-[17px] font-semibold text-foreground">Services</h3>
          <button
            type="button"
            className="pressable flex h-11 items-center text-[14px] font-semibold text-primary"
            onClick={() => setTab("services")}
          >
            View all
          </button>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
          {featured.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => push("service-detail", { id: s.id })}
              className="pressable w-[168px] shrink-0 overflow-hidden rounded-[18px] bg-white text-left shadow-[0_8px_24px_rgba(2,10,20,0.04)]"
            >
              <img src={s.image} alt="" className="h-[110px] w-full object-cover" />
              <div className="p-3">
                <p className="line-clamp-2 text-[14px] font-semibold leading-snug">{s.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Airports — compact row */}
      <section className="mt-8 px-4">
        <h3 className="mb-3 text-[17px] font-semibold text-foreground">Airports</h3>
        <div className="space-y-2">
          {AIRPORTS.map((a) => (
            <button
              key={a.code}
              type="button"
              className="pressable flex min-h-[64px] w-full items-center gap-3 rounded-[16px] bg-white px-3 text-left shadow-[0_4px_16px_rgba(2,10,20,0.03)]"
              onClick={() => push("contact")}
            >
              <img src={a.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold">{a.code}</p>
                <p className="truncate text-[12px] text-muted-foreground">{a.name}</p>
              </div>
              <ChevronRight size={18} className="text-muted-foreground/50" />
            </button>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mt-8 px-4 pb-8">
        <div className="relative overflow-hidden rounded-[22px]">
          <img src={images.ctaHangar} alt="" className="h-[168px] w-full object-cover" />
          <div className="absolute inset-0 bg-navy/65" />
          <div className="absolute inset-0 flex flex-col justify-end p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
              Ready when you are
            </p>
            <h2 className="mt-1 text-[20px] font-semibold text-white">Need a quote?</h2>
            <button
              type="button"
              className="pressable mt-4 inline-flex h-11 items-center self-start rounded-full bg-white px-5 text-[15px] font-semibold text-primary"
              onClick={() => push("contact")}
            >
              Contact Us
            </button>
          </div>
        </div>
        <p className="mt-6 text-center text-[11px] text-muted-foreground">{CONTACT.copyright}</p>
      </section>
    </ScreenContainer>
  );
}
