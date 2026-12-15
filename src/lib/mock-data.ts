/**
 * DEV-ONLY mock data for SaiBooks Pro dashboard.
 * Replace all exports with real API calls before production deployment.
 */

export const MOCK_SUMMARY = {
  totalSale: 8_47_250,
  saleGrowth: 12.4,
  invoiceCount: 34,
  totalReceivable: 2_18_500,
  receivableParties: 8,
  totalPayable: 95_300,
  payableSuppliers: 4,
};

export const MOCK_CHART_DATA = [
  { month: "Apr", sale: 52000, purchase: 31000 },
  { month: "May", sale: 68000, purchase: 42000 },
  { month: "Jun", sale: 74000, purchase: 38000 },
  { month: "Jul", sale: 61000, purchase: 45000 },
  { month: "Aug", sale: 89000, purchase: 52000 },
  { month: "Sep", sale: 95000, purchase: 48000 },
  { month: "Oct", sale: 112000, purchase: 67000 },
  { month: "Nov", sale: 98000, purchase: 55000 },
  { month: "Dec", sale: 134000, purchase: 72000 },
  { month: "Jan", sale: 118000, purchase: 63000 },
  { month: "Feb", sale: 142000, purchase: 78000 },
  { month: "Mar", sale: 156000, purchase: 85000 },
];

export const MOCK_CASH_BANK = {
  total: 3_42_180,
  cashInHand: 18_500,
  accounts: [
    { id: "1", name: "SBI Current A/c", masked: "****4821", balance: 1_85_430, type: "current" },
    { id: "2", name: "HDFC Business A/c", masked: "****9034", balance: 1_12_250, type: "business" },
    { id: "3", name: "Cheques in Hand", masked: "", balance: 26_000, type: "cheque" },
  ],
};

export const MOCK_STOCK = [
  { id: "1", name: "Flex Banner (GSM 280)", qty: 45, unit: "Sqft", low: false },
  { id: "2", name: "Vinyl Sticker Roll", qty: 8, unit: "Roll", low: true },
  { id: "3", name: "LED Module Strip", qty: 3, unit: "Pcs", low: true },
  { id: "4", name: "Aluminium Composite Panel", qty: 120, unit: "Sqft", low: false },
  { id: "5", name: "Solvent Ink (Black)", qty: 2, unit: "Litre", low: true },
  { id: "6", name: "Acrylic Sheet 6mm", qty: 55, unit: "Sqft", low: false },
];

export type TxType = "Sale" | "Purchase" | "Payment In" | "Payment Out" | "Expense";
export type TxStatus = "Paid" | "Unpaid" | "Partial" | "Overdue";

export interface Transaction {
  id: string;
  date: string;
  ref: string;
  party: string;
  type: TxType;
  amount: number;
  outstanding: number;
  status: TxStatus;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "1", date: "15 Jun 2025", ref: "INV-0034", party: "Raj Enterprises", type: "Sale", amount: 24500, outstanding: 0, status: "Paid" },
  { id: "2", date: "14 Jun 2025", ref: "INV-0033", party: "Metro Ads Pvt Ltd", type: "Sale", amount: 18750, outstanding: 18750, status: "Unpaid" },
  { id: "3", date: "13 Jun 2025", ref: "PUR-0021", party: "Flex World Suppliers", type: "Purchase", amount: 12300, outstanding: 6000, status: "Partial" },
  { id: "4", date: "12 Jun 2025", ref: "PAY-0015", party: "City Signage Co.", type: "Payment In", amount: 35000, outstanding: 0, status: "Paid" },
  { id: "5", date: "11 Jun 2025", ref: "INV-0032", party: "Sunrise Builders", type: "Sale", amount: 9800, outstanding: 9800, status: "Overdue" },
  { id: "6", date: "10 Jun 2025", ref: "EXP-0008", party: "Electricity Board", type: "Expense", amount: 4200, outstanding: 0, status: "Paid" },
  { id: "7", date: "09 Jun 2025", ref: "INV-0031", party: "Horizon Realty", type: "Sale", amount: 52000, outstanding: 26000, status: "Partial" },
  { id: "8", date: "08 Jun 2025", ref: "PUR-0020", party: "Ink Masters", type: "Purchase", amount: 8900, outstanding: 0, status: "Paid" },
];

export const MOCK_RECEIVABLES = [
  { id: "1", name: "Metro Ads Pvt Ltd", amount: 18750, date: "14 Jun 2025", due: "21 Jun 2025" },
  { id: "2", name: "Sunrise Builders", amount: 9800, date: "11 Jun 2025", due: "11 Jun 2025" },
  { id: "3", name: "Horizon Realty", amount: 26000, date: "09 Jun 2025", due: "23 Jun 2025" },
  { id: "4", name: "Green Valley Ads", amount: 14200, date: "05 Jun 2025", due: "19 Jun 2025" },
];

export const MOCK_PAYABLES = [
  { id: "1", name: "Flex World Suppliers", amount: 6000, date: "13 Jun 2025", due: "20 Jun 2025" },
  { id: "2", name: "Vinyl Hub", amount: 22500, date: "07 Jun 2025", due: "14 Jun 2025" },
  { id: "3", name: "LED Lights Depot", amount: 11800, date: "03 Jun 2025", due: "17 Jun 2025" },
];
