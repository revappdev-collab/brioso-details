import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clearStorage, readStorage, writeStorage } from "./storage";
import {
  nextBookingRef,
  seedAircraft,
  seedBookings,
  seedLocations,
  seedNotifications,
  seedUser,
  type Aircraft,
  type AppNotification,
  type Booking,
  type BookingStatus,
  type SavedLocation,
  type User,
} from "./mock-data";

export type Toast = { id: number; title: string; body?: string };

export type BookingDraft = {
  serviceIds: string[];
  packageId?: string;
  aircraftType: string;
  makeModel: string;
  tail: string;
  aircraftSize: string;
  specialNotes: string;
  airport: string;
  fbo: string;
  locationNotes: string;
  date: string;
  timeSlot: string;
  flexible: boolean;
  name: string;
  phone: string;
  email: string;
  company: string;
  contactMethod: "Phone" | "Email" | "Either";
  step: number;
};

export type Prefs = {
  bookingUpdates: boolean;
  reminders: boolean;
  offers: boolean;
  language: string;
  appearance: "System" | "Light" | "Dark";
};

const emptyDraft = (user?: User | null): BookingDraft => ({
  serviceIds: [],
  packageId: undefined,
  aircraftType: "Large Cabin",
  makeModel: "",
  tail: "",
  aircraftSize: "",
  specialNotes: "",
  airport: "VNY",
  fbo: "",
  locationNotes: "",
  date: "",
  timeSlot: "Morning",
  flexible: false,
  name: user?.name ?? "",
  phone: user?.phone ?? "",
  email: user?.email ?? "",
  company: user?.company ?? "",
  contactMethod: "Either",
  step: 1,
});

type Store = {
  user: User | null;
  isGuest: boolean;
  onboarded: boolean;
  splashDone: boolean;
  setSplashDone: () => void;
  markOnboarded: () => void;
  login: (email: string, password: string) => { ok: true } | { ok: false; reason: string };
  register: (input: Omit<User, "id">) => { ok: true } | { ok: false; reason: string };
  continueAsGuest: () => void;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  deleteAccount: () => void;
  aircraft: Aircraft[];
  addAircraft: (a: Omit<Aircraft, "id">) => void;
  updateAircraft: (id: string, patch: Partial<Aircraft>) => void;
  removeAircraft: (id: string) => void;
  locations: SavedLocation[];
  addLocation: (l: Omit<SavedLocation, "id">) => void;
  removeLocation: (id: string) => void;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "reference" | "status"> & { status?: BookingStatus }) => Booking;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  notifications: AppNotification[];
  markAllRead: () => void;
  markNotificationRead: (id: string) => void;
  prefs: Prefs;
  setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
  draft: BookingDraft;
  setDraft: (patch: Partial<BookingDraft>) => void;
  resetDraft: (preselect?: { serviceIds?: string[]; packageId?: string }) => void;
  toasts: Toast[];
  pushToast: (title: string, body?: string) => void;
  dismissToast: (id: number) => void;
};

const Ctx = createContext<Store | null>(null);

const DEFAULT_PREFS: Prefs = {
  bookingUpdates: true,
  reminders: true,
  offers: false,
  language: "English",
  appearance: "System",
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([seedUser]);
  const [user, setUser] = useState<User | null>(() => {
    const id = readStorage("session");
    if (!id || id === "guest") return null;
    return [seedUser].find((u) => u.id === id) ?? null;
  });
  const [isGuest, setIsGuest] = useState(() => readStorage("session") === "guest");
  const [onboarded, setOnboarded] = useState(() => readStorage("onboarded") === "1");
  const [splashDone, setSplashDoneState] = useState(false);
  const [aircraft, setAircraft] = useState(seedAircraft);
  const [locations, setLocations] = useState(seedLocations);
  const [bookings, setBookings] = useState(seedBookings);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [draft, setDraftState] = useState<BookingDraft>(() => emptyDraft(seedUser));
  const [toasts, setToasts] = useState<Toast[]>([]);

  const value = useMemo<Store>(() => {
    const pushToast = (title: string, body?: string) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, title, body }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
    };

    return {
      user,
      isGuest,
      onboarded,
      splashDone,
      setSplashDone: () => setSplashDoneState(true),
      markOnboarded: () => {
        setOnboarded(true);
        writeStorage("onboarded", "1");
      },
      login: (email, password) => {
        const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
        if (!found || found.password !== password) return { ok: false, reason: "Invalid email or password." };
        setUser(found);
        setIsGuest(false);
        writeStorage("session", found.id);
        writeStorage("onboarded", "1");
        setOnboarded(true);
        setDraftState(emptyDraft(found));
        return { ok: true };
      },
      register: (input) => {
        if (users.some((u) => u.email.toLowerCase() === input.email.trim().toLowerCase())) {
          return { ok: false, reason: "An account with this email already exists." };
        }
        const created: User = { ...input, id: `u${Date.now()}`, email: input.email.trim().toLowerCase() };
        setUsers((list) => [...list, created]);
        setUser(created);
        setIsGuest(false);
        writeStorage("session", created.id);
        writeStorage("onboarded", "1");
        setOnboarded(true);
        setDraftState(emptyDraft(created));
        return { ok: true };
      },
      continueAsGuest: () => {
        setUser(null);
        setIsGuest(true);
        writeStorage("session", "guest");
        writeStorage("onboarded", "1");
        setOnboarded(true);
      },
      logout: () => {
        setUser(null);
        setIsGuest(false);
        clearStorage("session");
        setDraftState(emptyDraft(null));
      },
      updateUser: (patch) => {
        if (!user) return;
        const next = { ...user, ...patch };
        setUser(next);
        setUsers((list) => list.map((u) => (u.id === next.id ? next : u)));
      },
      deleteAccount: () => {
        if (user) setUsers((list) => list.filter((u) => u.id !== user.id));
        setUser(null);
        setIsGuest(false);
        clearStorage("session");
      },
      aircraft,
      addAircraft: (a) => setAircraft((list) => [...list, { ...a, id: `a${Date.now()}` }]),
      updateAircraft: (id, patch) =>
        setAircraft((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a))),
      removeAircraft: (id) => setAircraft((list) => list.filter((a) => a.id !== id)),
      locations,
      addLocation: (l) => setLocations((list) => [...list, { ...l, id: `l${Date.now()}` }]),
      removeLocation: (id) => setLocations((list) => list.filter((l) => l.id !== id)),
      bookings,
      addBooking: (b) => {
        const created: Booking = {
          ...b,
          id: `b${Date.now()}`,
          reference: nextBookingRef(bookings),
          status: b.status ?? "Pending",
        };
        setBookings((list) => [created, ...list]);
        return created;
      },
      updateBooking: (id, patch) =>
        setBookings((list) => list.map((b) => (b.id === id ? { ...b, ...patch } : b))),
      notifications,
      markAllRead: () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
      markNotificationRead: (id) =>
        setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n))),
      prefs,
      setPref: (key, value) => setPrefs((p) => ({ ...p, [key]: value })),
      draft,
      setDraft: (patch) => setDraftState((d) => ({ ...d, ...patch })),
      resetDraft: (preselect) => {
        const base = emptyDraft(user);
        setDraftState({
          ...base,
          serviceIds: preselect?.serviceIds ?? [],
          packageId: preselect?.packageId,
        });
      },
      toasts,
      pushToast,
      dismissToast: (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    };
  }, [user, isGuest, onboarded, splashDone, users, aircraft, locations, bookings, notifications, prefs, draft, toasts]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
