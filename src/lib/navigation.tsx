import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type TabId = "home" | "services" | "book" | "bookings" | "profile";

export type ScreenId =
  | "splash"
  | "onboarding"
  | "auth"
  | "login"
  | "register"
  | "forgot"
  | "otp"
  | "home"
  | "services"
  | "bookings"
  | "profile"
  | "service-detail"
  | "booking-flow"
  | "booking-success"
  | "booking-detail"
  | "review"
  | "about"
  | "why-us"
  | "contact"
  | "notifications"
  | "faqs"
  | "terms"
  | "privacy"
  | "search"
  | "personal-info"
  | "my-aircraft"
  | "saved-locations"
  | "payment-methods"
  | "notification-settings"
  | "appearance"
  | "quote";

export type ScreenParams = Record<string, string | undefined>;

export type StackEntry = { id: ScreenId; params?: ScreenParams };

type Nav = {
  phase: "splash" | "onboarding" | "auth" | "app";
  setPhase: (p: Nav["phase"]) => void;
  tab: TabId;
  setTab: (t: TabId) => void;
  stack: StackEntry[];
  push: (id: ScreenId, params?: ScreenParams) => void;
  pop: () => void;
  replace: (id: ScreenId, params?: ScreenParams) => void;
  resetToTab: (t: TabId) => void;
  canGoBack: boolean;
  showTabBar: boolean;
  current: StackEntry | null;
};

const TAB_ROOT: Record<TabId, ScreenId> = {
  home: "home",
  services: "services",
  book: "booking-flow",
  bookings: "bookings",
  profile: "profile",
};

const HIDE_TAB: ScreenId[] = [
  "splash",
  "onboarding",
  "auth",
  "login",
  "register",
  "forgot",
  "otp",
  "service-detail",
  "booking-flow",
  "booking-success",
  "booking-detail",
  "review",
  "about",
  "why-us",
  "contact",
  "notifications",
  "faqs",
  "terms",
  "privacy",
  "search",
  "personal-info",
  "my-aircraft",
  "saved-locations",
  "payment-methods",
  "notification-settings",
  "appearance",
  "quote",
];

const Ctx = createContext<Nav | null>(null);

export function NavigationProvider({
  children,
  initialPhase = "splash",
}: {
  children: ReactNode;
  initialPhase?: Nav["phase"];
}) {
  const [phase, setPhase] = useState<Nav["phase"]>(initialPhase);
  const [tab, setTabState] = useState<TabId>("home");
  const [stack, setStack] = useState<StackEntry[]>([]);

  const setTab = useCallback((t: TabId) => {
    setTabState(t);
    setStack([]);
    if (t === "book") {
      setStack([{ id: "booking-flow" }]);
    }
  }, []);

  const push = useCallback((id: ScreenId, params?: ScreenParams) => {
    setStack((s) => [...s, { id, params }]);
  }, []);

  const pop = useCallback(() => {
    setStack((s) => {
      if (s.length === 0) return s;
      const next = s.slice(0, -1);
      if (tab === "book" && next.length === 0) {
        setTabState("home");
      }
      return next;
    });
  }, [tab]);

  const replace = useCallback((id: ScreenId, params?: ScreenParams) => {
    setStack((s) => {
      if (s.length === 0) return [{ id, params }];
      return [...s.slice(0, -1), { id, params }];
    });
  }, []);

  const resetToTab = useCallback((t: TabId) => {
    setTabState(t);
    setStack([]);
  }, []);

  const current: StackEntry | null =
    stack.length > 0 ? stack[stack.length - 1] : phase === "app" ? { id: TAB_ROOT[tab] } : null;

  const showTabBar =
    phase === "app" &&
    !!current &&
    !HIDE_TAB.includes(current.id) &&
    !(tab === "book" && stack.length > 0);

  // Book tab always hides tab bar while in flow; tab roots for other tabs show bar
  const showTabBarFinal =
    phase === "app" &&
    stack.length === 0 &&
    tab !== "book" &&
    ["home", "services", "bookings", "profile"].includes(tab);

  const value = useMemo<Nav>(
    () => ({
      phase,
      setPhase,
      tab,
      setTab,
      stack,
      push,
      pop,
      replace,
      resetToTab,
      canGoBack: stack.length > 0 || phase === "auth" && !["auth"].includes(current?.id ?? ""),
      showTabBar: showTabBarFinal || (showTabBar && stack.length === 0),
      current,
    }),
    [phase, tab, stack, setTab, push, pop, replace, resetToTab, current, showTabBar, showTabBarFinal],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNav() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNav must be used within NavigationProvider");
  return ctx;
}

export { TAB_ROOT };
