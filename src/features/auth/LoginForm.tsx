"use client";

import * as React from "react";
import { Eye, EyeOff, Loader2, Lock, Smartphone, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Tab = "password" | "pin";

interface FormState {
  identifier: string;
  password: string;
  remember: boolean;
}

interface Errors {
  identifier?: string;
  password?: string;
  pin?: string;
  form?: string;
}

function getCurrentFY(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  return month >= 4
    ? `FY ${year}–${String(year + 1).slice(2)}`
    : `FY ${year - 1}–${String(year).slice(2)}`;
}

export function LoginForm() {
  const [tab, setTab] = React.useState<Tab>("password");
  const [form, setForm] = React.useState<FormState>({
    identifier: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [pinDigits, setPinDigits] = React.useState(["", "", "", ""]);

  const pinRefs = [
    React.useRef<HTMLInputElement>(null),
    React.useRef<HTMLInputElement>(null),
    React.useRef<HTMLInputElement>(null),
    React.useRef<HTMLInputElement>(null),
  ];

  function set<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined, form: undefined }));
  }

  function validate(): boolean {
    const e: Errors = {};
    if (!form.identifier.trim()) {
      e.identifier = "Email or mobile number is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.identifier) &&
      !/^\d{10}$/.test(form.identifier)
    ) {
      e.identifier = "Enter a valid email or 10-digit mobile number.";
    }
    if (tab === "password") {
      if (!form.password) e.password = "Password is required.";
      else if (form.password.length < 6) e.password = "Minimum 6 characters.";
    } else {
      if (pinDigits.join("").length < 4) e.pin = "Enter your 4-digit PIN.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: replace with real API call — e.g. signIn({ identifier, password/pin })
      await new Promise((r) => setTimeout(r, 1500));
      setErrors({ form: "Authentication service not yet connected." });
    } finally {
      setLoading(false);
    }
  }

  function handlePinInput(index: number, value: string) {
    if (!/^\d?$/.test(value)) return;
    const next = [...pinDigits];
    next[index] = value;
    setPinDigits(next);
    setErrors((e) => ({ ...e, pin: undefined, form: undefined }));
    if (value && index < 3) pinRefs[index + 1]!.current?.focus();
  }

  function handlePinKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !pinDigits[index] && index > 0) {
      pinRefs[index - 1]!.current?.focus();
    }
  }

  return (
    <div className="w-full">
      {/* Logo + Brand */}
      <div className="mb-6 flex flex-col items-center gap-1">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg"
            style={{
              background: "linear-gradient(135deg, #c0152a 0%, #8b0e1c 100%)",
              boxShadow: "0 8px 24px rgba(192,21,42,0.35)",
            }}
          >
            <span className="text-xl font-black text-white">S</span>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-foreground">
              SaiBooks{" "}
              <span style={{ color: "var(--brand)" }}>Pro</span>
            </h1>
            <p className="text-xs font-medium text-muted-foreground">
              Billing &amp; GST Accounting
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-base font-semibold text-foreground">
          Sign in to your business
        </p>
        <p className="text-xs text-muted-foreground">
          Sai Sign &amp; Graphics &nbsp;·&nbsp; {getCurrentFY()}
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex rounded-xl p-1" style={{ background: "var(--surface-muted)" }}>
        {(["password", "pin"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => { setTab(t); setErrors({}); setPinDigits(["", "", "", ""]); }}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all duration-200",
              tab === t
                ? "bg-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            style={tab === t ? { color: "var(--brand)" } : {}}
          >
            {t === "password" ? (
              <><Mail className="size-3.5" /> Email / Mobile</>
            ) : (
              <><Smartphone className="size-3.5" /> 4-Digit PIN</>
            )}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Identifier */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Email or Mobile Number
          </label>
          <Input
            type="text"
            placeholder="you@example.com or 9876543210"
            value={form.identifier}
            onChange={(e) => set("identifier", e.target.value)}
            error={errors.identifier}
            autoComplete="username"
            inputMode="email"
          />
        </div>

        {/* Password tab */}
        {tab === "password" && (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-foreground">Password</label>
              <button
                type="button"
                className="text-xs font-medium hover:underline"
                style={{ color: "var(--brand)" }}
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                error={errors.password}
                autoComplete="current-password"
                className="pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
        )}

        {/* PIN tab */}
        {tab === "pin" && (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-foreground">4-Digit Quick PIN</label>
              <button
                type="button"
                className="text-xs font-medium hover:underline"
                style={{ color: "var(--brand)" }}
              >
                Forgot PIN?
              </button>
            </div>
            <div className="flex gap-3">
              {pinDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={pinRefs[i]}
                  type="password"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinInput(i, e.target.value)}
                  onKeyDown={(e) => handlePinKeyDown(i, e)}
                  className={cn(
                    "h-12 w-full rounded-xl border bg-white text-center text-lg font-bold",
                    "transition-all focus:outline-none",
                    errors.pin ? "border-red-400" : "border-border"
                  )}
                  style={
                    !errors.pin
                      ? { "--tw-ring-color": "var(--brand)" } as React.CSSProperties
                      : {}
                  }
                />
              ))}
            </div>
            {errors.pin && <p className="mt-1 text-xs text-red-500">{errors.pin}</p>}
          </div>
        )}

        {/* Remember me */}
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={form.remember}
            onChange={(e) => set("remember", e.target.checked)}
            className="h-4 w-4 rounded border-border"
            style={{ accentColor: "var(--brand)" }}
          />
          <span className="text-xs text-muted-foreground">Remember me on this device</span>
        </label>

        {/* Form-level error */}
        {errors.form && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
            {errors.form}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: "linear-gradient(135deg, #c0152a 0%, #8b0e1c 100%)",
            boxShadow: "0 4px 16px rgba(192,21,42,0.30)",
          }}
        >
          {loading ? (
            <><Loader2 className="size-4 animate-spin" /> Signing in…</>
          ) : (
            <><Lock className="size-4" /> Sign In to Dashboard</>
          )}
        </button>
      </form>

      {/* Footer info */}
      <div className="mt-6 flex flex-col items-center gap-1 border-t pt-4" style={{ borderColor: "var(--border)" }}>
        <p className="text-[11px] text-muted-foreground">
          🔒 Secure session &nbsp;·&nbsp; v1.0.0 &nbsp;·&nbsp; {getCurrentFY()}
        </p>
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} Sai Sign &amp; Graphics. All rights reserved.
        </p>
      </div>
    </div>
  );
}
