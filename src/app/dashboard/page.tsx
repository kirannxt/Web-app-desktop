"use client";

import * as React from "react";
import { useRequireAuth } from "@/lib/auth";
import { MOCK_SUMMARY } from "@/lib/mock-data";
import { formatINR, getCurrentFY } from "@/lib/format";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { CashBankCard } from "@/components/dashboard/CashBankCard";
import { StockCard } from "@/components/dashboard/StockCard";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { ReceivablesPayables } from "@/components/dashboard/ReceivablesPayables";
import { ShoppingCart, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const DATE_FILTERS = ["Today", "This Week", "This Month", "Last Month", "This FY", "Custom"] as const;
type DateFilter = (typeof DATE_FILTERS)[number];

export default function DashboardPage() {
  const user = useRequireAuth();
  const [dateFilter, setDateFilter] = React.useState<DateFilter>("This Month");

  if (!user.name) return null;

  return (
    <div className="space-y-5 pb-8">
      {/* Welcome + date filter */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-fluid-xl font-black text-foreground">
            Welcome back, {user.name.split(" ")[0]} 👋
          </h2>
          <p className="text-fluid-xs text-muted-foreground">
            {user.company} &nbsp;·&nbsp; {getCurrentFY()}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DATE_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setDateFilter(f)}
              className={cn(
                "flex items-center gap-1 rounded-xl px-3 py-1.5 text-fluid-xs font-semibold transition",
                dateFilter === f
                  ? "text-white shadow-sm"
                  : "border border-border bg-white text-muted-foreground hover:text-foreground"
              )}
              style={dateFilter === f ? { background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" } : {}}
            >
              {f === "Custom" && <Calendar className="size-3" />}
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Sale"
          value={formatINR(MOCK_SUMMARY.totalSale)}
          sub={`${MOCK_SUMMARY.invoiceCount} invoices raised`}
          badge={`↑ ${MOCK_SUMMARY.saleGrowth}% growth`}
          badgeColor="bg-blue-50 text-blue-700"
          accent=""
          accentStyle={{ background: "linear-gradient(180deg,#3b82f6,#1d4ed8)" }}
          icon={<ShoppingCart className="size-5" />}
          action={{ label: "View Sales" }}
        />
        <StatCard
          title="You'll Get (Receivable)"
          value={formatINR(MOCK_SUMMARY.totalReceivable)}
          sub={`${MOCK_SUMMARY.receivableParties} pending parties`}
          accent=""
          accentStyle={{ background: "linear-gradient(180deg,#0284c7,#0369a1)" }}
          icon={<TrendingUp className="size-5" />}
          action={{ label: "Collect Now" }}
        />
        <StatCard
          title="You'll Give (Payable)"
          value={formatINR(MOCK_SUMMARY.totalPayable)}
          sub={`${MOCK_SUMMARY.payableSuppliers} pending suppliers`}
          accent=""
          accentStyle={{ background: "linear-gradient(180deg,#f59e0b,#d97706)" }}
          icon={<TrendingDown className="size-5" />}
          action={{ label: "View Payables" }}
        />
      </div>

      {/* Chart */}
      <SalesChart />

      {/* Cash/Bank + Stock */}
      <div className="grid gap-4 lg:grid-cols-2">
        <CashBankCard />
        <StockCard />
      </div>

      {/* Transactions */}
      <TransactionsTable />

      {/* Receivables + Payables */}
      <ReceivablesPayables />
    </div>
  );
}
