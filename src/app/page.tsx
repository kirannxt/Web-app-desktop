import { LoginForm } from "@/features/auth/LoginForm";
import {
  FileText,
  BarChart3,
  ShieldCheck,
  Zap,
  Receipt,
  TrendingUp,
} from "lucide-react";

const FEATURES = [
  { icon: Receipt, label: "GST Invoicing", desc: "GSTIN-compliant bills in seconds" },
  { icon: BarChart3, label: "P&L Reports", desc: "Real-time profit & loss insights" },
  { icon: FileText, label: "E-Way Bills", desc: "Generate & track e-way bills" },
  { icon: TrendingUp, label: "Sales Analytics", desc: "Visual dashboards & trends" },
  { icon: ShieldCheck, label: "Audit Ready", desc: "Organised records for CA filing" },
  { icon: Zap, label: "Fast Billing", desc: "Create invoices in under 30 s" },
];

export default function LoginPage() {
  return (
    <div
      className="relative flex min-h-screen w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #dde8ff 0%, #ede8ff 40%, #fce8f0 70%, #fff0f3 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #a5b4fc, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #f9a8d4, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/3 h-64 w-64 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #c0152a, transparent 70%)" }}
      />

      {/* ── Left branding panel (desktop only) ── */}
      <div className="relative hidden flex-col justify-between p-10 lg:flex lg:w-[52%] xl:w-[55%]">
        {/* Top brand mark */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              background: "linear-gradient(135deg, #c0152a 0%, #8b0e1c 100%)",
              boxShadow: "0 6px 20px rgba(192,21,42,0.35)",
            }}
          >
            <span className="text-base font-black text-white">S</span>
          </div>
          <div>
            <p className="text-sm font-black tracking-tight text-foreground">
              SaiBooks <span style={{ color: "var(--brand)" }}>Pro</span>
            </p>
            <p className="text-[10px] text-muted-foreground">Billing &amp; GST Accounting</p>
          </div>
        </div>

        {/* Centre hero text */}
        <div className="max-w-md">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ background: "linear-gradient(90deg, #c0152a, #8b0e1c)" }}
          >
            <Zap className="size-3" /> Trusted by Sai Sign &amp; Graphics
          </div>
          <h2 className="text-4xl font-black leading-tight tracking-tight text-foreground xl:text-5xl">
            Smart Billing,<br />
            <span style={{ color: "var(--brand)" }}>Zero Hassle.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Manage invoices, GST returns, and business analytics — all from one
            powerful platform built for Indian businesses.
          </p>

          {/* Feature grid */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {FEATURES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-start gap-3 rounded-2xl border border-white/60 bg-white/50 p-3.5 backdrop-blur-sm"
              >
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "var(--brand-light)" }}
                >
                  <Icon className="size-4" style={{ color: "var(--brand)" }} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">{label}</p>
                  <p className="text-[11px] text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Sai Sign &amp; Graphics · All rights reserved
        </p>
      </div>

      {/* ── Right login panel ── */}
      <div className="flex w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-[48%] xl:w-[45%]">
        <div
          className="w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-7 shadow-2xl backdrop-blur-xl sm:p-9"
          style={{ boxShadow: "0 24px 64px rgba(15,23,42,0.12)" }}
        >
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
