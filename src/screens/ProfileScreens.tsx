import { useState, type ReactNode } from "react";
import {
  Bell,
  Building2,
  ChevronRight,
  CircleHelp,
  CreditCard,
  FileText,
  Info,
  Languages,
  LogOut,
  MapPin,
  Moon,
  Plane,
  Shield,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import {
  AppHeader,
  Avatar,
  Button,
  Dialog,
  GroupedList,
  Input,
  ListItem,
  ScreenContainer,
  SegmentedControl,
  Sheet,
  Switch,
  TextArea,
} from "@/components/native";
import { AIRCRAFT_TYPES, AIRPORTS } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function ProfileRow({
  icon,
  title,
  subtitle,
  onClick,
  tone = "navy",
  trailing,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClick?: () => void;
  tone?: "navy" | "red" | "soft";
  trailing?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={cn("flex min-h-[60px] w-full items-center gap-3.5 px-4 py-3 text-left", onClick && "pressable")}
    >
      <span
        className={cn(
          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]",
          tone === "navy" && "bg-navy/8 text-navy",
          tone === "red" && "bg-primary/10 text-primary",
          tone === "soft" && "bg-[#EEF1F7] text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[16px] font-medium tracking-tight text-foreground">{title}</p>
        {subtitle && <p className="mt-0.5 truncate text-[13px] text-muted-foreground">{subtitle}</p>}
      </div>
      {trailing ??
        (onClick ? <ChevronRight size={18} strokeWidth={2} className="shrink-0 text-muted-foreground/45" /> : null)}
    </button>
  );
}

function ProfileSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-5">
      <p className="mb-2 px-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
        {title}
      </p>
      <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] [&_>_*+*]:border-t-[0.5px] [&_>_*+*]:border-hairline/80">
        {children}
      </div>
    </section>
  );
}

