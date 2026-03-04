import Link from "next/link";
import { TransactionsProvider } from "../context/TransactionsContext";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transactions", label: "Transactions" },
  { href: "/budgets", label: "Budgets" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <TransactionsProvider>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Sidebar */}
            <aside className="col-span-12 md:col-span-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
                <div className="mb-4">
                  <div className="text-lg font-bold">Finance Tracker</div>
                  <div className="text-sm text-zinc-400">
                    Personal dashboard
                  </div>
                </div>

                <nav className="space-y-1">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main */}
            <main className="col-span-12 md:col-span-9">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>
    </TransactionsProvider>
  );
}