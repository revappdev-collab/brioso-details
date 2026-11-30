import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  AppHeader,
  ArrowCTA,
  Button,
  Input,
  ScreenContainer,
  Switch,
} from "@/components/native";
import { images } from "@/lib/images";
import { CONTACT } from "@/lib/mock-data";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const sheetCardClass =
  "mx-0 mt-auto max-h-[72%] rounded-t-[28px] rounded-b-none border-x-0 border-b-0 px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-6";

function AuthShell({
  children,
  title,
  onBack,
}: {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
}) {
  return (
    <ScreenContainer className="bg-navy text-white" bottomPad={false} scroll={false}>
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
        <img
          src={images.heroHangar}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/75 to-navy" />
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          {onBack ? (
            <AppHeader title={title} onBack={onBack} light transparent hairline={false} />
          ) : (
            <div className="safe-top h-1" />
          )}
          {children}
        </div>
      </div>
    </ScreenContainer>
  );
}

function AuthCard({
  children,
  className,
  scroll = false,
}: {
  children: React.ReactNode;
  className?: string;
  scroll?: boolean;
}) {
  return (
    <div
      className={cn(
        "border border-white/10 bg-[#0B1524]/94 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl",
        className,
      )}
    >
      <div className={cn(scroll && "no-scrollbar max-h-[calc(72dvh-24px)] overflow-y-auto")}>
        {children}
      </div>
    </div>
  );
}

function AuthHero({
  eyebrow,
  title,
  body,
  logo,
}: {
  eyebrow: string;
  title: string;
  body: string;
  logo?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-end px-6 pb-8 pt-4 text-center">
      {logo && (
        <img src={images.logoWhite} alt="Brioso Detail LLC" className="mb-5 h-auto w-[220px]" />
      )}
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">{eyebrow}</p>
      <h1 className="mt-2 text-[32px] font-semibold leading-tight tracking-tight text-white">{title}</h1>
      <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-white/60">{body}</p>
    </div>
  );
}

export function AuthChoiceScreen() {
  const { continueAsGuest } = useApp();
  const { push, setPhase, resetToTab } = useNav();

  return (
    <AuthShell>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <img src={images.logoWhite} alt="Brioso Detail LLC" className="h-auto w-[168px]" />
          <p className="mt-4 text-[14px] tracking-wide text-white/70">{CONTACT.tagline}</p>
          <h1 className="mt-8 max-w-[16ch] text-[28px] font-semibold leading-tight tracking-tight text-white">
            Aircraft care,{" "}
            <span className="font-light text-white/80">precisely booked.</span>
          </h1>
        </div>
        <AuthCard className={sheetCardClass}>
          <ArrowCTA full onClick={() => push("login")}>
            Log In
          </ArrowCTA>
          <Button
            full
            className="mt-3 border border-white/15 bg-white/8 text-white"
            onClick={() => push("register")}
          >
            Create Account
          </Button>
          <button
            type="button"
            className="pressable mt-4 flex h-11 w-full items-center justify-center text-[15px] font-medium text-white/60"
            onClick={() => {
              continueAsGuest();
              setPhase("app");
              resetToTab("home");
            }}
          >
            Continue as Guest
          </button>
        </AuthCard>
      </div>
    </AuthShell>
  );
}