export function ProfileScreen({ tabBar }: { tabBar?: boolean }) {
  const { user, isGuest, logout, deleteAccount, aircraft, locations, bookings } = useApp();
  const { push, setPhase, setTab } = useNav();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const requireAuth = (id: Parameters<typeof push>[0]) => {
    if (isGuest || !user) {
      push("login");
      return;
    }
    push(id);
  };

  const activeBookings = bookings.filter((b) =>
    ["Pending", "Confirmed", "In Progress"].includes(b.status),
  ).length;

  return (
    <ScreenContainer tabBar={tabBar} bottomPad className="bg-[#F7F8FB]">
      <div className="safe-top px-4 pb-2 pt-3">
        <p className="text-[13px] font-medium text-muted-foreground">Account</p>
        <h1 className="mt-0.5 text-[28px] font-semibold tracking-tight text-foreground">Profile</h1>
      </div>

      <div className="px-4 pb-10">
        {/* Identity */}
        <button
          type="button"
          className="pressable relative mb-4 w-full overflow-hidden rounded-[22px] text-left"
          onClick={() => (user ? push("personal-info") : push("login"))}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#1E1B4B] via-navy to-[#3A3478]" />
          <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/5" />
          <div className="absolute -bottom-12 left-16 h-40 w-40 rounded-full bg-primary/15" />
          <div className="relative px-5 pb-5 pt-5">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-white/10 p-1 ring-1 ring-white/20">
                <Avatar name={user?.name ?? "Guest"} size={64} />
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <div className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                  {user ? "Client account" : "Guest session"}
                </div>
                <p className="mt-2 truncate text-[22px] font-semibold tracking-tight text-white">
                  {user?.name ?? "Guest"}
                </p>
                <p className="mt-0.5 truncate text-[14px] text-white/65">
                  {user?.email ?? "Sign in to manage bookings and aircraft"}
                </p>
                {user?.company && (
                  <p className="mt-2 flex items-center gap-1.5 text-[13px] text-white/55">
                    <Building2 size={14} strokeWidth={2} />
                    <span className="truncate">{user.company}</span>
                  </p>
                )}
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <p className="text-[13px] text-white/55">
                {user ? "Keep contact details current for hangar scheduling." : "Create an account for faster booking."}
              </p>
              <span className="ml-3 shrink-0 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-navy">
                {user ? "Edit" : "Sign in"}
              </span>
            </div>
          </div>
        </button>

        {/* Snapshot */}
        <div className="mb-6 grid grid-cols-3 gap-2.5">
          {[
            { label: "Aircraft", value: user ? String(aircraft.length) : "—", icon: <Plane size={16} /> },
            { label: "Locations", value: user ? String(locations.length) : "—", icon: <MapPin size={16} /> },
            { label: "Active", value: user ? String(activeBookings) : "—", icon: <Sparkles size={16} /> },
          ].map((stat) => (
            <div key={stat.label} className="rounded-[16px] bg-white px-3 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy/8 text-navy">
                {stat.icon}
              </div>
              <p className="text-[20px] font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="text-[12px] font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <ProfileSection title="Fleet & bookings">
          <ProfileRow
            icon={<UserRound size={18} strokeWidth={2.1} />}
            title="Personal information"
            subtitle={user ? "Name, phone, company" : "Sign in required"}
            onClick={() => requireAuth("personal-info")}
          />
          <ProfileRow
            icon={<Plane size={18} strokeWidth={2.1} />}
            title="My aircraft"
            subtitle={user ? `${aircraft.length} saved` : "Sign in required"}
            onClick={() => requireAuth("my-aircraft")}
          />
          <ProfileRow
            icon={<MapPin size={18} strokeWidth={2.1} />}
            title="Saved locations"
            subtitle={user ? `${locations.length} airports / FBOs` : "Sign in required"}
            onClick={() => requireAuth("saved-locations")}
          />
          <ProfileRow
            icon={<CreditCard size={18} strokeWidth={2.1} />}
            title="Payment methods"
            subtitle="Cards on file"
            onClick={() => requireAuth("payment-methods")}
          />
        </ProfileSection>

        <ProfileSection title="Preferences">
          <ProfileRow
            icon={<Bell size={18} strokeWidth={2.1} />}
            title="Notifications"
            subtitle="Booking updates & reminders"
            onClick={() => push("notification-settings")}
          />
          <ProfileRow
            icon={<Moon size={18} strokeWidth={2.1} />}
            title="Appearance"
            subtitle="System / Light / Dark"
            onClick={() => push("appearance")}
          />
          <ProfileRow
            icon={<Languages size={18} strokeWidth={2.1} />}
            title="Language"
            trailing={<span className="text-[14px] font-medium text-muted-foreground">English</span>}
          />
        </ProfileSection>

        <ProfileSection title="Support">
          <ProfileRow
            icon={<CircleHelp size={18} strokeWidth={2.1} />}
            title="Contact us"
            onClick={() => push("contact")}
            tone="red"
          />
          <ProfileRow
            icon={<Info size={18} strokeWidth={2.1} />}
            title="FAQs"
            onClick={() => push("faqs")}
          />
          <ProfileRow
            icon={<FileText size={18} strokeWidth={2.1} />}
            title="Terms & conditions"
            onClick={() => push("terms")}
          />
          <ProfileRow
            icon={<Shield size={18} strokeWidth={2.1} />}
            title="Privacy policy"
            onClick={() => push("privacy")}
          />
        </ProfileSection>

        <ProfileSection title="Company">
          <ProfileRow
            icon={<Building2 size={18} strokeWidth={2.1} />}
            title="About Brioso"
            onClick={() => push("about")}
          />
          <ProfileRow
            icon={<Sparkles size={18} strokeWidth={2.1} />}
            title="Why us"
            onClick={() => push("why-us")}
          />
          <ProfileRow
            icon={<Info size={18} strokeWidth={2.1} />}
            title="App version"
            tone="soft"
            trailing={<span className="text-[14px] font-medium text-muted-foreground">1.0.0</span>}
          />
        </ProfileSection>

        {(user || isGuest) && (
          <div className="mt-2 space-y-3">
            <button
              type="button"
              className="pressable flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] bg-white text-[16px] font-semibold text-navy shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              onClick={() => setLogoutOpen(true)}
            >
              <LogOut size={18} strokeWidth={2.1} />
              Log out
            </button>
            {user && (
              <button
                type="button"
                className="pressable flex h-11 w-full items-center justify-center gap-2 text-[14px] font-medium text-primary/90"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 size={15} strokeWidth={2} />
                Delete account
              </button>
            )}
          </div>
        )}
      </div>

      <Dialog
        open={logoutOpen}
        title="Log out?"
        message="You can sign back in anytime."
        actions={[
          { label: "Cancel", onClick: () => setLogoutOpen(false) },
          {
            label: "Log Out",
            destructive: true,
            bold: true,
            onClick: () => {
              logout();
              setLogoutOpen(false);
              setPhase("auth");
              setTab("home");
            },
          },
        ]}
      />
      <Dialog
        open={deleteOpen}
        title="Delete account?"
        message="This removes your demo account from this device."
        actions={[
          { label: "Keep account", onClick: () => setDeleteOpen(false) },
          {
            label: "Delete",
            destructive: true,
            bold: true,
            onClick: () => {
              deleteAccount();
              setDeleteOpen(false);
              setPhase("auth");
            },
          },
        ]}
      />
    </ScreenContainer>
  );
}

export function PersonalInfoScreen() {
  const { user, updateUser, pushToast } = useApp();
  const { pop } = useNav();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [company, setCompany] = useState(user?.company ?? "");

  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Personal Information" onBack={pop} />
      <div className="space-y-4 px-4 pt-4">
        <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
        <Button
          full
          onClick={() => {
            updateUser({ name, email, phone, company });
            pushToast("Profile updated");
            pop();
          }}
        >
          Save
        </Button>
      </div>
    </ScreenContainer>
  );
}

export function MyAircraftScreen() {
  const { aircraft, addAircraft, removeAircraft, pushToast } = useApp();
  const { pop } = useNav();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<string>(AIRCRAFT_TYPES[0]);
  const [makeModel, setMakeModel] = useState("");
  const [tail, setTail] = useState("");

  return (
    <ScreenContainer className="bg-white">
      <AppHeader
        title="My Aircraft"
        onBack={pop}
        right={
          <button type="button" className="pressable px-2 text-[17px] font-semibold text-primary" onClick={() => setOpen(true)}>
            Add
          </button>
        }
      />
      <div className="space-y-3 px-4 pt-2">
        {aircraft.length === 0 && (
          <p className="py-10 text-center text-[15px] text-muted-foreground">No saved aircraft yet.</p>
        )}
        {aircraft.map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-2xl bg-soft px-4 py-3">
            <div>
              <p className="text-[16px] font-semibold">
                {a.makeModel} — {a.tail}
              </p>
              <p className="text-[13px] text-muted-foreground">{a.type}</p>
            </div>
            <button
              type="button"
              className="pressable min-h-11 text-[15px] font-semibold text-accent"
              onClick={() => {
                removeAircraft(a.id);
                pushToast("Aircraft removed");
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Add aircraft">
        <div className="space-y-4">
          <SegmentedControl
            options={[...AIRCRAFT_TYPES.slice(0, 4)]}
            value={AIRCRAFT_TYPES.slice(0, 4).includes(type as never) ? type : AIRCRAFT_TYPES[0]}
            onChange={setType}
          />
          <div className="flex flex-wrap gap-2">
            {AIRCRAFT_TYPES.slice(4).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  "pressable min-h-11 rounded-full px-3 text-[13px] font-semibold",
                  type === t ? "bg-primary text-white" : "bg-soft text-primary",
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Input label="Make / Model" value={makeModel} onChange={(e) => setMakeModel(e.target.value)} />
          <Input label="Tail" value={tail} onChange={(e) => setTail(e.target.value.toUpperCase())} />
          <Button
            full
            onClick={() => {
              if (!makeModel.trim() || !tail.trim()) return;
              addAircraft({ type, makeModel: makeModel.trim(), tail: tail.trim() });
              setMakeModel("");
              setTail("");
              setOpen(false);
              pushToast("Aircraft saved");
            }}
          >
            Save aircraft
          </Button>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}

export function SavedLocationsScreen() {
  const { locations, addLocation, removeLocation, pushToast } = useApp();
  const { pop } = useNav();
  const [open, setOpen] = useState(false);
  const [airport, setAirport] = useState("VNY");
  const [fbo, setFbo] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <ScreenContainer className="bg-white">
      <AppHeader
        title="Saved Locations"
        onBack={pop}
        right={
          <button type="button" className="pressable px-2 text-[17px] font-semibold text-primary" onClick={() => setOpen(true)}>
            Add
          </button>
        }
      />
      <div className="space-y-3 px-4 pt-2">
        {locations.map((l) => (
          <div key={l.id} className="rounded-2xl bg-soft px-4 py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[16px] font-semibold">
                  {l.airport} · {l.fbo}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">{l.notes}</p>
              </div>
              <button
                type="button"
                className="pressable min-h-11 text-[15px] font-semibold text-accent"
                onClick={() => {
                  removeLocation(l.id);
                  pushToast("Location removed");
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <Sheet open={open} onClose={() => setOpen(false)} title="Add location">
        <div className="space-y-4">
          <SegmentedControl
            options={AIRPORTS.map((a) => a.code)}
            value={airport}
            onChange={setAirport}
          />
          <Input label="FBO / Hangar" value={fbo} onChange={(e) => setFbo(e.target.value)} />
          <TextArea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button
            full
            onClick={() => {
              if (!fbo.trim()) return;
              addLocation({ airport, fbo: fbo.trim(), notes: notes.trim() });
              setFbo("");
              setNotes("");
              setOpen(false);
              pushToast("Location saved");
            }}
          >
            Save location
          </Button>
        </div>
      </Sheet>
    </ScreenContainer>
  );
}

export function PaymentMethodsScreen() {
  const { pop } = useNav();
  const { pushToast } = useApp();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Payment Methods" onBack={pop} />
      <div className="space-y-3 px-4 pt-4">
        <div className="rounded-2xl bg-soft px-4 py-4">
          <p className="text-[16px] font-semibold">Visa ···· 4242</p>
          <p className="text-[13px] text-muted-foreground">Expires 08/28 · Default</p>
        </div>
        <div className="rounded-2xl bg-soft px-4 py-4">
          <p className="text-[16px] font-semibold">Amex ···· 1005</p>
          <p className="text-[13px] text-muted-foreground">Expires 11/27</p>
        </div>
        <Button full variant="secondary" onClick={() => pushToast("Demo only", "No card was charged.")}>
          Add payment method
        </Button>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Payments are illustrative in this demo. Real bookings are quote-based.
        </p>
      </div>
    </ScreenContainer>
  );
}

export function NotificationSettingsScreen() {
  const { prefs, setPref } = useApp();
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Notifications" onBack={pop} />
      <div className="px-4 pt-2">
        <GroupedList>
          <div className="flex min-h-14 items-center justify-between px-4 py-3">
            <div>
              <p className="text-[17px]">Booking updates</p>
              <p className="text-[13px] text-muted-foreground">Confirmations and crew status</p>
            </div>
            <Switch
              checked={prefs.bookingUpdates}
              onChange={(v) => setPref("bookingUpdates", v)}
              label="Booking updates"
            />
          </div>
          <div className="flex min-h-14 items-center justify-between px-4 py-3">
            <div>
              <p className="text-[17px]">Reminders</p>
              <p className="text-[13px] text-muted-foreground">Upcoming appointment alerts</p>
            </div>
            <Switch checked={prefs.reminders} onChange={(v) => setPref("reminders", v)} label="Reminders" />
          </div>
          <div className="flex min-h-14 items-center justify-between px-4 py-3">
            <div>
              <p className="text-[17px]">Offers</p>
              <p className="text-[13px] text-muted-foreground">Occasional promotions</p>
            </div>
            <Switch checked={prefs.offers} onChange={(v) => setPref("offers", v)} label="Offers" />
          </div>
        </GroupedList>
      </div>
    </ScreenContainer>
  );
}

export function AppearanceScreen() {
  const { prefs, setPref } = useApp();
  const { pop } = useNav();
  return (
    <ScreenContainer className="bg-white">
      <AppHeader title="Appearance" onBack={pop} />
      <div className="px-4 pt-4">
        <SegmentedControl
          options={["System", "Light", "Dark"]}
          value={prefs.appearance}
          onChange={(v) => setPref("appearance", v as "System" | "Light" | "Dark")}
        />
        <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
          Dark mode is prepared for future release. This demo stays in light brand presentation.
        </p>
      </div>
    </ScreenContainer>
  );
}
