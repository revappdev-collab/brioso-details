import { useMemo, useState } from "react";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Search,
} from "lucide-react";
import {
  AppHeader,
  ArrowCTA,
  Button,
  Card,
  CheckboxRow,
  Chip,
  EmptyState,
  Headline,
  IconBadge,
  ImageCarousel,
  Input,
  ScreenContainer,
  SearchBar,
  TextArea,
} from "@/components/native";
import { images } from "@/lib/images";
import {
  AIRPORTS,
  CONTACT,
  faqs,
  packages,
  serviceById,
  services,
} from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function AboutScreen() {
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="About Us" onBack={pop} />
      <div className="pb-8">
        <img src={images.about1} alt="" className="h-52 w-full object-cover" />
        <div className="space-y-5 px-4 pt-5">
          <Chip>The Brioso Signature</Chip>
          <Headline light="A considered approach to" bold="aircraft care." />
          <p className="text-[16px] leading-relaxed text-muted-foreground">
            Brioso Detail LLC is a professional interior and exterior aircraft detailing company
            serving private aviation. We care for multi-million-dollar aircraft with precision,
            safety, and a luxury standard of finish — at your hangar or FBO.
          </p>
          <ImageCarousel images={[images.about1, images.about2, images.about3]} className="!px-0" />
          <Card className="overflow-hidden bg-primary p-0 text-white">
            <div className="flex">
              <img src={images.about2} alt="" className="h-36 w-28 object-cover" />
              <div className="p-4">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-white/70">
                  Our Mission
                </p>
                <p className="mt-2 text-[15px] leading-relaxed">
                  Deliver aviation-grade detailing that protects assets and presents aircraft at
                  their best.
                </p>
              </div>
            </div>
          </Card>
          <Card className="overflow-hidden p-0">
            <div className="flex">
              <img src={images.about3} alt="" className="h-36 w-28 object-cover" />
              <div className="p-4">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Our Vision
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">
                  Be the trusted detailing partner for flight departments across Southern California.
                </p>
              </div>
            </div>
          </Card>
          <div className="flex gap-3">
            {[Facebook, Instagram].map((Icon, i) => (
              <IconBadge key={i}>
                <Icon size={20} />
              </IconBadge>
            ))}
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}

const WHY_STEPS = [
  {
    n: "01",
    title: "Preparation",
    body: "Secure setup, surface assessment, and the right aviation-approved products for each aircraft.",
  },
  {
    n: "02",
    title: "Precision",
    body: "Methodical cleaning and finishing across cabin, exterior, leather, carpet, and brightwork.",
  },
  {
    n: "03",
    title: "Protection",
    body: "Conditioning, sealants, and final checks that preserve presentation after departure.",
  },
];

