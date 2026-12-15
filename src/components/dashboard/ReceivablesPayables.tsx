import { MOCK_RECEIVABLES, MOCK_PAYABLES } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { Bell, BookOpen, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

function isOverdue(due: string): boolean {
  return new Date(due.split(" ").reverse().join("-")) < new Date();
}

interface Party { id: string; name: string; amount: number; date: string; due: string }

function PartyList({ items, type }: { items: Party[]; type: "receivable" | "payable" }) {
  const isRec = type === "receivable";
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">
          {isRec ? "Top Receivables" : "Top Payables"}
        </h3>
        <span className={cn("rounded-lg px-2.5 py-1 text-xs font-bold",
          isRec ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600")}>
          {formatINR(items.reduce((s, i) => s + i.amount, 0))}
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const overdue = isOverdue(item.due);
          return (
            <div key={item.id} className="rounded-xl border border-border p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">{item.name}</p>
                  <p className="text-[11px] text-muted-foreground">Due: {item.due}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={cn("text-xs font-black", isRec ? "text-emerald-700" : "text-red-600")}>
                    {formatINR(item.amount)}
                  </p>
                  {overdue && (
                    <span className="flex items-center gap-0.5 text-[10px] font-semibold text-red-500">
                      <AlertCircle className="size-2.5" /> Overdue
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-2 flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-border py-1 text-[11px] font-semibold text-muted-foreground hover:bg-surface-muted">
                  <Bell className="size-3" /> Remind
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-border py-1 text-[11px] font-semibold text-muted-foreground hover:bg-surface-muted">
                  <BookOpen className="size-3" /> Ledger
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ReceivablesPayables() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <PartyList items={MOCK_RECEIVABLES} type="receivable" />
      <PartyList items={MOCK_PAYABLES} type="payable" />
    </div>
  );
}
