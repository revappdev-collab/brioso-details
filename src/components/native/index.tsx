import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Home,
  CalendarDays,
  Briefcase,
  UserRound,
  X,
  Star,
  Search,
  Plane,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";
import type { TabId } from "@/lib/navigation";
import type { BookingStatus } from "@/lib/mock-data";

/* ─── Screen shell ─── */
export function ScreenContainer({
  children,
  className,
  padded = false,
  scroll = true,
  onScroll,
  bottomPad = true,
  tabBar = false,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  scroll?: boolean;
  onScroll?: (scrollTop: number) => void;
  bottomPad?: boolean;
  tabBar?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-0 flex-1 flex-col bg-background text-foreground",
        className,
      )}
    >
      <div
        className={cn(
          "no-scrollbar min-h-0 flex-1",
          scroll ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden",
          padded && "px-4",
          bottomPad && (tabBar ? "pb-[calc(76px+env(safe-area-inset-bottom)+16px)]" : "pb-[max(16px,env(safe-area-inset-bottom))]"),
        )}
        onScroll={(e) => onScroll?.((e.target as HTMLDivElement).scrollTop)}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Headers ─── */
export function BackButton({
  label = "Back",
  onClick,
  light,
  showLabel = true,
}: {
  label?: string;
  onClick: () => void;
  light?: boolean;
  showLabel?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "pressable relative inline-flex h-11 min-h-11 min-w-[52px] items-center gap-0.5 py-1 pl-1 pr-3 text-[17px]",
        light ? "text-white" : "text-brand",
      )}
    >
      {/* Transparent expanded hit area so the control is easy to click/tap */}
      <span className="absolute inset-0" aria-hidden />
      <ChevronLeft size={28} strokeWidth={2.2} className="-ml-1 relative" />
      {showLabel && <span className="relative -ml-0.5 font-normal text-[17px]">{label}</span>}
    </button>
  );
}

export function AppHeader({
  title,
  onBack,
  backLabel = "Back",
  right,
  transparent,
  light,
  blur = true,
  hairline = true,
  large = false,
}: {
  title?: string;
  onBack?: () => void;
  backLabel?: string;
  right?: ReactNode;
  transparent?: boolean;
  light?: boolean;
  blur?: boolean;
  hairline?: boolean;
  large?: boolean;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 shrink-0 safe-top",
        transparent
          ? "bg-transparent"
          : light
            ? "bg-navy/95 backdrop-blur-xl"
            : blur
              ? "bg-white/92 backdrop-blur-xl"
              : "bg-background",
        hairline &&
          !transparent &&
          (light ? "border-b-[0.5px] border-white/10" : "border-b-[0.5px] border-hairline"),
      )}
    >
      <div className="relative flex h-11 items-center px-1">
        <div className="z-10 flex min-w-[70px] max-w-[38%] items-center">
          {onBack && (
            <BackButton
              label={backLabel}
              onClick={onBack}
              light={light}
              showLabel={backLabel.length <= 8}
            />
          )}
        </div>
        {title && !large && (
          <h1
            className={cn(
              "pointer-events-none absolute inset-x-16 truncate text-center text-[17px] font-semibold tracking-[-0.01em]",
              light ? "text-white" : "text-foreground",
            )}
          >
            {title}
          </h1>
        )}
        <div className="z-10 ml-auto flex min-w-[70px] items-center justify-end gap-1 pr-2">
          {right}
        </div>
      </div>
      {large && title && (
        <div className="px-4 pb-2 pt-0.5">
          <h1
            className={cn(
              "text-[34px] font-bold leading-[1.1] tracking-tight",
              light ? "text-white" : "text-foreground",
            )}
          >
            {title}
          </h1>
        </div>
      )}
    </header>
  );
}

