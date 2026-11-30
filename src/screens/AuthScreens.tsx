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
    <ScreenContainer className="bg-navy text-white" bottomPad={false}>
      <div className="relative min-h-full overflow-hidden">
        <img
          src={images.heroHangar}
          alt=""
          className="pointer-events-none absolute inset-0 h-[42%] w-full object-cover opacity-45"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/85 to-navy" />
        <div className="relative z-10 flex min-h-full flex-col">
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

function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-4 mb-[max(16px,env(safe-area-inset-bottom))] rounded-[24px] border border-white/10 bg-[#0B1524]/92 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      {children}
    </div>
  );
}

function Divider({ label = "or" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <span className="h-px flex-1 bg-white/10" />
      <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/40">
        {label}
      </span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}

export function AuthChoiceScreen() {
  const { continueAsGuest } = useApp();
  const { push, setPhase, resetToTab } = useNav();

  return (
    <AuthShell>
      <div className="flex flex-1 flex-col px-4 pb-2 pt-4">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <img src={images.logoWhite} alt="Brioso Detail LLC" className="h-auto w-[168px]" />
          <p className="mt-4 text-[14px] tracking-wide text-white/70">{CONTACT.tagline}</p>
          <h1 className="mt-8 max-w-[16ch] text-[28px] font-semibold leading-tight tracking-tight text-white">
            Aircraft care,{" "}
            <span className="font-light text-white/80">precisely booked.</span>
          </h1>
        </div>
        <AuthCard>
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
  const { login, pushToast, continueAsGuest } = useApp();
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
      <div className="flex flex-1 flex-col pt-2">
        <div className="px-6 pb-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Welcome back
          </p>
          <h1 className="mt-2 text-[32px] font-semibold leading-tight tracking-tight text-white">
            Log in
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-white/60">
            Access bookings, aircraft, and hangar scheduling.
          </p>
        </div>

        <AuthCard>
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
                className="pressable absolute right-2 top-[34px] flex h-11 w-11 items-center justify-center text-white/50"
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

            <Divider />

            <Button
              full
              className="border border-white/12 bg-white/6 text-white"
              onClick={() => pushToast("Continue with Apple", "Demo only — use email login.")}
            >
              Continue with Apple
            </Button>
            <Button
              full
              className="border border-white/12 bg-white/6 text-white"
              onClick={() => pushToast("Continue with Google", "Demo only — use email login.")}
            >
              Continue with Google
            </Button>

            <p className="pt-1 text-center text-[14px] text-white/55">
              New here?{" "}
              <button
                type="button"
                className="font-semibold text-white"
                onClick={() => push("register")}
              >
                Create Account
              </button>
            </p>
            <button
              type="button"
              className="pressable flex h-11 w-full items-center justify-center text-[14px] text-white/40"
              onClick={() => {
                continueAsGuest();
                setPhase("app");
                resetToTab("home");
              }}
            >
              Continue as Guest
            </button>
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
      <div className="px-6 pb-3">
        <h1 className="text-[28px] font-semibold tracking-tight text-white">Join Brioso</h1>
        <p className="mt-2 text-[15px] text-white/60">
          Create an account to book detailing for your aircraft.
        </p>
      </div>
      <AuthCard>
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
          <p className="text-center text-[14px] text-white/50">
            Already have an account?{" "}
            <button type="button" className="font-semibold text-white" onClick={pop}>
              Log In
            </button>
          </p>
        </div>
      </AuthCard>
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
      <div className="px-6 pb-3">
        <h1 className="text-[28px] font-semibold tracking-tight text-white">
          {sent ? "Check your email" : "Forgot password"}
        </h1>
        <p className="mt-2 text-[15px] text-white/60">
          {sent
            ? `We sent reset instructions to ${email || "your email"}.`
            : "Enter your account email and we’ll send a secure reset link."}
        </p>
      </div>
      <AuthCard>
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
      <div className="px-6 pb-3">
        <h1 className="text-[28px] font-semibold tracking-tight text-white">Enter code</h1>
        <p className="mt-2 text-[15px] text-white/60">
          Type the 6-digit verification code sent to your email.
        </p>
      </div>
      <AuthCard>
        <div className="flex justify-between gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => onDigit(i, e.target.value)}
              className="h-14 w-11 rounded-xl border border-white/12 bg-white/8 text-center text-[22px] font-semibold text-white outline-none focus:shadow-[0_0_0_2px_#EB2127]"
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
    </AuthShell>
  );
}
