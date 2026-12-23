"use client";

import * as React from "react";
import { MOCK_TRANSACTIONS, type TxType, type TxStatus } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Download, ChevronLeft, ChevronRight } from "lucide-react";

const FILTERS: Array<TxType | "All"> = ["All", "Sale", "Purchase", "Payment In", "Payment Out", "Expense"];

const STATUS_STYLE: Record<TxStatus, string> = {
  Paid:    "bg-emerald-50 text-emerald-700",
  Unpaid:  "bg-red-50 text-red-600",
  Partial: "bg-amber-50 text-amber-700",
  Overdue: "bg-red-100 text-red-800",
};

const PAGE_SIZE = 5;

export function TransactionsTable() {
  const [filter, setFilter] = React.useState<TxType | "All">("All");
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");

  const filtered = MOCK_TRANSACTIONS.filter((t) => {
    const matchType = filter === "All" || t.type === filter;
    const q = search.toLowerCase();
    const matchSearch = !q || t.party.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  React.useEffect(() => { setPage(1); }, [filter, search]);

  return (
    <div className="rounded-2xl border border-border bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h3 className="text-fluid-base font-bold text-foreground">Recent Transactions</h3>
        <div className="flex items-center gap-2">
          <input
            type="search"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-36 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-fluid-xs focus:border-[var(--brand)] focus:outline-none"
          />
          <button className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-1.5 text-fluid-xs font-semibold text-muted-foreground hover:bg-surface-muted">
            <Download className="size-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-border px-5 py-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "shrink-0 rounded-lg px-3 py-1 text-fluid-xs font-semibold transition",
              filter === f ? "text-white" : "text-muted-foreground hover:bg-surface-muted"
            )}
            style={filter === f ? { background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" } : {}}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-surface-muted text-left text-muted-foreground">
              {["Date", "Ref No.", "Party", "Type", "Amount", "Outstanding", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 text-fluid-xs font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-fluid-sm text-muted-foreground">
                  No transactions found.
                </td>
              </tr>
            ) : paginated.map((tx) => (
              <tr key={tx.id} className="cursor-pointer border-b border-border transition hover:bg-surface-muted">
                <td className="px-4 py-3 text-fluid-xs text-muted-foreground">{tx.date}</td>
                <td className="px-4 py-3 text-fluid-xs font-semibold" style={{ color: "var(--brand)" }}>{tx.ref}</td>
                <td className="px-4 py-3 text-fluid-xs font-medium text-foreground">{tx.party}</td>
                <td className="px-4 py-3">
                  <span className="rounded-lg bg-surface-muted px-2 py-0.5 text-fluid-xs font-semibold text-foreground">{tx.type}</span>
                </td>
                <td className="px-4 py-3 text-fluid-xs font-bold text-foreground">{formatINR(tx.amount)}</td>
                <td className="px-4 py-3 text-fluid-xs font-semibold text-muted-foreground">
                  {tx.outstanding > 0 ? formatINR(tx.outstanding) : "—"}
                </td>
                <td className="px-4 py-3">
                  <span className={cn("rounded-full px-2.5 py-0.5 text-fluid-xs font-semibold", STATUS_STYLE[tx.status])}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <p className="text-fluid-xs text-muted-foreground">
          Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
        </p>
        <div className="flex items-center gap-1">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
            className="rounded-lg border border-border p-1.5 text-muted-foreground disabled:opacity-40 hover:bg-surface-muted">
            <ChevronLeft className="size-3.5" />
          </button>
          <span className="px-2 text-fluid-xs font-semibold">{page} / {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="rounded-lg border border-border p-1.5 text-muted-foreground disabled:opacity-40 hover:bg-surface-muted">
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