export function LargeTitleHeader({
  title,
  collapsed,
  right,
  subtitle,
}: {
  title: string;
  collapsed?: boolean;
  right?: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "sticky top-0 z-40 safe-top transition-colors",
        collapsed ? "bg-white/85 backdrop-blur-xl border-b-[0.5px] border-hairline" : "bg-background",
      )}
    >
      <div className="flex h-11 items-center justify-end px-4">{right}</div>
      <div
        className={cn(
          "overflow-hidden px-4 transition-all duration-200",
          collapsed ? "max-h-0 opacity-0" : "max-h-20 pb-2 opacity-100",
        )}
      >
        <h1 className="text-[34px] font-bold leading-[1.15] tracking-tight text-foreground">{title}</h1>
        {subtitle}
      </div>
      {collapsed && (
        <div className="absolute inset-x-0 top-[max(47px,env(safe-area-inset-top))] flex h-11 items-center justify-center">
          <span className="text-[17px] font-semibold">{title}</span>
        </div>
      )}
    </div>
  );
}

/* ─── Tab bar ─── */
const tabs: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "services", label: "Services", icon: Briefcase },
  { id: "book", label: "Book", icon: CalendarDays },
  { id: "bookings", label: "Bookings", icon: Plane },
  { id: "profile", label: "Profile", icon: UserRound },
];

export function BottomTabBar({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (t: TabId) => void;
}) {
  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-50 border-t-[0.5px] border-white/10 bg-navy pt-3 pb-[max(12px,env(safe-area-inset-bottom))]"
    >
      <div className="flex h-[52px]">
        {tabs.map((t) => {
          const Icon = t.icon;
          const on = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className="pressable flex flex-1 flex-col items-center justify-center gap-1"
              aria-current={on ? "page" : undefined}
            >
              <Icon
                size={24}
                strokeWidth={on ? 0 : 1.8}
                fill={on ? "currentColor" : "none"}
                className={on ? "text-[#FF4F55]" : "text-white/55"}
              />
              <span
                className={cn(
                  "text-[10px] leading-none tracking-wide",
                  on ? "font-semibold text-[#FF4F55]" : "font-medium text-white/55",
                )}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* ─── Buttons ─── */
export function Button({
  children,
  variant = "primary",
  full,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "text" | "danger" | "ghost";
  full?: boolean;
}) {
  const styles = {
    primary: "bg-primary text-white",
    secondary: "bg-soft text-brand",
    text: "bg-transparent text-primary",
    danger: "bg-transparent text-primary",
    ghost: "bg-transparent text-foreground",
  }[variant];
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "pressable inline-flex h-[50px] items-center justify-center gap-2 rounded-[14px] px-5 text-[17px] font-semibold disabled:opacity-40",
        styles,
        full && "w-full",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ArrowCTA({
  children,
  onClick,
  className,
  disabled,
  full,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  full?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "pressable relative inline-flex items-center disabled:opacity-40",
        full && "w-full",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex h-[50px] items-center justify-center rounded-full bg-primary pr-14 pl-7 text-[17px] font-semibold text-white shadow-[0_8px_20px_rgba(235,33,39,0.28)]",
          full && "w-full",
        )}
      >
        {children}
      </span>
      {/* Transparent expanded hit target (56px) around the 44px arrow circle */}
      <span
        aria-hidden
        className="absolute right-0 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center"
      >
        <span className="pointer-events-none inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-[0_4px_12px_rgba(40,37,96,0.35)]">
          <ArrowUpRight size={20} strokeWidth={2.4} />
        </span>
      </span>
    </button>
  );
}

export function IconBadge({
  children,
  className,
  size = 44,
}: {
  children: ReactNode;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-accent text-white",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {children}
    </span>
  );
}

/* ─── Inputs ─── */
export function Input({
  label,
  error,
  className,
  onClear,
  tone = "light",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  onClear?: () => void;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <label className="block w-full">
      {label && (
        <span
          className={cn(
            "mb-1.5 block text-[13px] font-medium uppercase tracking-wide",
            dark ? "text-white/55" : "text-muted-foreground",
          )}
        >
          {label}
        </span>
      )}
      <div className="relative">
        <input
          {...props}
          className={cn(
            "h-[50px] w-full rounded-xl border-2 px-4 text-[16px] outline-none transition-[border-color,box-shadow]",
            dark
              ? "border-white/10 bg-white/8 text-white placeholder:text-white/35 focus:border-primary focus:shadow-[inset_0_0_0_1px_#EB2127]"
              : "border-transparent bg-soft text-foreground placeholder:text-muted-foreground/70 focus:border-navy focus:shadow-[inset_0_0_0_1px_#282560]",
            error && "border-primary shadow-[inset_0_0_0_1px_#EB2127]",
            (onClear || props.type === "password") && "pr-11",
            className,
          )}
        />
        {onClear && !!props.value && (
          <button
            type="button"
            aria-label="Clear"
            onClick={onClear}
            className={cn(
              "absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full",
              dark ? "text-white/50" : "text-muted-foreground",
            )}
          >
            <X size={16} />
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-[13px] text-accent">{error}</p>}
    </label>
  );
}

export function TextArea({
  label,
  error,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-[13px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
      )}
      <textarea
        {...props}
        className={cn(
          "min-h-[120px] w-full resize-none rounded-xl border-2 border-transparent bg-soft px-4 py-3 text-[16px] text-foreground outline-none transition-[border-color,box-shadow] focus:border-navy focus:shadow-[inset_0_0_0_1px_#282560]",
          error && "border-primary shadow-[inset_0_0_0_1px_#EB2127]",
          className,
        )}
      />
      {error && <p className="mt-1.5 text-[13px] text-accent">{error}</p>}
    </label>
  );
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border-2 border-transparent bg-soft pl-10 pr-10 text-[16px] outline-none transition-[border-color,box-shadow] focus:border-navy focus:shadow-[inset_0_0_0_1px_#282560]"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center"
        >
          <X size={16} className="text-muted-foreground" />
        </button>
      )}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-[#e5e5ea]",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] left-[2px] h-[27px] w-[27px] rounded-full bg-white shadow transition-transform",
          checked && "translate-x-[20px]",
        )}
      />
    </button>
  );
}

export function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex rounded-[9px] bg-[#767680]/12 p-0.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={cn(
            "pressable h-8 flex-1 rounded-[7px] text-[13px] font-semibold transition-all",
            value === o ? "bg-white text-foreground shadow-sm" : "text-foreground/70",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/* ─── Chips & badges ─── */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const tone: Record<BookingStatus, string> = {
    Pending: "bg-[#FFF4D6] text-warning",
    Confirmed: "bg-[#E8F5EE] text-success",
    "In Progress": "bg-soft text-primary",
    Completed: "bg-[#E8F5EE] text-success",
    Cancelled: "bg-[#FCE8E8] text-accent",
  };
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[12px] font-semibold", tone[status])}>
      {status}
    </span>
  );
}

