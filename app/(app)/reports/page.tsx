"use client";

import { useMemo, useState } from "react";
import { useTransactions } from "@/app/context/TransactionsContext";
import { loadStore } from "@/lib/storage";
import { applyFilters, calcTotals, groupExpenseByCategory, budgetVsActual } from "@/lib/selectors";
import type { ReportFilters } from "@/lib/types";

function monthNow() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${d.getFullYear()}-${m}`;
}

function Kpi({ title, value, note }: { title: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
      <div className="text-sm text-zinc-400">{title}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
      <div className="mt-1 text-xs text-zinc-500">{note}</div>
    </div>
  );
}

export default function ReportsPage() {
  const store = loadStore(); // budgets/categories/accounts
  const { transactions } = useTransactions();

  const [filters, setFilters] = useState<ReportFilters>({
    month: monthNow(),
    type: "all",
    category: "all",
    account: "all",
  });

  const filtered = useMemo(() => applyFilters(transactions, filters), [transactions, filters]);
  const totals = useMemo(() => calcTotals(filtered), [filtered]);
  const cats = useMemo(() => groupExpenseByCategory(filtered).slice(0, 8), [filtered]);
  const bva = useMemo(
    () => budgetVsActual(transactions, store.budgets, filters.month),
    [transactions, store.budgets, filters.month]
  );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Raportet</h1>
        <p className="text-sm text-zinc-400">Përmbledhje mujore, kategori dhe buxhete.</p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <label className="text-sm">
            <div className="mb-1 text-zinc-400">Muaji</div>
            <input
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
              type="month"
              value={filters.month}
              onChange={(e) => setFilters((p) => ({ ...p, month: e.target.value }))}
            />
          </label>

          <label className="text-sm">
            <div className="mb-1 text-zinc-400">Lloji</div>
            <select
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
              value={filters.type}
              onChange={(e) => setFilters((p) => ({ ...p, type: e.target.value as any }))}
            >
              <option value="all">Krejt</option>
              <option value="income">Të ardhura</option>
              <option value="expense">Shpenzime</option>
            </select>
          </label>

          <label className="text-sm">
            <div className="mb-1 text-zinc-400">Kategoria</div>
            <select
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
              value={filters.category}
              onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}
            >
              <option value="all">Krejt</option>
              {store.categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <div className="mb-1 text-zinc-400">Llogaria</div>
            <select
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
              value={filters.account}
              onChange={(e) => setFilters((p) => ({ ...p, account: e.target.value }))}
            >
              <option value="all">Krejt</option>
              {store.accounts.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <Kpi title="Bilanci" value={`€${totals.balance.toFixed(2)}`} note="Të ardhura - shpenzime" />
        <Kpi title="Të ardhura" value={`€${totals.income.toFixed(2)}`} note="Totali" />
        <Kpi title="Shpenzime" value={`€${totals.expense.toFixed(2)}`} note="Totali" />
        <Kpi title="Norma e kursimit" value={`${totals.savingsRate}%`} note="(Income - Expense) / Income" />
      </div>

      {/* Categories */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
        <div className="mb-2 font-semibold">Shpenzimet sipas kategorive</div>
        {cats.length === 0 ? (
          <div className="text-sm text-zinc-400">S’ka shpenzime për këto filtra.</div>
        ) : (
          <div className="space-y-2">
            {cats.map((c) => (
              <div key={c.category} className="flex items-center justify-between text-sm">
                <div className="text-zinc-300">{c.category}</div>
                <div className="font-semibold">€{c.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Budget vs Actual */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
        <div className="mb-2 font-semibold">Buxheti vs Shpenzimi</div>
        {bva.length === 0 ? (
          <div className="text-sm text-zinc-400">S’ke buxhete për këtë muaj.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-zinc-400">
                <tr>
                  <th className="py-2 text-left">Kategoria</th>
                  <th className="py-2 text-right">Buxheti</th>
                  <th className="py-2 text-right">Aktual</th>
                  <th className="py-2 text-right">%</th>
                  <th className="py-2 text-right">Diferenca</th>
                </tr>
              </thead>
              <tbody>
                {bva.map((r) => (
                  <tr key={r.category} className="border-t border-zinc-900">
                    <td className="py-2">{r.category}</td>
                    <td className="py-2 text-right">€{r.limit.toFixed(2)}</td>
                    <td className="py-2 text-right">€{r.actual.toFixed(2)}</td>
                    <td className="py-2 text-right">{r.pct}%</td>
                    <td className="py-2 text-right">€{r.diff.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}