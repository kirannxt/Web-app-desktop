"use client";

import * as React from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { MOCK_CHART_DATA } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

type Filter = "both" | "sale" | "purchase";

const FILTERS: { label: string; value: Filter }[] = [
  { label: "Sale & Purchase", value: "both" },
  { label: "Sale Only", value: "sale" },
  { label: "Purchase Only", value: "purchase" },
];

export function SalesChart() {
  const [filter, setFilter] = React.useState<Filter>("both");

  const totalSale = MOCK_CHART_DATA.reduce((s, d) => s + d.sale, 0);
  const totalPurchase = MOCK_CHART_DATA.reduce((s, d) => s + d.purchase, 0);
  const growth = (((totalSale - totalPurchase) / totalPurchase) * 100).toFixed(1);

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-foreground">Sales & Purchase Overview</h3>
          <p className="text-xs text-muted-foreground">Current Financial Year</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "rounded-lg px-3 py-1 text-xs font-semibold transition",
                filter === f.value
                  ? "bg-foreground text-white"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary row */}
      <div className="mb-4 flex flex-wrap gap-4">
        {(filter === "both" || filter === "sale") && (
          <div>
            <p className="text-[11px] text-muted-foreground">Total Sales</p>
            <p className="text-base font-black text-blue-600">{formatINR(totalSale)}</p>
          </div>
        )}
        {(filter === "both" || filter === "purchase") && (
          <div>
            <p className="text-[11px] text-muted-foreground">Total Purchases</p>
            <p className="text-base font-black text-amber-600">{formatINR(totalPurchase)}</p>
          </div>
        )}
        {filter === "both" && (
          <div>
            <p className="text-[11px] text-muted-foreground">Gross Margin</p>
            <p className="text-base font-black text-emerald-600">+{growth}%</p>
          </div>
        )}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={MOCK_CHART_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradSale" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradPurchase" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false}
            tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip
            formatter={(value, name) => [formatINR(Number(value)), name === "sale" ? "Sales" : "Purchases"]}
            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
          />
          <Legend formatter={(v) => v === "sale" ? "Sales" : "Purchases"} wrapperStyle={{ fontSize: 12 }} />
          {(filter === "both" || filter === "sale") && (
            <Area type="monotone" dataKey="sale" stroke="#3b82f6" strokeWidth={2} fill="url(#gradSale)" dot={false} activeDot={{ r: 4 }} />
          )}
          {(filter === "both" || filter === "purchase") && (
            <Area type="monotone" dataKey="purchase" stroke="#f59e0b" strokeWidth={2} fill="url(#gradPurchase)" dot={false} activeDot={{ r: 4 }} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