export function RatingStars({ rating = 5, size = 16 }: { rating?: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-accent text-accent" : "text-hairline"}
        />
      ))}
    </div>
  );
}

export function Avatar({
  name,
  size = 44,
}: {
  name: string;
  size?: number;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="inline-flex items-center justify-center rounded-full bg-navy text-white font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-label={name}
    >
      {initials}
    </span>
  );
}

/* ─── Lists & cards ─── */
export function Card({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "w-full rounded-2xl border-[0.5px] border-hairline bg-card text-left shadow-[0_1px_2px_rgba(2,10,20,0.04)]",
        onClick && "pressable",
        className,
      )}
    >
      {children}
    </Comp>
  );
}

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  onClick,
  destructive,
}: {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
  destructive?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        "flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left",
        onClick && "pressable",
      )}
    >
      {leading}
      <div className="min-w-0 flex-1">
        <p className={cn("text-[17px]", destructive ? "text-accent" : "text-foreground")}>{title}</p>
        {subtitle && <p className="mt-0.5 text-[13px] text-muted-foreground">{subtitle}</p>}
      </div>
      {trailing ?? (onClick && !destructive ? <ChevronRight size={18} className="text-muted-foreground/60" /> : null)}
    </button>
  );
}

export function GroupedList({
  header,
  children,
  className,
}: {
  header?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      {header && (
        <p className="mb-1.5 px-4 text-[13px] font-normal uppercase tracking-wide text-muted-foreground">
          {header}
        </p>
      )}
      <div className="overflow-hidden rounded-2xl bg-soft/70 [&_>_*+*]:border-t-[0.5px] [&_>_*+*]:border-hairline">
        {children}
      </div>
    </div>
  );
}

