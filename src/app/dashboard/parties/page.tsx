"use client";

import * as React from "react";
import { Plus, Search, Filter, Download, Settings, X, Info, Eye, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalTab = "gst" | "credit" | "additional";

function PartyIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-xs">
      <ellipse cx="170" cy="248" rx="100" ry="10" fill="#e2e8f0" />
      <rect x="80" y="30" width="180" height="190" rx="10" fill="#f1f5f9" />
      <rect x="90" y="40" width="160" height="170" rx="8" fill="#e2e8f0" />
      <rect x="55" y="20" width="190" height="185" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="1.5" />
      <rect x="55" y="20" width="190" height="28" rx="10" fill="#334155" />
      <rect x="55" y="34" width="190" height="14" fill="#334155" />
      <circle cx="74" cy="34" r="5" fill="#94a3b8" />
      <circle cx="88" cy="34" r="5" fill="#94a3b8" />
      <circle cx="102" cy="34" r="5" fill="#94a3b8" />
      <rect x="68" y="58" width="80" height="14" rx="4" fill="#f59e0b" />
      <rect x="158" y="58" width="74" height="14" rx="4" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1" />
      <circle cx="82" cy="95" r="10" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1.5" />
      <circle cx="82" cy="92" r="4" fill="#fcd34d" />
      <path d="M74 103 Q82 98 90 103" stroke="#fcd34d" strokeWidth="1.5" fill="none" />
      <rect x="98" y="88" width="110" height="8" rx="4" fill="#fde68a" />
      <rect x="98" y="100" width="80" height="6" rx="3" fill="#fef3c7" />
      <circle cx="82" cy="130" r="10" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1.5" />
      <circle cx="82" cy="127" r="4" fill="#fcd34d" />
      <path d="M74 138 Q82 133 90 138" stroke="#fcd34d" strokeWidth="1.5" fill="none" />
      <rect x="98" y="123" width="110" height="8" rx="4" fill="#fde68a" />
      <rect x="98" y="135" width="65" height="6" rx="3" fill="#fef3c7" />
      <rect x="55" y="185" width="190" height="20" rx="0" fill="#f59e0b" />
      <rect x="55" y="195" width="190" height="10" fill="#d97706" opacity="0.4" />
      <circle cx="218" cy="178" r="22" fill="#334155" />
      <line x1="218" y1="168" x2="218" y2="188" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <line x1="208" y1="178" x2="228" y2="178" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <circle cx="268" cy="155" r="48" fill="#fef3c7" stroke="#fcd34d" strokeWidth="2" />
      <rect x="248" y="168" width="40" height="30" rx="8" fill="#f59e0b" />
      <circle cx="268" cy="148" r="16" fill="#fde68a" />
      <path d="M252 145 Q255 130 268 128 Q281 130 284 145" fill="#1e293b" />
      <path d="M258 168 L268 178 L278 168" fill="white" />
      <path d="M288 165 Q300 148 295 138" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="295" cy="136" r="6" fill="#fde68a" />
    </svg>
  );
}

function AddPartyModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = React.useState<ModalTab>("gst");
  const [showDetailedAddress, setShowDetailedAddress] = React.useState(false);

  const TABS: { id: ModalTab; label: string; badge?: string }[] = [
    { id: "gst",        label: "GST & Address" },
    { id: "credit",     label: "Credit & Balance", badge: "New" },
    { id: "additional", label: "Additional Fields" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="flex w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl" style={{ maxHeight: "90vh" }}>

        {/* ── Header ── */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h3 className="text-fluid-lg font-black text-foreground">Add Party</h3>
          <div className="flex items-center gap-2">
            <button className="rounded-lg p-1.5 text-muted-foreground hover:bg-surface-muted">
              <Settings className="size-5" />
            </button>
            <button onClick={onClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-surface-muted">
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* ── Top 3 fields ── */}
        <div className="grid grid-cols-1 gap-4 px-6 pt-5 sm:grid-cols-3">
          {/* Party Name */}
          <div className="relative">
            <input
              autoFocus
              required
              type="text"
              placeholder=" "
              className="peer w-full rounded-lg border-2 border-blue-500 px-3 pb-2 pt-5 text-fluid-xs text-foreground focus:outline-none"
            />
            <label className="pointer-events-none absolute left-3 top-1 text-[11px] font-semibold text-blue-600">
              Party Name *
            </label>
          </div>

          {/* GSTIN */}
          <div className="relative">
            <input
              type="text"
              placeholder="GSTIN"
              className="w-full rounded-lg border border-border px-3 py-2.5 text-fluid-xs text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <Info className="absolute right-3 top-3 size-4 text-muted-foreground" />
          </div>

          {/* Phone */}
          <div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full rounded-lg border border-border px-3 py-2.5 text-fluid-xs text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="mt-5 flex gap-0 border-b border-border px-6">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex items-center gap-2 border-b-2 pb-2.5 pr-6 text-fluid-xs font-semibold transition-colors",
                tab === t.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t.label}
              {t.badge && (
                <span className="rounded px-1.5 py-0.5 text-[10px] font-bold text-white" style={{ background: "#e11d48" }}>
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {tab === "gst" && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {/* Left column */}
              <div className="space-y-4">
                {/* GST Type — label floats above inside the border */}
                <div className="relative">
                  <select className="peer w-full appearance-none rounded-lg border border-border bg-white px-3 pb-2 pt-5 text-fluid-xs text-foreground focus:border-blue-500 focus:outline-none">
                    <option>Unregistered/Consumer</option>
                    <option>Registered Business - Regular</option>
                    <option>Registered Business - Composition</option>
                    <option>Consumer</option>
                    <option>Overseas</option>
                    <option>Special Economic Zone</option>
                    <option>Deemed Export</option>
                  </select>
                  <label className="pointer-events-none absolute left-3 top-1 text-[11px] font-semibold text-muted-foreground">
                    GST Type
                  </label>
                  <ChevronDown className="pointer-events-none absolute right-3 top-4 size-4 text-muted-foreground" />
                </div>

                {/* State */}
                <div className="relative">
                  <select className="w-full appearance-none rounded-lg border border-border bg-white px-3 py-2.5 text-fluid-xs text-muted-foreground focus:border-blue-500 focus:outline-none">
                    <option value="">State</option>
                    <option>Andhra Pradesh</option>
                    <option>Karnataka</option>
                    <option>Maharashtra</option>
                    <option>Tamil Nadu</option>
                    <option>Telangana</option>
                    <option>Gujarat</option>
                    <option>Rajasthan</option>
                    <option>Delhi</option>
                    <option>Uttar Pradesh</option>
                    <option>West Bengal</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground" />
                </div>

                {/* Email */}
                <input
                  type="email"
                  placeholder="Email ID"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-fluid-xs placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Centre column — Billing Address */}
              <div className="space-y-3">
                <p className="text-fluid-xs font-bold text-foreground">Billing Address</p>
                <textarea
                  placeholder="Billing Address"
                  rows={5}
                  className="w-full resize-none rounded-lg border border-border px-3 py-2.5 text-fluid-xs placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowDetailedAddress((v) => !v)}
                  className="flex items-center gap-1.5 text-fluid-xs font-semibold text-blue-600 hover:underline"
                >
                  <Eye className="size-3.5" />
                  {showDetailedAddress ? "Hide Detailed Address" : "Show Detailed Address"}
                </button>

                {showDetailedAddress && (
                  <div className="grid grid-cols-2 gap-3">
                    {["Pincode", "City", "District", "Country"].map((f) => (
                      <input key={f} type="text" placeholder={f}
                        className="rounded-lg border border-border px-3 py-2 text-fluid-xs placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none" />
                    ))}
                  </div>
                )}
              </div>

              {/* Right column — Shipping Address */}
              <div className="space-y-3">
                <p className="text-fluid-xs font-bold text-foreground">Shipping Address</p>
                <button className="flex items-center gap-1.5 text-fluid-xs font-semibold text-blue-600 hover:underline">
                  <Plus className="size-3.5" /> Add New Address
                </button>
              </div>
            </div>
          )}

          {tab === "credit" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: "Opening Balance (₹)", placeholder: "0.00", type: "number" },
                { label: "Credit Limit (₹)", placeholder: "0.00", type: "number" },
                { label: "Credit Days", placeholder: "0", type: "number" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-fluid-xs font-semibold text-foreground">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder}
                    className="w-full rounded-lg border border-border px-3 py-2.5 text-fluid-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              ))}
            </div>
          )}

          {tab === "additional" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {["PAN Number", "Aadhar Number", "Website", "Notes"].map((f) => (
                <div key={f}>
                  <label className="mb-1.5 block text-fluid-xs font-semibold text-foreground">{f}</label>
                  <input type="text" placeholder={`Enter ${f}`}
                    className="w-full rounded-lg border border-border px-3 py-2.5 text-fluid-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border px-6 py-2.5 text-fluid-xs font-semibold text-foreground hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="button"
            className="rounded-xl border border-blue-600 px-6 py-2.5 text-fluid-xs font-bold text-blue-600 hover:bg-blue-50"
          >
            Save &amp; New
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-8 py-2.5 text-fluid-xs font-bold text-white transition hover:opacity-90"
            style={{ background: "#2563eb" }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PartiesPage() {
  const [showForm, setShowForm] = React.useState(false);

  return (
    <div className="flex h-full flex-col">
      {/* Page header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-fluid-xl font-black text-foreground">Parties</h2>
          <p className="text-fluid-xs text-muted-foreground">Manage your customers and suppliers</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden sm:flex items-center">
            <Search className="absolute left-3 size-3.5 text-muted-foreground" />
            <input type="search" placeholder="Search parties…"
              className="w-48 rounded-xl border border-border bg-white py-2 pl-9 pr-4 text-fluid-xs focus:border-[var(--brand)] focus:outline-none" />
          </div>
          <button className="flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-fluid-xs font-semibold text-muted-foreground hover:bg-surface-muted">
            <Filter className="size-3.5" /> Filter
          </button>
          <button className="flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-fluid-xs font-semibold text-muted-foreground hover:bg-surface-muted">
            <Download className="size-3.5" /> Export
          </button>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-fluid-xs font-bold text-white transition hover:opacity-90"
            style={{ background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" }}>
            <Plus className="size-3.5" /> Add Party
          </button>
        </div>
      </div>

      {/* Empty state */}
      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-border bg-white px-6 py-16 text-center shadow-sm">
        <div className="mb-8 flex items-center justify-center">
          <PartyIllustration />
        </div>
        <h3 className="text-fluid-2xl font-black text-foreground">Party Details</h3>
        <p className="mt-3 max-w-sm text-fluid-sm leading-relaxed text-muted-foreground">
          Add your customers and suppliers to manage your business easily.
          <br />
          Track payments and grow your business without any hassle!
        </p>
        <button
          onClick={() => setShowForm(true)}
          className="mt-8 flex items-center gap-2 rounded-full px-8 py-3 text-fluid-sm font-bold text-white shadow-lg transition hover:opacity-90 active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg,var(--brand),var(--brand-dark))", boxShadow: "0 6px 20px var(--brand-glow)" }}
        >
          <Plus className="size-4" /> Add Your First Party
        </button>
      </div>

      {showForm && <AddPartyModal onClose={() => setShowForm(false)} />}
    </div>
  );
}
