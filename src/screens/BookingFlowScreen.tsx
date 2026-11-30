import { Check, ChevronRight, Plane, MapPin, Clock, UserRound } from "lucide-react";
import {
  AppHeader,
  ArrowCTA,
  Button,
  Card,
  Chip,
  DatePicker,
  Input,
  ScreenContainer,
  SegmentedControl,
  StickyActionBar,
  Switch,
  TextArea,
  TimeSlotGrid,
} from "@/components/native";
import {
  AIRCRAFT_TYPES,
  AIRPORTS,
  TIME_SLOTS,
  packageById,
  packages,
  serviceById,
  services,
} from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

const STEPS = [
  { key: 1, label: "Service", short: "1" },
  { key: 2, label: "Aircraft", short: "2" },
  { key: 3, label: "Location", short: "3" },
  { key: 4, label: "Schedule", short: "4" },
  { key: 5, label: "Contact", short: "5" },
  { key: 6, label: "Review", short: "6" },
] as const;

export function BookingFlowScreen() {
  const { draft, setDraft, addBooking, aircraft, pushToast, user, isGuest, resetDraft } = useApp();
  const { pop, replace, push } = useNav();
  const [accepted, setAccepted] = useState(true);
  const [mode, setMode] = useState<"Packages" | "Services">(
    draft.packageId ? "Packages" : "Services",
  );
  const step = draft.step;

  if (isGuest || !user) {
    return (
      <ScreenContainer className="bg-[#F7F8FB]">
        <AppHeader title="Book" onBack={pop} backLabel="Home" />
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-soft text-primary">
            <Plane size={28} />
          </div>
          <p className="mt-5 text-[22px] font-semibold tracking-tight">Sign in to book</p>
          <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-muted-foreground">
            Create an account or log in to schedule aircraft detailing at your hangar.
          </p>
          <div className="mt-8 w-full max-w-sm">
            <ArrowCTA full onClick={() => push("login")}>
              Log In
            </ArrowCTA>
          </div>
        </div>
      </ScreenContainer>
    );
  }

  const next = () => {
    if (step < 6) {
      setDraft({ step: step + 1 });
      return;
    }
    const makeModel = draft.makeModel.trim() || aircraft[0]?.makeModel || "Aircraft";
    const tail = draft.tail.trim() || aircraft[0]?.tail || "TBD";
    const serviceIds =
      draft.serviceIds.length > 0
        ? draft.serviceIds
        : draft.packageId
          ? packageById(draft.packageId)?.services ?? ["interior"]
          : ["interior"];
    const created = addBooking({
      serviceIds,
      packageId: draft.packageId,
      aircraftId: aircraft.find((a) => a.tail === tail)?.id ?? "custom",
      aircraftLabel: `${makeModel} — ${tail}`,
      airport: draft.airport || "VNY",
      fbo: draft.fbo.trim() || "FBO TBD",
      date: draft.date || new Date().toISOString().slice(0, 10),
      timeSlot: draft.timeSlot || "Morning",
      notes: [draft.specialNotes, draft.locationNotes].filter(Boolean).join(" · ") || undefined,
      status: "Pending",
      team: "TBD",
    });
    pushToast("Booking requested", created.reference);
    replace("booking-success", { id: created.id });
  };

  const back = () => {
    if (step > 1) setDraft({ step: step - 1 });
    else {
      resetDraft();
      pop();
    }
  };

  const selectedLabel = useMemo(() => {
    if (draft.packageId) return packageById(draft.packageId)?.title;
    if (draft.serviceIds.length)
      return draft.serviceIds.map((id) => serviceById(id)?.title).filter(Boolean).join(", ");
    return "Not selected";
  }, [draft.packageId, draft.serviceIds]);

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col bg-[#F7F8FB]">
      <AppHeader title="Book Appointment" onBack={back} backLabel="Back" />

      {/* Step rail */}
      <div className="border-b-[0.5px] border-hairline bg-white px-4 py-3">
        <div className="flex items-center justify-between gap-1">
          {STEPS.map((s, i) => {
            const active = step === s.key;
            const done = step > s.key;
            return (
              <div key={s.key} className="flex min-w-0 flex-1 items-center">
                <button
                  type="button"
                  onClick={() => setDraft({ step: s.key })}
                  className="pressable flex min-w-0 flex-col items-center gap-1"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold",
                      done && "bg-primary text-white",
                      active && "bg-accent text-white",
                      !done && !active && "bg-soft text-muted-foreground",
                    )}
                  >
                    {done ? <Check size={14} strokeWidth={3} /> : s.short}
                  </span>
                  <span
                    className={cn(
                      "hidden truncate text-[10px] font-semibold sm:block",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {s.label}
                  </span>
                </button>
                {i < STEPS.length - 1 && (
                  <div
                    className={cn(
                      "mx-0.5 mb-4 h-0.5 flex-1 rounded-full",
                      step > s.key ? "bg-primary" : "bg-hairline",
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[13px] font-medium text-muted-foreground">
          Step {step} of 6 · {STEPS[step - 1].label}
        </p>
      </div>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pb-[120px] pt-4">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Choose your detail</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                Pick a package or build from individual services. Quotes are custom.
              </p>
            </div>
            <SegmentedControl
              options={["Packages", "Services"]}
              value={mode}
              onChange={(v) => setMode(v as "Packages" | "Services")}
            />

            {mode === "Packages" ? (
              <div className="space-y-3">
                {packages.map((p) => {
                  const on = draft.packageId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        setDraft({
                          packageId: p.id,
                          serviceIds: p.services,
                        })
                      }
                      className={cn(
                        "pressable w-full overflow-hidden rounded-[18px] border bg-white text-left",
                        on ? "border-primary shadow-[0_0_0_1px_#EB2127]" : "border-hairline",
                      )}
                    >
                      <div className="flex items-start gap-3 p-4">
                        <span
                          className={cn(
                            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
                            on ? "border-primary bg-primary text-white" : "border-hairline",
                          )}
                        >
                          {on && <Check size={14} strokeWidth={3} />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[17px] font-semibold">{p.title}</p>
                            {p.popular && <Chip>Most Popular</Chip>}
                          </div>
                          <p className="mt-1 text-[14px] leading-snug text-muted-foreground">
                            {p.description}
                          </p>
                          <p className="mt-2 text-[13px] font-semibold text-primary">
                            Request quote · {p.duration}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {services.map((s) => {
                  const on = draft.serviceIds.includes(s.id) && !draft.packageId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        const base = draft.packageId ? [] : draft.serviceIds;
                        const nextIds = on
                          ? base.filter((id) => id !== s.id)
                          : [...new Set([...base, s.id])];
                        setDraft({ serviceIds: nextIds, packageId: undefined });
                      }}
                      className={cn(
                        "pressable flex w-full items-center gap-3 overflow-hidden rounded-[18px] border bg-white text-left",
                        on ? "border-primary shadow-[0_0_0_1px_#EB2127]" : "border-hairline",
                      )}
                    >
                      <img src={s.image} alt="" className="h-[76px] w-[76px] object-cover" />
                      <div className="min-w-0 flex-1 py-3 pr-2">
                        <p className="text-[16px] font-semibold">{s.title}</p>
                        <p className="mt-0.5 line-clamp-2 text-[13px] text-muted-foreground">{s.short}</p>
                      </div>
                      <span
                        className={cn(
                          "mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
                          on ? "border-primary bg-primary text-white" : "border-hairline",
                        )}
                      >
                        {on && <Check size={14} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Aircraft details</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                Select a saved aircraft or enter details.
              </p>
            </div>

            {aircraft.length > 0 && (
              <div className="space-y-2">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Saved aircraft
                </p>
                {aircraft.map((a) => {
                  const on = draft.tail === a.tail;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={cn(
                        "pressable flex w-full items-center gap-3 rounded-[16px] border bg-white px-4 py-3.5 text-left",
                        on ? "border-primary" : "border-hairline",
                      )}
                      onClick={() =>
                        setDraft({
                          aircraftType: a.type,
                          makeModel: a.makeModel,
                          tail: a.tail,
                          aircraftSize: a.size ?? "",
                        })
                      }
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-primary">
                        <Plane size={20} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[16px] font-semibold">
                          {a.makeModel} — {a.tail}
                        </p>
                        <p className="text-[13px] text-muted-foreground">{a.type}</p>
                      </div>
                      <ChevronRight size={18} className="text-muted-foreground/40" />
                    </button>
                  );
                })}
              </div>
            )}

            <div>
              <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                Aircraft type
              </p>
              <div className="flex flex-wrap gap-2">
                {AIRCRAFT_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDraft({ aircraftType: t })}
                    className={cn(
                      "pressable min-h-10 rounded-full px-4 text-[14px] font-semibold",
                      draft.aircraftType === t ? "bg-primary text-white" : "bg-white text-primary border border-hairline",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Make / Model"
              value={draft.makeModel}
              onChange={(e) => setDraft({ makeModel: e.target.value })}
              placeholder="Gulfstream G450"
            />
            <Input
              label="Tail / Registration"
              value={draft.tail}
              onChange={(e) => setDraft({ tail: e.target.value.toUpperCase() })}
              placeholder="N123AB"
            />
            <TextArea
              label="Special notes"
              value={draft.specialNotes}
              onChange={(e) => setDraft({ specialNotes: e.target.value })}
              placeholder="Access notes, preferences…"
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Where are we detailing?</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                Choose an airport and FBO / hangar location.
              </p>
            </div>

            <div className="space-y-2">
              {[...AIRPORTS, { code: "Other", name: "Other airport", image: AIRPORTS[0].image }].map(
                (a) => {
                  const on = draft.airport === a.code;
                  return (
                    <button
                      key={a.code}
                      type="button"
                      onClick={() => setDraft({ airport: a.code })}
                      className={cn(
                        "pressable flex w-full items-center gap-3 overflow-hidden rounded-[16px] border bg-white text-left",
                        on ? "border-primary" : "border-hairline",
                      )}
                    >
                      <img src={a.image} alt="" className="h-16 w-16 object-cover" />
                      <div className="min-w-0 flex-1 py-2 pr-2">
                        <p className="text-[16px] font-semibold">{a.code}</p>
                        <p className="text-[13px] text-muted-foreground">{a.name}</p>
                      </div>
                      <span
                        className={cn(
                          "mr-3 flex h-6 w-6 items-center justify-center rounded-full border-2",
                          on ? "border-primary bg-primary text-white" : "border-hairline",
                        )}
                      >
                        {on && <Check size={14} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                },
              )}
            </div>

            <Input
              label="FBO / Hangar"
              value={draft.fbo}
              onChange={(e) => setDraft({ fbo: e.target.value })}
              placeholder="Signature Flight Support"
            />
            <TextArea
              label="Hangar / Ramp notes"
              value={draft.locationNotes}
              onChange={(e) => setDraft({ locationNotes: e.target.value })}
              placeholder="Hangar 14, north ramp"
            />
            <Button
              variant="secondary"
              full
              onClick={() =>
                setDraft({
                  airport: "VNY",
                  fbo: "Signature Flight Support",
                  locationNotes: "Using current / saved location",
                })
              }
            >
              <MapPin size={18} /> Use current location
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Pick a time</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                Select a preferred date and time window.
              </p>
            </div>
            <DatePicker value={draft.date} onChange={(date) => setDraft({ date })} />
            <div>
              <p className="mb-2 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Clock size={14} /> Time window
              </p>
              <TimeSlotGrid
                slots={TIME_SLOTS}
                value={draft.timeSlot}
                onChange={(timeSlot) => setDraft({ timeSlot })}
              />
            </div>
            <div className="flex items-center justify-between rounded-[16px] border border-hairline bg-white px-4 py-3.5">
              <div>
                <p className="text-[16px] font-medium">Flexible schedule</p>
                <p className="text-[13px] text-muted-foreground">We may propose nearby windows</p>
              </div>
              <Switch checked={draft.flexible} onChange={(flexible) => setDraft({ flexible })} />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Contact info</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                How should we reach you about this booking?
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-[16px] border border-hairline bg-white px-4 py-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-primary">
                <UserRound size={20} />
              </span>
              <div>
                <p className="text-[15px] font-semibold">{user.name}</p>
                <p className="text-[13px] text-muted-foreground">Prefill from your profile</p>
              </div>
            </div>
            <Input label="Full name" value={draft.name} onChange={(e) => setDraft({ name: e.target.value })} />
            <Input label="Phone" type="tel" inputMode="tel" value={draft.phone} onChange={(e) => setDraft({ phone: e.target.value })} />
            <Input label="Email" type="email" inputMode="email" value={draft.email} onChange={(e) => setDraft({ email: e.target.value })} />
            <Input label="Company" value={draft.company} onChange={(e) => setDraft({ company: e.target.value })} />
            <div>
              <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                Preferred contact
              </p>
              <SegmentedControl
                options={["Phone", "Email", "Either"]}
                value={draft.contactMethod}
                onChange={(v) => setDraft({ contactMethod: v as "Phone" | "Email" | "Either" })}
              />
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">Review & confirm</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">
                Pricing is quote-based. We’ll confirm after review.
              </p>
            </div>

            <Summary title="Services" onEdit={() => setDraft({ step: 1 })} body={selectedLabel} />
            <Summary
              title="Aircraft"
              onEdit={() => setDraft({ step: 2 })}
              body={`${draft.aircraftType} · ${draft.makeModel || "—"} — ${draft.tail || "—"}`}
            />
            <Summary
              title="Location"
              onEdit={() => setDraft({ step: 3 })}
              body={`${draft.airport} · ${draft.fbo || "FBO TBD"}`}
            />
            <Summary
              title="Schedule"
              onEdit={() => setDraft({ step: 4 })}
              body={`${draft.date || "Date TBD"} · ${draft.timeSlot}${draft.flexible ? " · Flexible" : ""}`}
            />
            <Summary
              title="Contact"
              onEdit={() => setDraft({ step: 5 })}
              body={`${draft.name || user.name} · ${draft.phone || user.phone}`}
            />

            <div className="flex items-center justify-between rounded-[16px] border border-hairline bg-white px-4 py-3.5">
              <p className="pr-3 text-[14px] leading-snug text-foreground/80">
                I agree to the booking terms. Final pricing will be quoted.
              </p>
              <Switch checked={accepted} onChange={setAccepted} label="Accept terms" />
            </div>
          </div>
        )}
      </div>

      <StickyActionBar>
        <ArrowCTA full onClick={next}>
          {step === 6 ? "Confirm Booking" : "Continue"}
        </ArrowCTA>
      </StickyActionBar>
    </div>
  );
}

function Summary({
  title,
  body,
  onEdit,
}: {
  title: string;
  body?: string;
  onEdit: () => void;
}) {
  return (
    <Card className="border-hairline bg-white p-4 shadow-none">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
            {title}
          </p>
          <p className="mt-1 text-[15px] leading-snug text-foreground">{body || "—"}</p>
        </div>
        <button
          type="button"
          className="pressable min-h-11 shrink-0 text-[15px] font-semibold text-primary"
          onClick={onEdit}
        >
          Edit
        </button>
      </div>
    </Card>
  );
}

export function BookingSuccessScreen() {
  const { bookings, resetDraft, pushToast } = useApp();
  const { current, resetToTab, push } = useNav();
  const booking = bookings.find((b) => b.id === current?.params?.id) ?? bookings[0];

  return (
    <ScreenContainer className="bg-[#F7F8FB]" bottomPad={false}>
      <AppHeader title="Confirmed" onBack={() => { resetDraft(); resetToTab("home"); }} backLabel="Home" />
      <div className="flex min-h-0 flex-1 flex-col items-center px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-6 text-center">
        <div className="anim-check flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F5EE] text-success">
          <Check size={40} strokeWidth={2.6} />
        </div>
        <h1 className="mt-5 text-[28px] font-bold tracking-tight">Booking requested</h1>
        <p className="mt-2 max-w-[30ch] text-[15px] text-muted-foreground">
          We’ll confirm your appointment and send updates shortly.
        </p>
        {booking && (
          <Card className="mt-6 w-full border-hairline bg-white p-5 text-left shadow-none">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
              Reference
            </p>
            <p className="mt-1 text-[22px] font-bold text-primary">{booking.reference}</p>
            <div className="mt-4 space-y-2 border-t-[0.5px] border-hairline pt-4 text-[14px]">
              <p className="font-medium">{booking.aircraftLabel}</p>
              <p className="text-muted-foreground">
                {booking.date} · {booking.timeSlot} · {booking.airport}
              </p>
              <p className="text-muted-foreground">{booking.fbo}</p>
            </div>
          </Card>
        )}
        <div className="mt-auto w-full space-y-3 pt-8">
          <ArrowCTA
            full
            onClick={() => {
              if (booking) push("booking-detail", { id: booking.id });
            }}
          >
            View Booking
          </ArrowCTA>
          <Button
            full
            variant="secondary"
            onClick={() => pushToast("Added to calendar", "Demo calendar event created.")}
          >
            Add to Calendar
          </Button>
          <Button
            full
            variant="text"
            onClick={() => {
              resetDraft();
              resetToTab("home");
            }}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </ScreenContainer>
  );
}