export function WhyUsScreen() {
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Why Us" onBack={pop} />
      <div className="pb-8">
        <img src={images.workmanship} alt="" className="h-52 w-full object-cover" />
        <div className="space-y-5 px-4 pt-5">
          <Chip>Workmanship</Chip>
          <Headline light="Meticulous attention to every surface, seam" bold="and stitch." />
          <img src={images.workmanship} alt="" className="h-48 w-full rounded-2xl object-cover" />
          <div className="space-y-4">
            {WHY_STEPS.map((s) => (
              <Card key={s.n} className="p-4">
                <p className="text-[18px] font-bold text-accent">{s.n}</p>
                <p className="mt-1 text-[17px] font-semibold">{s.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["Precision", "Safety", "Luxury", "Protection"].map((t) => (
              <div key={t} className="rounded-2xl bg-soft px-4 py-5 text-center">
                <p className="text-[15px] font-semibold text-primary">{t}</p>
              </div>
            ))}
          </div>
          <Headline light="Airports we're" bold="familiar with" />
          <div className="space-y-2">
            {AIRPORTS.map((a) => (
              <div key={a.code} className="flex items-center gap-3 rounded-2xl bg-soft px-3 py-3">
                <img src={a.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                <div>
                  <p className="font-semibold">{a.code}</p>
                  <p className="text-[13px] text-muted-foreground">{a.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScreenContainer>
  );
}

export function ContactScreen() {
  const { pop } = useNav();
  const { pushToast } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const send = () => {
    pushToast("Message sent", "We'll get back to you shortly.");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Contact Us" onBack={pop} />
      <div className="space-y-5 px-4 pb-8 pt-2">
        <Chip>Contact Us</Chip>
        <Headline light="Start a" bold="conversation." />
        {[
          { icon: Phone, label: CONTACT.phone, href: CONTACT.phoneHref },
          { icon: Mail, label: CONTACT.email, href: CONTACT.emailHref },
          { icon: MapPin, label: CONTACT.address, href: CONTACT.mapsHref },
        ].map((row) => (
          <a
            key={row.label}
            href={row.href}
            className="pressable flex min-h-14 items-center gap-3 rounded-2xl bg-soft px-3"
          >
            <IconBadge size={40}>
              <row.icon size={18} />
            </IconBadge>
            <span className="text-[15px] font-medium">{row.label}</span>
          </a>
        ))}
        <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <TextArea label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
        <div className="flex justify-end">
          <ArrowCTA onClick={send}>Send Message</ArrowCTA>
        </div>
        <div className="flex gap-3 pt-2">
          {[Facebook, Instagram].map((Icon, i) => (
            <IconBadge key={i}>
              <Icon size={20} />
            </IconBadge>
          ))}
        </div>
      </div>
    </ScreenContainer>
  );
}

export function NotificationsScreen() {
  const { notifications, markAllRead, markNotificationRead } = useApp();
  const { pop } = useNav();
  const groups = ["Today", "Earlier"] as const;

  return (
    <ScreenContainer className="bg-white">
      <AppHeader
        title="Notifications"
        onBack={pop}
        right={
          <button
            type="button"
            className="pressable px-2 text-[15px] font-semibold text-primary"
            onClick={markAllRead}
          >
            Mark all
          </button>
        }
      />
      {notifications.length === 0 ? (
        <EmptyState title="You're all caught up" body="Booking updates will appear here." />
      ) : (
        <div className="px-4 pb-8">
          {groups.map((g) => {
            const items = notifications.filter((n) => n.group === g);
            if (!items.length) return null;
            return (
              <div key={g} className="mb-5">
                <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {g}
                </p>
                <div className="overflow-hidden rounded-2xl bg-soft/70">
                  {items.map((n, i) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "pressable flex w-full gap-3 px-4 py-3 text-left",
                        i > 0 && "border-t-[0.5px] border-hairline",
                      )}
                    >
                      {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />}
                      {n.read && <span className="mt-2 h-2 w-2 shrink-0" />}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[16px] font-semibold">{n.title}</p>
                          <span className="shrink-0 text-[12px] text-muted-foreground">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">{n.body}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ScreenContainer>
  );
}

export function FaqsScreen() {
  const { pop } = useNav();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="FAQs" onBack={pop} />
      <div className="px-4 pb-8 pt-2">
        <div className="overflow-hidden rounded-2xl border-[0.5px] border-hairline">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={cn(i > 0 && "border-t-[0.5px] border-hairline")}>
                <button
                  type="button"
                  className="pressable flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="text-[16px] font-medium">{f.q}</span>
                  <ChevronDown
                    size={18}
                    className={cn("shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ScreenContainer>
  );
}

function LegalBody({ children }: { children: string }) {
  return (
    <div className="space-y-4 px-4 pb-10 pt-2 text-[15px] leading-relaxed text-foreground/90">
      {children.split("\n\n").map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function TermsScreen() {
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Terms & Conditions" onBack={pop} />
      <LegalBody>
        {`These Terms govern use of the Brioso Detail LLC booking application. By creating an account or requesting a detailing appointment, you agree to receive service communications and confirm that information you provide about aircraft, location, and schedule is accurate.

Appointments are quote-based. Duration and pricing depend on aircraft type, condition, and selected services. We may reschedule for weather, hangar access, or safety. Cancellation policies are confirmed with your booking confirmation.

Work is performed at hangars and FBOs you designate. You are responsible for arranging access. Aviation-approved products are used; however, aircraft owners remain responsible for manufacturer guidance regarding finishes and materials.

Demo content in this app is illustrative and does not create a binding commercial contract until confirmed by Brioso Detail LLC in writing.`}
      </LegalBody>
    </ScreenContainer>
  );
}

export function PrivacyScreen() {
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Privacy Policy" onBack={pop} />
      <LegalBody>
        {`Brioso Detail LLC collects account details (name, email, phone, company), aircraft identifiers you save, booking preferences, and message content you submit through Contact or Quote forms.

We use this information to schedule detailing, communicate about appointments, and improve the booking experience. We do not sell personal information. Access is limited to staff who need it to deliver service.

This demo stores sample data locally in your browser session for UI purposes. Production deployments would apply appropriate security controls and retention schedules.

You may request updates or deletion of account information by contacting ${CONTACT.email}.`}
      </LegalBody>
    </ScreenContainer>
  );
}

export function SearchScreen() {
  const { pop, push } = useNav();
  const { bookings } = useApp();
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const serviceHits = useMemo(
    () =>
      services.filter(
        (s) =>
          !query ||
          s.title.toLowerCase().includes(query) ||
          s.short.toLowerCase().includes(query),
      ),
    [query],
  );
  const bookingHits = useMemo(
    () =>
      bookings.filter(
        (b) =>
          !query ||
          b.reference.toLowerCase().includes(query) ||
          b.aircraftLabel.toLowerCase().includes(query) ||
          b.airport.toLowerCase().includes(query),
      ),
    [bookings, query],
  );

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Search" onBack={pop} />
      <div className="space-y-5 px-4 pb-8 pt-2">
        <SearchBar value={q} onChange={setQ} placeholder="Services or bookings" />
        {!query && (
          <p className="text-[14px] text-muted-foreground">Try “interior”, “VNY”, or a booking reference.</p>
        )}
        {query && serviceHits.length === 0 && bookingHits.length === 0 && (
          <EmptyState
            title="No results"
            body="Try a different keyword."
            image={images.emptyBookings}
          />
        )}
        {serviceHits.length > 0 && (
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
              Services
            </p>
            <div className="space-y-2">
              {serviceHits.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="pressable flex min-h-14 w-full items-center gap-3 rounded-2xl bg-soft px-3 text-left"
                  onClick={() => push("service-detail", { id: s.id })}
                >
                  <Search size={18} className="text-primary" />
                  <span className="text-[16px] font-medium">{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {bookingHits.length > 0 && (
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
              Bookings
            </p>
            <div className="space-y-2">
              {bookingHits.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className="pressable flex min-h-14 w-full flex-col rounded-2xl bg-soft px-3 py-3 text-left"
                  onClick={() => push("booking-detail", { id: b.id })}
                >
                  <span className="text-[16px] font-medium">{b.reference}</span>
                  <span className="text-[13px] text-muted-foreground">{b.aircraftLabel}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </ScreenContainer>
  );
}

export function QuoteScreen() {
  const { pop } = useNav();
  const { pushToast } = useApp();
  const [selected, setSelected] = useState<string[]>([]);
  const [aircraft, setAircraft] = useState("");
  const [message, setMessage] = useState("");

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Get a Quote" onBack={pop} />
      <div className="space-y-4 px-4 pb-8 pt-2">
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          Tell us about the aircraft and services you need. We&apos;ll follow up with a custom quote.
        </p>
        <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
          Services
        </p>
        {services.map((s) => (
          <CheckboxRow
            key={s.id}
            checked={selected.includes(s.id)}
            title={s.title}
            onChange={(v) =>
              setSelected((list) => (v ? [...list, s.id] : list.filter((id) => id !== s.id)))
            }
          />
        ))}
        <p className="pt-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
          Or a package
        </p>
        {packages.map((p) => (
          <button
            key={p.id}
            type="button"
            className="pressable w-full rounded-2xl bg-soft px-4 py-3 text-left"
            onClick={() => setSelected(p.services)}
          >
            <p className="text-[16px] font-semibold">{p.title}</p>
            <p className="text-[13px] text-muted-foreground">
              {p.services.map((id) => serviceById(id)?.title).filter(Boolean).join(", ")}
            </p>
          </button>
        ))}
        <Input
          label="Aircraft"
          value={aircraft}
          onChange={(e) => setAircraft(e.target.value)}
          placeholder="Gulfstream G450 — N123AB"
        />
        <TextArea
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Preferred airport, timing, condition notes…"
        />
        <div className="flex justify-end pt-2">
          <ArrowCTA
            onClick={() => {
              pushToast("Quote requested", "We'll reply with pricing shortly.");
              pop();
            }}
          >
            Request Quote
          </ArrowCTA>
        </div>
      </div>
    </ScreenContainer>
  );
}
