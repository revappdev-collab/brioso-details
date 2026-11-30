import { useMemo, useState } from "react";
import {
  AppHeader,
  Button,
  Card,
  DatePicker,
  EmptyState,
  Input,
  LargeTitleHeader,
  RatingStars,
  ScreenContainer,
  SegmentedControl,
  Sheet,
  StatusBadge,
  TextArea,
  TimeSlotGrid,
} from "@/components/native";
import { images } from "@/lib/images";
import {
  TIME_SLOTS,
  type Booking,
  type BookingStatus,
  serviceById,
} from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Segment = "Upcoming" | "Completed" | "Cancelled";

const UPCOMING: BookingStatus[] = ["Pending", "Confirmed", "In Progress"];

function serviceLabel(b: Booking) {
  if (b.packageId) return "Package detail";
  return b.serviceIds.map((id) => serviceById(id)?.title).filter(Boolean).join(", ") || "Detail";
}

export function BookingsScreen({ tabBar }: { tabBar?: boolean }) {
  const [segment, setSegment] = useState<Segment>("Upcoming");
  const [collapsed, setCollapsed] = useState(false);
  const { bookings } = useApp();
  const { push } = useNav();

  const list = useMemo(() => {
    return bookings.filter((b) => {
      if (segment === "Upcoming") return UPCOMING.includes(b.status);
      if (segment === "Completed") return b.status === "Completed";
      return b.status === "Cancelled";
    });
  }, [bookings, segment]);

  return (
    <ScreenContainer tabBar={tabBar} onScroll={(y) => setCollapsed(y > 28)} className="bg-white">
      <LargeTitleHeader title="Bookings" collapsed={collapsed} />
      <div className="px-4 pb-4">
        <SegmentedControl
          options={["Upcoming", "Completed", "Cancelled"]}
          value={segment}
          onChange={(v) => setSegment(v as Segment)}
        />
        <div className="mt-4 space-y-3">
          {list.length === 0 ? (
            <EmptyState
              image={images.emptyBookings}
              title={`No ${segment.toLowerCase()} bookings`}
              body="When you schedule a detail, it will appear here."
              action={
                <Button onClick={() => push("booking-flow")}>Book an appointment</Button>
              }
            />
          ) : (
            list.map((b) => (
              <Card key={b.id} className="p-4" onClick={() => push("booking-detail", { id: b.id })}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[17px] font-semibold">{serviceLabel(b)}</p>
                    <p className="mt-1 text-[14px] text-muted-foreground">{b.aircraftLabel}</p>
                    <p className="mt-1 text-[14px] text-muted-foreground">
                      {b.date} · {b.timeSlot} · {b.airport}
                    </p>
                    <p className="mt-1 text-[12px] text-muted-foreground">{b.reference}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </ScreenContainer>
  );
}

const TIMELINE: BookingStatus[] = ["Pending", "Confirmed", "In Progress", "Completed"];

export function BookingDetailScreen() {
  const { current, pop, push } = useNav();
  const { bookings, updateBooking, pushToast } = useApp();
  const booking = bookings.find((b) => b.id === current?.params?.id);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [date, setDate] = useState(booking?.date ?? "");
  const [slot, setSlot] = useState(booking?.timeSlot ?? "Morning");
  const [reason, setReason] = useState("Schedule conflict");

  if (!booking) {
    return (
      <ScreenContainer className="bg-white">
        <AppHeader title="Booking" onBack={pop} />
        <p className="px-4 pt-8 text-[15px] text-muted-foreground">Booking not found.</p>
      </ScreenContainer>
    );
  }

  const activeIdx =
    booking.status === "Cancelled"
      ? -1
      : Math.max(0, TIMELINE.indexOf(booking.status === "Pending" ? "Pending" : booking.status));

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title={booking.reference} onBack={pop} />
      <div className="space-y-6 px-4 pb-8 pt-2">
        <div className="flex items-center justify-between">
          <StatusBadge status={booking.status} />
          <p className="text-[13px] text-muted-foreground">{booking.reference}</p>
        </div>

        <div>
          <h2 className="text-[20px] font-semibold">Status</h2>
          <div className="mt-4 space-y-0">
            {TIMELINE.map((s, i) => {
              const done = booking.status !== "Cancelled" && i <= activeIdx;
              return (
                <div key={s} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full",
                        done ? "bg-primary" : "bg-hairline",
                        booking.status === "Cancelled" && "bg-accent",
                      )}
                    />
                    {i < TIMELINE.length - 1 && <span className="my-1 w-px flex-1 bg-hairline" />}
                  </div>
                  <p
                    className={cn(
                      "pb-4 text-[15px]",
                      done ? "font-semibold text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {s === "Pending" ? "Requested" : s}
                  </p>
                </div>
              );
            })}
            {booking.status === "Cancelled" && (
              <p className="text-[15px] font-semibold text-accent">Cancelled</p>
            )}
          </div>
        </div>

        <Card className="space-y-3 p-4">
          <Row label="Services" value={serviceLabel(booking)} />
          <Row label="Aircraft" value={booking.aircraftLabel} />
          <Row label="Location" value={`${booking.airport} · ${booking.fbo}`} />
          <Row label="When" value={`${booking.date} · ${booking.timeSlot}`} />
          <Row label="Team" value={booking.team ?? "TBD"} />
          {booking.notes && <Row label="Notes" value={booking.notes} />}
        </Card>

        <div className="space-y-2">
          {UPCOMING.includes(booking.status) && (
            <>
              <Button full variant="secondary" onClick={() => setRescheduleOpen(true)}>
                Reschedule
              </Button>
              <Button full variant="danger" onClick={() => setCancelOpen(true)}>
                Cancel booking
              </Button>
            </>
          )}
          {booking.status === "Completed" && (
            <>
              <Button full onClick={() => push("review", { id: booking.id })}>
                Leave a Review
              </Button>
              <Button
                full
                variant="secondary"
                onClick={() => {
                  pushToast("Rebook started");
                  push("booking-flow");
                }}
              >
                Rebook
              </Button>
            </>
          )}
          <Button full variant="text" onClick={() => push("contact")}>
            Contact Us
          </Button>
        </div>
      </div>

      <Sheet open={rescheduleOpen} onClose={() => setRescheduleOpen(false)} title="Reschedule">
        <div className="space-y-4 pb-2">
          <DatePicker value={date} onChange={setDate} />
          <TimeSlotGrid slots={TIME_SLOTS} value={slot} onChange={setSlot} />
          <Button
            full
            onClick={() => {
              updateBooking(booking.id, { date, timeSlot: slot, status: "Pending" });
              setRescheduleOpen(false);
              pushToast("Reschedule requested");
            }}
          >
            Save new time
          </Button>
        </div>
      </Sheet>

      <Sheet open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel booking">
        <div className="space-y-4 pb-2">
          <p className="text-[15px] text-muted-foreground">Select a reason, then confirm.</p>
          <SegmentedControl
            options={["Schedule conflict", "Weather", "Other"]}
            value={reason}
            onChange={setReason}
          />
          <Button
            full
            variant="danger"
            className="bg-accent text-white"
            onClick={() => {
              updateBooking(booking.id, {
                status: "Cancelled",
                notes: `${booking.notes ? booking.notes + " · " : ""}Cancelled: ${reason}`,
              });
              setCancelOpen(false);
              pushToast("Booking cancelled");
            }}
          >
            Confirm cancel
          </Button>
          <Button full variant="text" onClick={() => setCancelOpen(false)}>
            Keep booking
          </Button>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-[16px]">{value}</p>
    </div>
  );
}

export function ReviewScreen() {
  const { pop } = useNav();
  const { pushToast } = useApp();
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Leave a Review" onBack={pop} />
      <div className="space-y-5 px-4 pt-4">
        <div>
          <p className="mb-2 text-[13px] font-medium uppercase tracking-wide text-muted-foreground">
            Rating
          </p>
          <button
            type="button"
            className="pressable"
            onClick={() => setRating((r) => (r >= 5 ? 1 : r + 1))}
            aria-label="Adjust rating"
          >
            <RatingStars rating={rating} size={28} />
          </button>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`${n} stars`}
                className={cn(
                  "pressable flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-semibold",
                  rating === n ? "bg-primary text-white" : "bg-soft text-primary",
                )}
                onClick={() => setRating(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        <TextArea
          label="Your review"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="How was the detailing experience?"
        />
        <Button
          full
          onClick={() => {
            if (!body.trim()) return;
            pushToast("Thank you", "Your review was submitted.");
            pop();
          }}
        >
          Submit review
        </Button>
      </div>
    </ScreenContainer>
  );
}
