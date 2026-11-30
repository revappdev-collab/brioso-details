import { useState } from "react";
import {
  AppHeader,
  Avatar,
  Button,
  Dialog,
  GroupedList,
  Input,
  LargeTitleHeader,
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

export function ProfileScreen({ tabBar }: { tabBar?: boolean }) {
  const { user, isGuest, logout, deleteAccount } = useApp();
  const { push, setPhase, setTab } = useNav();
  const [collapsed, setCollapsed] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const requireAuth = (id: Parameters<typeof push>[0]) => {
    if (isGuest || !user) {
      push("login");
      return;
    }
    push(id);
  };

  return (
    <ScreenContainer tabBar={tabBar} onScroll={(y) => setCollapsed(y > 28)} className="bg-white">
      <LargeTitleHeader title="Profile" collapsed={collapsed} />
      <div className="px-4 pb-8">
        <button
          type="button"
          className="pressable mb-6 flex w-full items-center gap-3 rounded-2xl bg-soft p-4 text-left"
          onClick={() => (user ? push("personal-info") : push("login"))}
        >
          <Avatar name={user?.name ?? "Guest"} size={56} />
          <div className="min-w-0 flex-1">
            <p className="text-[18px] font-semibold">{user?.name ?? "Guest"}</p>
            <p className="truncate text-[14px] text-muted-foreground">
              {user?.email ?? "Browsing as guest"}
            </p>
          </div>
          <span className="text-[15px] font-semibold text-primary">{user ? "Edit" : "Sign in"}</span>
        </button>

        <GroupedList header="Account">
          <ListItem title="Personal Information" onClick={() => requireAuth("personal-info")} />
          <ListItem title="My Aircraft" onClick={() => requireAuth("my-aircraft")} />
          <ListItem title="Saved Locations" onClick={() => requireAuth("saved-locations")} />
          <ListItem title="Payment Methods" onClick={() => requireAuth("payment-methods")} />
        </GroupedList>

        <GroupedList header="Preferences">
          <ListItem title="Notifications" onClick={() => push("notification-settings")} />
          <ListItem title="Appearance" onClick={() => push("appearance")} />
          <ListItem title="Language" subtitle="English" />
        </GroupedList>

        <GroupedList header="Support">
          <ListItem title="Contact Us" onClick={() => push("contact")} />
          <ListItem title="FAQs" onClick={() => push("faqs")} />
          <ListItem title="Terms & Conditions" onClick={() => push("terms")} />
          <ListItem title="Privacy Policy" onClick={() => push("privacy")} />
        </GroupedList>

        <GroupedList header="About">
          <ListItem title="About Us" onClick={() => push("about")} />
          <ListItem title="Why Us" onClick={() => push("why-us")} />
          <ListItem title="App version" subtitle="1.0.0" />
        </GroupedList>

        {(user || isGuest) && (
          <GroupedList>
            <ListItem
              title="Log Out"
              destructive
              onClick={() => setLogoutOpen(true)}
            />
            {user && (
              <ListItem
                title="Delete Account"
                destructive
                onClick={() => setDeleteOpen(true)}
              />
            )}
          </GroupedList>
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
