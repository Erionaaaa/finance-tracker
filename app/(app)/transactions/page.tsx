"use client";

import { useMemo, useState } from "react";
import { useTransactions } from "@/app/context/TransactionsContext";
import { loadStore } from "@/lib/storage";
import type { TxType } from "@/lib/types";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function TransactionsPage() {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();
  const store = loadStore();

  const [date, setDate] = useState(todayISO());
  const [type, setType] = useState<TxType>("expense");
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState<string>(store.categories[0] ?? "Other");
  const [account, setAccount] = useState<string>(store.accounts[0] ?? "Cash");
  const [note, setNote] = useState<string>("");

  const sorted = useMemo(() => {
    return [...transactions].sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const n = Number(amount);
    if (!n || n <= 0) return;

    addTransaction({
      date,
      type,
      amount: n,
      category,
      account,
      note: note.trim() || undefined,
    });

    setAmount("");
    setNote("");
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Transaksionet</h1>
        <p className="text-sm text-zinc-400">Shto, fshi dhe ruaj automatikisht.</p>
      </div>

      <form onSubmit={onSubmit} className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-6">
          <label className="text-sm md:col-span-1">
            <div className="mb-1 text-zinc-400">Data</div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            />
          </label>

          <label className="text-sm md:col-span-1">
            <div className="mb-1 text-zinc-400">Lloji</div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as TxType)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            >
              <option value="expense">Shpenzim</option>
              <option value="income">Të ardhura</option>
            </select>
          </label>

          <label className="text-sm md:col-span-1">
            <div className="mb-1 text-zinc-400">Shuma</div>
            <input
              type="number"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="p.sh. 25"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            />
          </label>

          <label className="text-sm md:col-span-1">
            <div className="mb-1 text-zinc-400">Kategoria</div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            >
              {store.categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm md:col-span-1">
            <div className="mb-1 text-zinc-400">Llogaria</div>
            <select
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            >
              {store.accounts.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>

          <div className="md:col-span-1 flex items-end">
            <button
              type="submit"
              className="w-full rounded-xl bg-white text-black px-4 py-2 font-semibold"
            >
              Shto
            </button>
          </div>

          <label className="text-sm md:col-span-6">
            <div className="mb-1 text-zinc-400">Shënim</div>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Opsionale..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2"
            />
          </label>
        </div>
      </form>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-4">
        <div className="mb-2 font-semibold">Lista</div>

        {sorted.length === 0 ? (
          <div className="text-sm text-zinc-400">S’ka transaksione ende.</div>
        ) : (
          <div className="space-y-2">
            {sorted.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between rounded-xl border border-zinc-900 px-3 py-2 text-sm"
              >
                <div className="flex flex-col">
                  <div className="text-zinc-200">
                    {t.type === "income" ? "⬆️" : "⬇️"} {t.category} • {t.account ?? "Cash"}
                  </div>
                  <div className="text-zinc-500">
                    {t.date} {t.note ? `• ${t.note}` : ""}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="font-semibold">€{t.amount.toFixed(2)}</div>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="rounded-lg border border-zinc-800 px-3 py-1 text-red-400"
                  >
                    Fshi
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}