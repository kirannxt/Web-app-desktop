"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  Home, Users, ShoppingBag, ShoppingCart, TrendingUp,
  Landmark, BarChart2, RefreshCw, Wrench, Settings,
  ChevronDown, Plus, Search, X, ChevronLeft, LogOut,
} from "lucide-react";

// ── Nav structure matching the reference image ──────────────────────────────
type NavLeaf = { label: string; href: string };
type NavGroup = {
  label: string;
  section?: string;
  icon: React.ElementType;
  href?: string;          // if set → direct link (no expand)
  action?: "add";         // shows + icon instead of chevron
  children?: NavLeaf[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Home",
    section: "Overview",
    icon: Home,
    href: "/dashboard",
  },
  {
    label: "Parties",
    section: "Operations",
    icon: Users,
    children: [
      { label: "Party Details", href: "/dashboard/parties" },
    ],
  },
  {
    label: "Items",
    icon: ShoppingBag,
    action: "add",
    children: [
      { label: "All Items",         href: "/dashboard/stock" },
      { label: "Low Stock",         href: "/dashboard/stock/low-stock" },
    ],
  },
  {
    label: "Sale",
    icon: ShoppingCart,
    children: [
      { label: "Sales Invoices",    href: "/dashboard/sales" },
      { label: "Payments In",       href: "/dashboard/payments-in" },
      { label: "Credit Notes",      href: "/dashboard/sales/credit-notes" },
    ],
  },
  {
    label: "Purchase & Expense",
    icon: TrendingUp,
    children: [
      { label: "Purchase Bills",    href: "/dashboard/purchases" },
      { label: "Payments Out",      href: "/dashboard/payments-out" },
      { label: "Expenses",          href: "/dashboard/expenses" },
      { label: "Debit Notes",       href: "/dashboard/purchases/debit-notes" },
    ],
  },
  {
    label: "Cash & Bank",
    section: "Finance & Insights",
    icon: Landmark,
    children: [
      { label: "Overview",          href: "/dashboard/cash-bank" },
      { label: "Bank Accounts",     href: "/dashboard/cash-bank/accounts" },
      { label: "Cheques",           href: "/dashboard/cash-bank/cheques" },
    ],
  },
  {
    label: "Reports",
    icon: BarChart2,
    href: "/dashboard/reports",
  },
  {
    label: "Sync, Share & Backup",
    section: "System",
    icon: RefreshCw,
    children: [
      { label: "Backup Data",       href: "/dashboard/backup" },
      { label: "Share Reports",     href: "/dashboard/share" },
    ],
  },
  {
    label: "Utilities",
    icon: Wrench,
    children: [
      { label: "User Profile",      href: "/dashboard/profile" },
      { label: "Business Settings", href: "/dashboard/settings" },
    ],
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCollapse: (v: boolean) => void;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, mobileOpen, onCollapse, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { signOut } = useAuth();

  // Track which groups are open
  const [open, setOpen] = React.useState<Record<string, boolean>>({});
  const toggle = (label: string) =>
    setOpen((prev) => ({ ...prev, [label]: !prev[label] }));

  // Auto-open the group that contains the active route
  React.useEffect(() => {
    NAV_GROUPS.forEach((g) => {
      if (g.children?.some((c) => pathname.startsWith(c.href))) {
        setOpen((prev) => ({ ...prev, [g.label]: true }));
      }
    });
  }, [pathname]);

  const isGroupActive = (g: NavGroup) =>
    g.href
      ? pathname === g.href
      : !!g.children?.some((c) => pathname.startsWith(c.href));

  const sidebarContent = (
    <div
      className="flex h-full flex-col border-r border-blue-900/25 shadow-xl"
      style={{
        background: "linear-gradient(180deg, var(--sidebar-from) 0%, var(--sidebar-via) 52%, var(--sidebar-to) 100%)",
      }}
    >
      {/* ── Logo ── */}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-white/15 bg-white/[0.04] px-4 py-4",
          collapsed && "justify-center px-2"
        )}
      >
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/25 shadow-md"
          style={{
            background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
            boxShadow: "0 4px 16px rgba(59, 130, 246, 0.45)",
          }}
        >
          <span className="text-base font-black text-white">S</span>
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-fluid-sm font-extrabold tracking-tight text-white">
                SaiBooks
              </p>
              <span
                className="rounded-md bg-sky-300/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-sky-200/30"
                style={{ color: "var(--sidebar-accent)" }}
              >
                Pro
              </span>
            </div>
            <p className="truncate text-fluid-xs font-medium text-sky-100/85">
              Billing &amp; GST Suite
            </p>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={() => onCollapse(true)}
            aria-label="Collapse sidebar"
            className="ml-auto hidden rounded-lg p-1 text-sky-100/80 transition hover:bg-white/10 hover:text-white lg:flex"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
      </div>

      {/* ── Search / Command bar ── */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-1">
          <button
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-fluid-xs font-medium text-white/90 transition hover:bg-white/15"
            style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)" }}
          >
            <Search className="size-3.5 shrink-0 text-sky-200" />
            <span className="flex-1 text-left text-sky-50/90">Quick Search</span>
            <kbd
              className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-sky-100"
              style={{ background: "rgba(255,255,255,0.14)" }}
            >
              Ctrl+F
            </kbd>
          </button>
        </div>
      )}

      {/* ── Main nav ── */}
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-2.5 py-2 space-y-0.5">
        {NAV_GROUPS.map((group) => {
          const Icon = group.icon;
          const active = isGroupActive(group);
          const isOpen = open[group.label];
          const sectionHeader = !collapsed && group.section ? (
            <p className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-sky-200/75">
              {group.section}
            </p>
          ) : null;

          // Direct link (no children)
          if (group.href && !group.children) {
            return (
              <React.Fragment key={group.label}>
                {sectionHeader}
                <Link
                  href={group.href}
                  onClick={onMobileClose}
                  title={collapsed ? group.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-fluid-sm transition-all duration-150",
                    active
                      ? "bg-white/20 font-semibold text-white shadow-xs ring-1 ring-white/30"
                      : "font-medium text-white/90 hover:bg-white/12 hover:text-white",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <Icon className={cn("size-[18px] shrink-0", active ? "text-sky-200" : "text-sky-100/85")} />
                  {!collapsed && <span>{group.label}</span>}
                </Link>
              </React.Fragment>
            );
          }

          // Expandable group
          return (
            <div key={group.label}>
              {sectionHeader}
              <button
                onClick={() => !collapsed && toggle(group.label)}
                title={collapsed ? group.label : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-fluid-sm transition-all duration-150",
                  active
                    ? "bg-white/20 font-semibold text-white shadow-xs ring-1 ring-white/30"
                    : "font-medium text-white/90 hover:bg-white/12 hover:text-white",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className={cn("size-[18px] shrink-0", active ? "text-sky-200" : "text-sky-100/85")} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{group.label}</span>
                    {group.action === "add" ? (
                      <Plus className="size-3.5 text-sky-200/85" />
                    ) : (
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-sky-200/85 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    )}
                  </>
                )}
              </button>

              {/* Children */}
              {!collapsed && isOpen && group.children && (
                <div className="ml-4 mt-1 space-y-0.5 border-l border-white/20 pl-3">
                  {group.children.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onMobileClose}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-2 text-fluid-xs transition-all",
                          childActive
                            ? "bg-white/20 font-semibold text-white"
                            : "font-medium text-sky-100/85 hover:bg-white/12 hover:text-white"
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full transition-colors",
                            childActive ? "bg-sky-300" : "bg-white/35"
                          )}
                        />
                        <span>{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* ── Bottom: workspace & logout ── */}
      <div className="border-t border-white/15 bg-black/10 px-2.5 py-3">
        {!collapsed && (
          <div className="mb-2 rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15">
            <p className="truncate text-[11px] font-bold text-white">Sai Sign &amp; Graphics</p>
            <p className="truncate text-[10px] font-medium text-sky-200/85">Desktop &amp; Web Workspace</p>
          </div>
        )}
        <button
          onClick={() => { signOut(); onMobileClose(); }}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-fluid-sm font-semibold text-sky-50/90 transition-all hover:bg-red-500/25 hover:text-white",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="size-[18px] shrink-0 text-red-200" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          onClick={() => onCollapse(false)}
          aria-label="Expand sidebar"
          className="hidden items-center justify-center border-t border-white/15 py-3 text-sky-100/80 hover:bg-white/10 hover:text-white lg:flex"
        >
          <ChevronLeft className="size-4 rotate-180" />
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col h-screen sticky top-0 shrink-0 transition-all duration-300",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <aside className="absolute left-0 top-0 h-full w-64 shadow-2xl">
            <button
              onClick={onMobileClose}
              className="absolute right-3 top-3 z-10 text-slate-400 hover:text-white"
            >
              <X className="size-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
