import { MOCK_STOCK } from "@/lib/mock-data";
import { Package, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function StockCard() {
  const lowCount = MOCK_STOCK.filter((s) => s.low).length;

  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-fluid-base font-bold text-foreground">Stock Inventory</h3>
        {lowCount > 0 && (
          <span className="flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-fluid-xs font-bold text-red-600">
            <AlertTriangle className="size-3" /> {lowCount} Low Stock
          </span>
        )}
      </div>

      <div className="space-y-2">
        {MOCK_STOCK.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex items-center justify-between rounded-xl px-3 py-2.5",
              item.low ? "bg-amber-50" : "bg-surface-muted"
            )}
          >
            <div className="flex items-center gap-2">
              <Package className={cn("size-3.5 shrink-0", item.low ? "text-amber-600" : "text-muted-foreground")} />
              <span className="text-fluid-xs font-medium text-foreground">{item.name}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={cn("text-fluid-xs font-bold", item.low ? "text-red-600" : "text-foreground")}>
                {item.qty} {item.unit}
              </span>
              {item.low && <AlertTriangle className="size-3 text-amber-500" />}
            </div>
          </div>
        ))}
      </div>

      <button
        className="mt-4 w-full rounded-xl py-2 text-fluid-xs font-bold text-white transition hover:opacity-90"
        style={{ background: "linear-gradient(135deg,var(--brand),var(--brand-dark))" }}
      >
        View Full Inventory
      </button>
    </div>
  );
}
