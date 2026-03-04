"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Budget = {
  id: string;
  category: string;
  limit: number; // EUR
};

type BudgetsCtx = {
  budgets: Budget[];
  addBudget: (category: string, limit: number) => void;
  deleteBudget: (id: string) => void;
};

const BudgetsContext = createContext<BudgetsCtx | null>(null);

const STORAGE_KEY = "finance-tracker:budgets";

export function BudgetsProvider({ children }: { children: React.ReactNode }) {
  const [budgets, setBudgets] = useState<Budget[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setBudgets(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
    } catch {
      // ignore
    }
  }, [budgets]);

  const value = useMemo<BudgetsCtx>(() => {
    return {
      budgets,
      addBudget: (category, limit) => {
        const newBudget: Budget = {
          id: crypto.randomUUID(),
          category: category.trim(),
          limit: Number(limit),
        };
        setBudgets((prev) => [newBudget, ...prev]);
      },
      deleteBudget: (id) => setBudgets((prev) => prev.filter((b) => b.id !== id)),
    };
  }, [budgets]);

  return <BudgetsContext.Provider value={value}>{children}</BudgetsContext.Provider>;
}

export function useBudgets() {
  const ctx = useContext(BudgetsContext);
  if (!ctx) throw new Error("useBudgets must be used within BudgetsProvider");
  return ctx;
}