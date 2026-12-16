"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, ShoppingCart, ShoppingBag, Users, Truck,
  ArrowDownCircle, ArrowUpCircle, Receipt, Package, Landmark,
  FileBarChart2, BookOpen, Settings, UserCircle, LogOut, ChevronLeft, X,
} from "lucide-react";

const NAV = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Sales", href: "/dashboard/sales", icon: ShoppingCart },
  { label: "Purchases", href: "/dashboard/purchases", icon: ShoppingBag },
  { label: "Parties / Customers", href: "/dashboard/parties", icon: Users },
  { label: "Suppliers", href: "/dashboard/suppliers", icon: Truck },
  { label: "Payments In", href: "/dashboard/payments-in", icon: ArrowDownCircle },
  { label: "Payments Out", href: "/dashboard/payments-out", icon: ArrowUpCircle },
  { label: "Expenses", href: "/dashboard/expenses", icon: Receipt },
  { label: "Stock Inventory", href: "/dashboard/stock", icon: Package },
  { label: "Cash & Bank", href: "/dashboard/cash-bank", icon: Landmark },
  { label: "GST Reports", href: "/dashboard/gst-reports", icon: FileBarChart2 },
  { label: "Accounting Reports", href: "/dashboard/reports", icon: BookOpen },
] as const;

const BOTTOM_NAV = [
  { label: "Business Settings", href: "/dashboard/settings", icon: Settings },
  { label: "User Profile", href: "/dashboard/profile", icon: UserCircle },
] as const;

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCollapse: (v: boolean) => void;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, mobileOpen, onCollapse, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { signOut } = useAuth();

  const NavItem = ({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        onClick={onMobileClose}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-fluid-sm font-medium transition-all duration-150",
          active
            ? "text-white shadow-md"
            : "text-slate-400 hover:bg-white/10 hover:text-white",
          collapsed && "justify-center px-2"
        )}
        style={active ? { background: "linear-gradient(135deg,#0d7377,#085f63)", boxShadow: "0 4px 12px rgba(13,115,119,0.45)" } : {}}
        title={collapsed ? label : undefined}
      >
        <Icon className="size-4 shrink-0" />
        {!collapsed && <span className="truncate">{label}</span>}
      </Link>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col" style={{ background: "linear-gradient(180deg,#0a1628 0%,#0d2137 100%)" }}>
      {/* Logo */}
      <div className={cn("flex items-center gap-3 border-b border-white/10 px-4 py-4", collapsed && "justify-center px-2")}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "linear-gradient(135deg,#0d7377,#085f63)" }}>
          <span className="text-base font-black text-white">S</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-fluid-sm font-black text-white">SaiBooks <span style={{ color: "#5eead4" }}>Pro</span></p>
            
            <p className="truncate text-fluid-xs text-slate-400">Billing & GST Accounting</p>
          </div>
        )}
        {!collapsed && (
          <button onClick={() => onCollapse(true)} className="ml-auto text-slate-400 hover:text-white lg:flex hidden">
            <ChevronLeft className="size-4" />
          </button>
        )}
      </div>

      {/* Main nav */}
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {NAV.map((item) => <NavItem key={item.href} {...item} />)}
      </nav>

      {/* Bottom nav */}
      <div className="border-t border-white/10 px-2 py-3 space-y-0.5">
        {BOTTOM_NAV.map((item) => <NavItem key={item.href} {...item} />)}
        <button
          onClick={() => { signOut(); onMobileClose(); }}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-all hover:bg-red-500/20 hover:text-red-400",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="size-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button onClick={() => onCollapse(false)} className="hidden lg:flex items-center justify-center py-3 text-slate-400 hover:text-white border-t border-white/10">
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
          collapsed ? "w-16" : "w-60"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onMobileClose} />
          <aside className="absolute left-0 top-0 h-full w-64 shadow-2xl">
            <button onClick={onMobileClose} className="absolute right-3 top-3 z-10 text-slate-400 hover:text-white">
              <X className="size-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