/* ─── Stepper / calendar / slots ─── */
export function Stepper({ step, total }: { step: number; total: number }) {
  return (
    <div className="px-4 py-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[13px] font-medium text-muted-foreground">
          Step {step} of {total}
        </p>
        <p className="text-[13px] font-semibold text-primary">{Math.round((step / total) * 100)}%</p>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-soft">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function DatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (iso: string) => void;
}) {
  const base = value ? new Date(value + "T12:00:00") : new Date();
  const [month, setMonth] = useState(new Date(base.getFullYear(), base.getMonth(), 1));
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const startDow = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const cells: (number | null)[] = [
    ...Array.from({ length: startDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const label = month.toLocaleString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="rounded-2xl border-[0.5px] border-hairline bg-white p-3">
      <div className="mb-3 flex items-center justify-between px-1">
        <button
          type="button"
          className="pressable flex h-11 w-11 items-center justify-center text-primary"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
        >
          <ChevronLeft size={20} />
        </button>
        <p className="text-[17px] font-semibold">{label}</p>
        <button
          type="button"
          className="pressable flex h-11 w-11 items-center justify-center text-primary"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-muted-foreground">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="py-1">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const iso = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const selected = value === iso;
          const today = new Date();
          const isPast =
            new Date(iso + "T12:00:00").setHours(0, 0, 0, 0) <
            new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
          return (
            <button
              key={i}
              type="button"
              disabled={isPast}
              onClick={() => onChange(iso)}
              className={cn(
                "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-[16px]",
                selected && "bg-primary text-white",
                !selected && !isPast && "pressable text-foreground",
                isPast && "text-muted-foreground/40",
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TimeSlotGrid({
  value,
  onChange,
  slots,
}: {
  value: string;
  onChange: (v: string) => void;
  slots: readonly string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {slots.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className={cn(
            "pressable h-12 rounded-xl border-[0.5px] text-[15px] font-semibold",
            value === s
              ? "border-primary bg-primary text-white"
              : "border-hairline bg-soft text-foreground",
          )}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

/* ─── Sheet / Dialog / Toast ─── */
export function Sheet({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[80] flex flex-col justify-end">
      <button
        type="button"
        aria-label="Dismiss"
        className="anim-fade-dim absolute inset-0 bg-navy/40"
        onClick={onClose}
      />
      <div className="anim-sheet-up relative max-h-[88%] overflow-hidden rounded-t-[20px] bg-white safe-bottom">
        <div className="flex justify-center pt-2 pb-1">
          <span className="h-1.5 w-9 rounded-full bg-[#D1D1D6]" />
        </div>
        {title && (
          <div className="flex items-center justify-between px-4 pb-2">
            <h2 className="text-[17px] font-semibold">{title}</h2>
            <button type="button" aria-label="Close" onClick={onClose} className="pressable flex h-11 w-11 items-center justify-center">
              <X size={20} />
            </button>
          </div>
        )}
        <div className="no-scrollbar max-h-[70dvh] overflow-y-auto px-4 pb-4">{children}</div>
      </div>
    </div>
  );
}

export function Dialog({
  open,
  title,
  message,
  actions,
}: {
  open: boolean;
  title: string;
  message?: string;
  actions: { label: string; onClick: () => void; destructive?: boolean; bold?: boolean }[];
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[90] flex items-center justify-center px-10">
      <div className="anim-fade-dim absolute inset-0 bg-navy/40" />
      <div className="relative w-full max-w-[280px] overflow-hidden rounded-[14px] bg-white/95 backdrop-blur-xl">
        <div className="px-4 pb-3 pt-5 text-center">
          <h3 className="text-[17px] font-semibold">{title}</h3>
          {message && <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{message}</p>}
        </div>
        <div className="border-t-[0.5px] border-hairline">
          {actions.map((a, i) => (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className={cn(
                "pressable flex h-11 w-full items-center justify-center text-[17px] border-t-[0.5px] border-hairline first:border-t-0",
                a.destructive ? "text-accent" : "text-primary",
                a.bold && "font-semibold",
                i > 0 && "border-t-[0.5px]",
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ToastHost({
  toasts,
  onDismiss,
  aboveTab,
}: {
  toasts: { id: number; title: string; body?: string }[];
  onDismiss: (id: number) => void;
  aboveTab?: boolean;
}) {
  if (!toasts.length) return null;
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-3 z-[100] flex flex-col gap-2",
        aboveTab ? "bottom-[calc(76px+env(safe-area-inset-bottom)+12px)]" : "bottom-[max(16px,env(safe-area-inset-bottom))]",
      )}
    >
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onDismiss(t.id)}
          className="anim-toast pointer-events-auto flex min-h-12 items-center rounded-2xl bg-navy/95 px-4 py-3 text-left text-white shadow-lg"
        >
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold">{t.title}</p>
            {t.body && <p className="text-[13px] text-white/70">{t.body}</p>}
          </div>
        </button>
      ))}
    </div>
  );
}

/* ─── Misc ─── */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

export function EmptyState({
  image,
  title,
  body,
  action,
}: {
  image?: string;
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-8 py-16 text-center">
      {image && (
        <img src={image} alt="" className="mb-6 h-36 w-full max-w-[240px] rounded-2xl object-cover" />
      )}
      <h3 className="text-[20px] font-semibold">{title}</h3>
      {body && <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function PageControl({
  count,
  index,
  light,
}: {
  count: number;
  index: number;
  light?: boolean;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-2 rounded-full transition-all",
            i === index
              ? light
                ? "w-5 bg-white"
                : "w-4 bg-primary"
              : light
                ? "w-2 bg-white/35"
                : "w-2 bg-hairline",
          )}
        />
      ))}
    </div>
  );
}

export function ImageCarousel({ images, className }: { images: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / (el.clientWidth * 0.75));
      setIndex(Math.min(images.length - 1, Math.max(0, i)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [images.length]);
  return (
    <div>
      <div ref={ref} className={cn("no-scrollbar flex gap-3 overflow-x-auto px-4 snap-x snap-mandatory", className)}>
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="h-44 w-[78%] shrink-0 snap-center rounded-2xl object-cover"
          />
        ))}
      </div>
      <div className="mt-3">
        <PageControl count={images.length} index={index} />
      </div>
    </div>
  );
}

export function Headline({
  light,
  bold,
  className,
}: {
  light: string;
  bold: string;
  className?: string;
}) {
  return (
    <h2 className={cn("text-[22px] uppercase leading-[1.2] tracking-tight", className)}>
      <span className="font-light">{light} </span>
      <span className="font-bold">{bold}</span>
    </h2>
  );
}

export function CheckboxRow({
  checked,
  onChange,
  title,
  subtitle,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  subtitle?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="pressable flex min-h-14 w-full items-center gap-3 rounded-2xl border-[0.5px] border-hairline bg-white px-4 py-3 text-left"
    >
      <span
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-md border-2",
          checked ? "border-primary bg-primary text-white" : "border-hairline bg-white",
        )}
      >
        {checked && <Check size={14} strokeWidth={3} />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[17px] font-medium">{title}</p>
        {subtitle && <p className="text-[13px] text-muted-foreground">{subtitle}</p>}
      </div>
    </button>
  );
}

export function StickyActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 border-t-[0.5px] border-hairline bg-white/95 px-4 pt-3 backdrop-blur-xl safe-bottom">
      <div className="pb-3">{children}</div>
    </div>
  );
}
