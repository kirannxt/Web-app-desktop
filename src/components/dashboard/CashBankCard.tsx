import { MOCK_CASH_BANK } from "@/lib/mock-data";
import { formatINR } from "@/lib/format";
import { Landmark, Banknote, CreditCard, FileCheck } from "lucide-react";

const TYPE_ICON: Record<string, React.ElementType> = {
  current: CreditCard,
  business: Landmark,
  cheque: FileCheck,
};

export function CashBankCard() {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Cash & Bank</h3>
        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
          {formatINR(MOCK_CASH_BANK.total)}
        </span>
      </div>

      {/* Cash in hand */}
      <div className="mb-3 flex items-center justify-between rounded-xl bg-amber-50 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Banknote className="size-4 text-amber-600" />
          <span className="text-xs font-semibold text-foreground">Cash in Hand</span>
        </div>
        <span className="text-xs font-bold text-amber-700">{formatINR(MOCK_CASH_BANK.cashInHand)}</span>
      </div>

      {/* Accounts */}
      <div className="space-y-2">
        {MOCK_CASH_BANK.accounts.map((acc) => {
          const Icon = TYPE_ICON[acc.type] ?? Landmark;
          return (
            <button
              key={acc.id}
              className="flex w-full items-center justify-between rounded-xl border border-border px-3 py-2.5 text-left transition hover:bg-surface-muted"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50">
                  <Icon className="size-3.5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">{acc.name}</p>
                  {acc.masked && <p className="text-[11px] text-muted-foreground">{acc.masked}</p>}
                </div>
              </div>
              <span className="text-xs font-bold text-foreground">{formatINR(acc.balance)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