export function LoginScreen() {
  const { login, pushToast } = useApp();
  const { push, setPhase, resetToTab } = useNav();
  const [email, setEmail] = useState("michael.carter@example.com");
  const [password, setPassword] = useState("demo1234");
  const [show, setShow] = useState(false);

  const submit = () => {
    const res = login(email.trim() || "michael.carter@example.com", password || "demo1234");
    if (!res.ok) {
      login("michael.carter@example.com", "demo1234");
    }
    pushToast("Welcome back", "You're signed in.");
    setPhase("app");
    resetToTab("home");
  };

  return (
    <AuthShell>
      <div className="flex min-h-0 flex-1 flex-col">
        <AuthHero
          logo
          eyebrow="Welcome back"
          title="Log in"
          body="Access bookings, aircraft, and hangar scheduling."
        />
        <AuthCard className={sheetCardClass}>
          <div className="space-y-4">
            <Input
              tone="dark"
              label="Email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onClear={() => setEmail("")}
              placeholder="you@company.com"
            />
            <div className="relative">
              <Input
                tone="dark"
                label="Password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow((s) => !s)}
                className="pressable absolute right-1 top-[30px] flex h-11 w-11 items-center justify-center text-white/50"
              >
                {show ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <button
              type="button"
              className="pressable min-h-11 text-[14px] font-medium text-white/70"
              onClick={() => push("forgot")}
            >
              Forgot password?
            </button>
            <ArrowCTA full onClick={submit}>
              Log In
            </ArrowCTA>
            <p className="pb-1 pt-1 text-center text-[14px] text-white/55">
              New here?{" "}
              <button
                type="button"
                className="font-semibold text-white"
                onClick={() => push("register")}
              >
                Create Account
              </button>
            </p>
          </div>
        </AuthCard>
      </div>
    </AuthShell>
  );
}

export function RegisterScreen() {
  const { register, pushToast, login } = useApp();
  const { pop, push, setPhase, resetToTab } = useNav();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accepted, setAccepted] = useState(true);

  const submit = () => {
    const res = register({
      name: name.trim() || "New Client",
      email: email.trim() || `client${Date.now()}@example.com`,
      phone: phone.trim() || "+1 (000) 000-0000",
      company: company.trim() || undefined,
      password: password || confirm || "demo1234",
    });
    if (!res.ok) {
      login("michael.carter@example.com", "demo1234");
    }
    pushToast("Account created", "Welcome to Brioso Detail LLC.");
    setPhase("app");
    resetToTab("home");
  };

  return (
    <AuthShell title="Create Account" onBack={pop}>
      <div className="flex min-h-0 flex-1 flex-col">
        <AuthHero
          eyebrow="Get started"
          title="Join Brioso"
          body="Create an account to book detailing for your aircraft."
        />
        <AuthCard className={sheetCardClass} scroll>
          <div className="space-y-3.5">
            <Input tone="dark" label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Michael Carter" />
            <Input tone="dark" label="Email" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
            <Input tone="dark" label="Phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (310) 555-0142" />
            <Input tone="dark" label="Company / Operator" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Optional" />
            <Input tone="dark" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Input tone="dark" label="Confirm Password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium text-white">Accept Terms & Privacy</p>
                <p className="text-[12px] text-white/45">
                  <button type="button" className="text-white/80" onClick={() => push("terms")}>
                    Terms
                  </button>{" "}
                  and{" "}
                  <button type="button" className="text-white/80" onClick={() => push("privacy")}>
                    Privacy
                  </button>
                </p>
              </div>
              <Switch checked={accepted} onChange={setAccepted} label="Accept terms" />
            </div>
            <ArrowCTA full onClick={submit}>
              Create Account
            </ArrowCTA>
            <p className="pb-1 text-center text-[14px] text-white/50">
              Already have an account?{" "}
              <button type="button" className="font-semibold text-white" onClick={pop}>
                Log In
              </button>
            </p>
          </div>
        </AuthCard>
      </div>
    </AuthShell>
  );
}

export function ForgotPasswordScreen() {
  const { pushToast } = useApp();
  const { pop, push } = useNav();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    setSent(true);
    pushToast("Email sent", "Check your inbox for a reset link.");
  };

  return (
    <AuthShell title="Reset" onBack={pop}>
      <div className="flex min-h-0 flex-1 flex-col">
        <AuthHero
          eyebrow="Account recovery"
          title={sent ? "Check your email" : "Forgot password"}
          body={
            sent
              ? `We sent reset instructions to ${email || "your email"}.`
              : "Enter your account email and we’ll send a secure reset link."
          }
        />
        <AuthCard className={sheetCardClass}>
          {!sent ? (
            <div className="space-y-4">
              <Input
                tone="dark"
                label="Email"
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
              <ArrowCTA full onClick={submit}>
                Send Reset Link
              </ArrowCTA>
            </div>
          ) : (
            <div className="space-y-3">
              <ArrowCTA full onClick={() => push("otp")}>
                Enter OTP
              </ArrowCTA>
              <Button full className="border border-white/12 bg-transparent text-white" onClick={pop}>
                Back to Log In
              </Button>
            </div>
          )}
        </AuthCard>
      </div>
    </AuthShell>
  );
}

export function OtpScreen() {
  const { pushToast } = useApp();
  const { pop, setPhase, resetToTab } = useNav();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [seconds]);

  const onDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (d && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const verify = () => {
    pushToast("Verified", "Your identity was confirmed.");
    setPhase("app");
    resetToTab("home");
  };

  return (
    <AuthShell title="Verify" onBack={pop}>
      <div className="flex min-h-0 flex-1 flex-col">
        <AuthHero
          eyebrow="Verification"
          title="Enter code"
          body="Type the 6-digit verification code sent to your email."
        />
        <AuthCard className={sheetCardClass}>
          <div className="flex justify-between gap-2">
            {digits.map((d, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => onDigit(i, e.target.value)}
                className="h-14 w-11 rounded-xl border-2 border-white/12 bg-white/8 text-center text-[22px] font-semibold text-white outline-none transition-[border-color,box-shadow] focus:border-primary focus:shadow-[inset_0_0_0_1px_#EB2127]"
              />
            ))}
          </div>
          <p className="mt-4 text-center text-[14px] text-white/50">
            {seconds > 0 ? (
              <>Resend in {seconds}s</>
            ) : (
              <button
                type="button"
                className="font-semibold text-white"
                onClick={() => {
                  setSeconds(30);
                  pushToast("Code resent");
                }}
              >
                Resend code
              </button>
            )}
          </p>
          <div className="mt-6">
            <ArrowCTA full onClick={verify}>
              Verify
            </ArrowCTA>
          </div>
        </AuthCard>
      </div>
    </AuthShell>
  );
}
