import type { Transaction, Budget } from "./types";

const KEY = "finance_tracker_v1";

export type Store = {
  v: 1;
  transactions: Transaction[];
  budgets: Budget[];
  categories: string[];
  accounts: string[];
};

const DEFAULT: Store = {
  v: 1,
  transactions: [],
  budgets: [],
  categories: ["Food", "Transport", "Bills", "Shopping", "Health", "Other", "Salary"],
  accounts: ["Cash", "Bank", "Card"],
};

export function loadStore(): Store {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT;
    const parsed = JSON.parse(raw) as Store;
    if (!parsed?.v) return DEFAULT;
    return parsed;
  } catch {
    return DEFAULT;
  }
}

export function saveStore(next: Store) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function updateStore(updater: (curr: Store) => Store) {
  const curr = loadStore();
  const next = updater(curr);
  saveStore(next);
  return next;
}