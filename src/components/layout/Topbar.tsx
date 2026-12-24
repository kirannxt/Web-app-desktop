"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { getCurrentFY } from "@/lib/format";
import { FONT_SIZE_OPTIONS, useFontSize } from "@/lib/font-size";
import { useDesktopUpdater } from "@/lib/updater";
import { ArrowLeft, Search, Plus, Bell, ChevronDown, Menu, Calendar, Type, Check, Minus, RefreshCw, Download } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { fontSize, setFontSize } = useFontSize();
  const updater = useDesktopUpdater();
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [fontOpen, setFontOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const fontRef = React.useRef<HTMLDivElement>(null);
  const visitedCountRef = React.useRef(0);
  const lastPathRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (lastPathRef.current !== pathname) {
      lastPathRef.current = pathname;
      visitedCountRef.current += 1;
    }
  }, [pathname]);

  const normalizedPath = pathname.endsWith("/") && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
  const canGoBack = normalizedPath !== "/dashboard";

  function handleBack() {
    if (!canGoBack) return;
    if (visitedCountRef.current > 1) {
      router.back();
    } else {
      router.push("/dashboard");
    }
  }

  React.useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setProfileOpen(false);
      if (fontRef.current && !fontRef.current.contains(e.target as Node)) setFontOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const currentFontIndex = FONT_SIZE_OPTIONS.findIndex((o) => o.value === fontSize);
  const currentFontOption = FONT_SIZE_OPTIONS[currentFontIndex] ?? FONT_SIZE_OPTIONS[1]!;

  function stepFontSize(delta: -1 | 1) {
    const nextIdx = Math.min(FONT_SIZE_OPTIONS.length - 1, Math.max(0, currentFontIndex + delta));
    const next = FONT_SIZE_OPTIONS[nextIdx];
    if (next) setFontSize(next.value);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-white/90 px-3 backdrop-blur-md sm:gap-3 sm:px-4">
      {/* Hamburger (mobile) */}
      <button onClick={onMenuClick} className="lg:hidden text-muted-foreground hover:text-foreground">
        <Menu className="size-5" />
      </button>

      {/* Back navigation (hidden on login page since Topbar is dashboard-only) */}
      <button
        type="button"
        onClick={handleBack}
        disabled={!canGoBack}
        aria-label="Go back"
        title={canGoBack ? "Go back" : "Already on Dashboard"}
        className={cn(
          "flex items-center gap-1.5 rounded-xl border border-border px-2.5 py-1.5 text-fluid-xs font-semibold transition",
          canGoBack
            ? "bg-surface-muted text-foreground hover:border-blue-300 hover:bg-blue-50"
            : "cursor-not-allowed bg-surface-muted/50 text-muted-foreground/50"
        )}
      >
        <ArrowLeft className="size-3.5" />
        <span className="hidden sm:inline">Back</span>
      </button>

      {/* Search */}
      <div className="relative hidden sm:flex flex-1 max-w-sm items-center">
        <Search className="absolute left-3 size-3.5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search invoices, parties, items…"
          className="w-full rounded-xl border border-border bg-surface-muted py-2 pl-9 pr-4 text-fluid-xs text-foreground placeholder:text-muted-foreground focus:border-[var(--brand)] focus:outline-none focus:ring-2 focus:ring-[var(--brand)]/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        {/* FY selector */}
        <div className="hidden md:flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-fluid-xs font-semibold text-muted-foreground">
          <Calendar className="size-3.5" />
          {getCurrentFY()}
        </div>

        {/* Action buttons */}
        <button
          className="hidden sm:flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-fluid-xs font-bold text-white transition hover:opacity-90"
          style={{ background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" }}
        >
          <Plus className="size-3.5" /> Sale
        </button>
        <button className="hidden sm:flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-1.5 text-fluid-xs font-bold text-white transition hover:bg-sky-700">
          <Plus className="size-3.5" /> Purchase
        </button>
        <button className="hidden md:flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-fluid-xs font-bold text-white transition hover:bg-indigo-700">
          <Plus className="size-3.5" /> Payment In
        </button>

        {/* Font size selector */}
        <div className="relative" ref={fontRef}>
          <button
            type="button"
            onClick={() => {
              setFontOpen((v) => !v);
              setProfileOpen(false);
            }}
            aria-label="Change font size"
            title={`Font size: ${currentFontOption.label}`}
            className="flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-fluid-xs font-semibold text-foreground transition hover:border-blue-300 hover:bg-blue-50"
          >
            <Type className="size-3.5 text-primary" />
            <span className="hidden sm:inline">{currentFontOption.shortLabel}</span>
            <ChevronDown className={cn("size-3 text-muted-foreground transition-transform", fontOpen && "rotate-180")} />
          </button>

          {fontOpen && (
            <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-2xl border border-border bg-white p-2 shadow-xl">
              <div className="mb-1.5 flex items-center justify-between border-b border-border px-2 pb-2">
                <span className="text-fluid-xs font-bold text-foreground">Font Size</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => stepFontSize(-1)}
                    disabled={currentFontIndex <= 0}
                    aria-label="Decrease font size"
                    className="rounded-lg border border-border p-1 text-muted-foreground hover:bg-surface-muted disabled:opacity-40"
                  >
                    <Minus className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepFontSize(1)}
                    disabled={currentFontIndex >= FONT_SIZE_OPTIONS.length - 1}
                    aria-label="Increase font size"
                    className="rounded-lg border border-border p-1 text-muted-foreground hover:bg-surface-muted disabled:opacity-40"
                  >
                    <Plus className="size-3" />
                  </button>
                </div>
              </div>
              <div className="space-y-0.5">
                {FONT_SIZE_OPTIONS.map((opt) => {
                  const selected = opt.value === fontSize;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setFontSize(opt.value);
                        setFontOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition",
                        selected
                          ? "bg-blue-50 font-semibold text-primary"
                          : "text-foreground hover:bg-surface-muted"
                      )}
                    >
                      <div>
                        <p className="text-fluid-xs font-semibold">{opt.label}</p>
                        <p className="text-[11px] text-muted-foreground">{opt.description}</p>
                      </div>
                      {selected && <Check className="size-3.5 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Desktop App Update option */}
        {updater.isDesktop && (
          updater.status === "downloaded" ? (
            <button
              type="button"
              onClick={() => void updater.installUpdate()}
              title={`Silently install v${updater.availableVersion ?? ""} and restart`}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-fluid-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <Download className="size-3.5" />
              <span className="hidden sm:inline">Update Ready</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void updater.checkForUpdates()}
              disabled={updater.status === "checking" || updater.status === "downloading"}
              title={
                updater.message ??
                (updater.version ? `Current version v${updater.version} · Check for updates` : "Check for updates")
              }
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-fluid-xs font-semibold transition",
                updater.status === "downloading"
                  ? "border-blue-300 bg-blue-50 text-primary"
                  : updater.status === "up-to-date"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-border bg-surface-muted text-foreground hover:border-blue-300 hover:bg-blue-50"
              )}
            >
              <RefreshCw
                className={cn(
                  "size-3.5",
                  (updater.status === "checking" || updater.status === "downloading") && "animate-spin text-primary"
                )}
              />
              <span className="hidden sm:inline">
                {updater.status === "checking"
                  ? "Checking…"
                  : updater.status === "downloading"
                    ? `${updater.percent}%`
                    : updater.status === "up-to-date"
                      ? "Up to date"
                      : "Update"}
              </span>
            </button>
          )
        )}

        {/* Notifications */}
        <button className="relative rounded-xl border border-border p-2 text-muted-foreground hover:text-foreground">
          <Bell className="size-4" />
          <span
            className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white"
            style={{ background: "var(--brand)" }}
          >
            3
          </span>
        </button>

        {/* Profile dropdown */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl border border-border px-2.5 py-1.5 text-fluid-xs font-semibold text-foreground hover:bg-surface-muted"
          >
            <div
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black text-white"
              style={{ background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" }}
            >
              {user?.name?.[0] ?? "U"}
            </div>
            <span className="hidden md:block max-w-[100px] truncate">{user?.name ?? "User"}</span>
            <ChevronDown className={cn("size-3 transition-transform", profileOpen && "rotate-180")} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-border bg-white p-1 shadow-xl">
              <div className="px-3 py-2 border-b border-border mb-1">
                <p className="text-fluid-xs font-bold text-foreground">{user?.name}</p>
                <p className="text-fluid-xs text-muted-foreground truncate">{user?.email}</p>
                <p className="text-fluid-xs text-muted-foreground">{user?.company}</p>
              </div>
              <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-fluid-xs text-muted-foreground hover:bg-surface-muted">
                Profile Settings
              </button>
              {updater.isDesktop && (
                <button
                  type="button"
                  onClick={() => {
                    if (updater.status === "downloaded") {
                      void updater.installUpdate();
                    } else {
                      void updater.checkForUpdates();
                    }
                  }}
                  disabled={updater.status === "checking" || updater.status === "downloading"}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-fluid-xs font-medium text-foreground hover:bg-surface-muted disabled:opacity-60"
                >
                  <span>
                    {updater.status === "downloaded"
                      ? `Restart & Update (v${updater.availableVersion ?? ""})`
                      : updater.status === "downloading"
                        ? `Downloading ${updater.percent}%…`
                        : updater.status === "checking"
                          ? "Checking for updates…"
                          : "Check for Updates"}
                  </span>
                  {updater.version && (
                    <span className="text-[10px] text-muted-foreground">v{updater.version}</span>
                  )}
                </button>
              )}
              <button
                onClick={signOut}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-fluid-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
