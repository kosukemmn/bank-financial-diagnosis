import type { ReactNode } from "react";
import type { StepId } from "@/types";
import { StepNavigation } from "./StepNavigation";

export function AppShell({
  current,
  onMove,
  userEmail,
  onLogout,
  children
}: {
  current: StepId;
  onMove: (step: StepId) => void;
  userEmail?: string;
  onLogout?: () => void;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-bank">Ver.0.2 ローカルMVP</p>
            <h1 className="text-2xl font-bold text-navy md:text-3xl">銀行面談用 財務診断システム</h1>
          </div>
          <div className="flex max-w-2xl flex-col items-start gap-3 text-sm leading-6 text-muted md:items-end">
            <p>経営数字の見える化、決算書の財務状態、実質純資産、業界平均比較を面談中に整理します。</p>
            {userEmail && onLogout && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-slate-600">{userEmail}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="rounded-md bg-slate-100 px-3 py-2 text-xs font-bold text-ink hover:bg-slate-200"
                >
                  ログアウト
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <StepNavigation current={current} onMove={onMove} />
      <section className="mx-auto max-w-7xl px-5 py-6">{children}</section>
    </main>
  );
}
