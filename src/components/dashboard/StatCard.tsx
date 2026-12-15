import * as React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  sub?: string;
  badge?: string;
  badgeColor?: string;
  accent: string; // tailwind bg class or inline style color
  accentStyle?: React.CSSProperties;
  icon: React.ReactNode;
  action?: { label: string; onClick?: () => void };
  className?: string;
}

export function StatCard({ title, value, sub, badge, badgeColor, accent, accentStyle, icon, action, className }: StatCardProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm border border-border", className)}>
      {/* Accent strip */}
      <div className={cn("absolute left-0 top-0 h-full w-1 rounded-l-2xl", accent)} style={accentStyle} />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
          <p className="mt-1 text-2xl font-black text-foreground">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>}
          {badge && (
            <span className={cn("mt-2 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold", badgeColor)}>
              {badge}
            </span>
          )}
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl" style={accentStyle ? { background: accentStyle.background as string, opacity: 0.15 } : {}}>
          <div style={accentStyle ? { color: accentStyle.background as string, opacity: 1 } : {}}>
            {icon}
          </div>
        </div>
      </div>

      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 w-full rounded-xl py-2 text-xs font-bold text-white transition hover:opacity-90"
          style={accentStyle}
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
