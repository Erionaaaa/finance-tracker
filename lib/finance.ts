export function incomeTotal(transactions: { amount: number }[]): number {
  return transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function expenseTotal(transactions: { amount: number }[]): number {
  return transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);
}

export function balanceTotal(transactions: { amount: number }[]): number {
  return transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function savingsRatePct(income: number, expense: number): number {
  if (income === 0) {
    return 0;
  }

  return Math.round(((income - expense) / income) * 100);
}

export function formatEUR(value: number): string {
  return `€${value.toLocaleString("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
