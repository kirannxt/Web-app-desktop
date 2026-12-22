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
  icon: React.ElementType;
  href?: string;          // if set → direct link (no expand)
  action?: "add";         // shows + icon instead of chevron
  children?: NavLeaf[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Home",
    icon: Home,
    href: "/dashboard",
  },
  {
    label: "Parties",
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
      className="flex h-full flex-col"
      style={{ background: "linear-gradient(180deg,#0a1628 0%,#0d2137 100%)" }}
    >
      {/* ── Logo ── */}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-white/10 px-4 py-4",
          collapsed && "justify-center px-2"
        )}
      >
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ background: "linear-gradient(135deg,#0d7377,#085f63)" }}
        >
          <span className="text-base font-black text-white">S</span>
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="text-fluid-sm font-black text-white">
              SaiBooks <span style={{ color: "#5eead4" }}>Pro</span>
            </p>
            <p className="truncate text-fluid-xs text-slate-400">Billing & GST Accounting</p>
          </div>
        )}
        {!collapsed && (
          <button
            onClick={() => onCollapse(true)}
            className="ml-auto hidden text-slate-400 hover:text-white lg:flex"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
      </div>

      {/* ── Search / Command bar ── */}
      {!collapsed && (
        <div className="px-3 pt-3 pb-1">
          <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-fluid-xs font-medium text-slate-300 transition hover:bg-white/10"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}>
            <Search className="size-3.5 shrink-0 text-slate-400" />
            <span className="flex-1 text-left text-slate-400">Open Anything</span>
            <kbd className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-slate-500"
              style={{ background: "rgba(255,255,255,0.08)" }}>
              Ctrl+F
            </kbd>
          </button>
        </div>
      )}

      {/* ── Main nav ── */}
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
        {NAV_GROUPS.map((group) => {
          const Icon = group.icon;
          const active = isGroupActive(group);
          const isOpen = open[group.label];

          // Direct link (no children)
          if (group.href && !group.children) {
            return (
              <Link
                key={group.label}
                href={group.href}
                onClick={onMobileClose}
                title={collapsed ? group.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-fluid-sm font-medium transition-all duration-150",
                  active
                    ? "bg-white/15 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="size-[18px] shrink-0" />
                {!collapsed && <span>{group.label}</span>}
              </Link>
            );
          }

          // Expandable group
          return (
            <div key={group.label}>
              <button
                onClick={() => !collapsed && toggle(group.label)}
                title={collapsed ? group.label : undefined}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-fluid-sm font-medium transition-all duration-150",
                  active
                    ? "bg-white/15 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="size-[18px] shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{group.label}</span>
                    {group.action === "add" ? (
                      <Plus className="size-3.5 text-slate-400" />
                    ) : (
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-slate-400 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    )}
                  </>
                )}
              </button>

              {/* Children */}
              {!collapsed && isOpen && group.children && (
                <div className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                  {group.children.map((child) => {
                    const childActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onMobileClose}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-fluid-xs font-medium transition-all",
                          childActive
                            ? "text-white"
                            : "text-slate-400 hover:bg-white/10 hover:text-white"
                        )}
                        style={childActive ? { color: "#5eead4" } : {}}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* ── Bottom: logout ── */}
      <div className="border-t border-white/10 px-2 py-3">
        <button
          onClick={() => { signOut(); onMobileClose(); }}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-fluid-sm font-medium text-slate-400 transition-all hover:bg-red-500/20 hover:text-red-400",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="size-[18px] shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button
          onClick={() => onCollapse(false)}
          className="hidden items-center justify-center border-t border-white/10 py-3 text-slate-400 hover:text-white lg:flex"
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
