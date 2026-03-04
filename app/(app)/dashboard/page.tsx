"use client";

import { useTransactions } from "@/app/context/TransactionsContext";

export default function DashboardPage() {
  const { transactions } = useTransactions();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const balance = income - expense;
  const savingsRate = income === 0 ? 0 : Math.round(((income - expense) / income) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Paneli Kryesor</h1>
        <p className="text-sm text-zinc-400">Përmbledhje e financave tuaja (të dhëna reale).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Kpi title="Bilanci" value={`€${balance.toFixed(2)}`} note="Totali aktual" />
        <Kpi title="Të hyrat" value={`€${income.toFixed(2)}`} note="Totali i të hyrave" />
        <Kpi title="Shpenzimet" value={`€${expense.toFixed(2)}`} note="Totali i shpenzimeve" />
        <Kpi
          title="Norma e kursimit"
          value={`${savingsRate}%`}
          note="(Të hyrat - Shpenzimet) / Të hyrat"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold">Transaksionet e fundit</div>
            <div className="text-sm text-zinc-400">Më të rejat</div>
          </div>

          <div className="space-y-2">
            {transactions.slice(0, 8).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 p-3"
              >
                <div className="flex flex-col">
                  <div className="font-medium">{tx.category}</div>
                  <div className="text-xs text-zinc-500">
                    {tx.date}
                    {tx.note ? ` • ${tx.note}` : ""}
                    {tx.account ? ` • ${tx.account}` : ""}
                  </div>
                </div>

                <div className={tx.type === "income" ? "text-emerald-400" : "text-red-400"}>
                  {tx.type === "income" ? "+" : "-"}€{tx.amount.toFixed(2)}
                </div>
              </div>
            ))}

            {transactions.length === 0 && (
              <div className="text-sm text-zinc-400">
                Ende nuk ka transaksione. Shko te{" "}
                <span className="text-zinc-200 font-semibold">Transaksionet</span> dhe shto disa.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-6">
          <div className="text-lg font-semibold mb-2">Shënime të shpejta</div>
          <div className="text-sm text-zinc-400">
            Tash transaksionet ruhen në LocalStorage. Hapi tjetër: Budgets + Charts.
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({ title, value, note }: { title: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5">
      <div className="text-sm text-zinc-400">{title}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <div className="mt-2 text-xs text-zinc-500">{note}</div>
    </div>
  );
}