export type TxType = "income" | "expense";

export type Transaction = {
  id: string;
  date: string; // "YYYY-MM-DD"
  amount: number; // always positive
  type: TxType;
  category: string;
  account?: string; // "Cash" | "Bank" | "Card"
  note?: string;
  tags?: string[];
};

export type Budget = {
  id: string;
  month: string; // "YYYY-MM"
  category: string;
  limit: number; // positive
};

export type ReportFilters = {
  month: string; // "YYYY-MM"
  type?: "all" | TxType;
  category?: string | "all";
  account?: string | "all";
};