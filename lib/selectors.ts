import type { Transaction, ReportFilters, Budget } from "./types";

export function monthFromISO(dateISO: string) {
  return dateISO.slice(0, 7);
}

export function applyFilters(txs: Transaction[], f: ReportFilters) {
  return txs.filter((t) => {
    if (monthFromISO(t.date) !== f.month) return false;
    if (f.type && f.type !== "all" && t.type !== f.type) return false;
    if (f.category && f.category !== "all" && t.category !== f.category) return false;
    if (f.account && f.account !== "all" && (t.account ?? "Cash") !== f.account) return false;
    return true;
  });
}

export function calcTotals(txs: Transaction[]) {
  const income = txs.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
  const expense = txs.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;
  return { income, expense, balance, savingsRate };
}

export function groupExpenseByCategory(txs: Transaction[]) {
  const map = new Map<string, number>();
  for (const t of txs) {
    if (t.type !== "expense") continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return Array.from(map.entries())
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

export function budgetVsActual(txs: Transaction[], budgets: Budget[], month: string) {
  const actualMap = new Map<string, number>();
  for (const t of txs) {
    if (t.type !== "expense") continue;
    if (monthFromISO(t.date) !== month) continue;
    actualMap.set(t.category, (actualMap.get(t.category) ?? 0) + t.amount);
  }

  return budgets
    .filter((b) => b.month === month)
    .map((b) => {
      const actual = actualMap.get(b.category) ?? 0;
      const pct = b.limit > 0 ? Math.round((actual / b.limit) * 100) : 0;
      return { category: b.category, limit: b.limit, actual, pct, diff: b.limit - actual };
    })
    .sort((a, b) => b.actual - a.actual);
}