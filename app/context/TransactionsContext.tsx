"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadStore, updateStore } from "@/lib/storage";
import type { Transaction } from "@/lib/types";

type TransactionsContextType = {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  // optional: reload
  reload: () => void;
};

const TransactionsContext = createContext<TransactionsContextType | null>(null);

function newId() {
  // crypto.randomUUID is best, fallback to Date.now
  // (works in modern browsers)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c: any = typeof crypto !== "undefined" ? crypto : null;
  return c?.randomUUID ? c.randomUUID() : String(Date.now());
}

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const reload = () => {
    const store = loadStore();
    setTransactions(store.transactions);
  };

  useEffect(() => {
    reload();
  }, []);

  function addTransaction(tx: Omit<Transaction, "id">) {
    const newTx: Transaction = { ...tx, id: newId() };

    const next = updateStore((curr) => ({
      ...curr,
      transactions: [newTx, ...curr.transactions],
    }));

    setTransactions(next.transactions);
  }

  function deleteTransaction(id: string) {
    const next = updateStore((curr) => ({
      ...curr,
      transactions: curr.transactions.filter((t) => t.id !== id),
    }));

    setTransactions(next.transactions);
  }

  const value = useMemo(
    () => ({ transactions, addTransaction, deleteTransaction, reload }),
    [transactions]
  );

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}

export function useTransactions() {
  const ctx = useContext(TransactionsContext);
  if (!ctx) throw new Error("useTransactions must be used inside TransactionsProvider");
  return ctx;
}