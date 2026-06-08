"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { CustomerForm } from "@/components/CustomerForm";
import { FinancialInputForm } from "@/components/FinancialInputForm";
import { IndicatorTable } from "@/components/IndicatorTable";
import { IndustrySelector } from "@/components/IndustrySelector";
import { LoginForm } from "@/components/LoginForm";
import { MasterDataManager } from "@/components/MasterDataManager";
import { PdfDownloadButton } from "@/components/PdfDownloadButton";
import { RealityAdjustmentForm } from "@/components/RealityAdjustmentForm";
import { IndustryComparisonTable, ReportView } from "@/components/ReportView";
import { ScoreCard } from "@/components/ScoreCard";
import { SurveyQuestionCard } from "@/components/SurveyQuestionCard";
import { calculateDiagnosis } from "@/lib/scoring";
import { clearState, emptyState, loadState, saveState } from "@/lib/storage";
import {
  clearAuthSession,
  getCurrentUser,
  isAuthSessionExpired,
  loadAuthSession,
  refreshAuthSession,
  saveAuthSession,
  signOut,
  type AuthSession
} from "@/lib/supabaseAuth";
import type { DiagnosisState, StepId } from "@/types";

const order: StepId[] = ["top", "customer", "industry", "survey", "financials", "reality", "result", "report"];

export default function Home() {
  const [state, setState] = useState<DiagnosisState>(emptyState);
  const [current, setCurrent] = useState<StepId>("top");
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const result = useMemo(() => calculateDiagnosis(state), [state]);

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const stored = loadAuthSession();
      if (!stored) {
        if (active) setAuthChecked(true);
        return;
      }

      try {
        const nextSession = isAuthSessionExpired(stored)
          ? await refreshAuthSession(stored.refresh_token)
          : { ...stored, user: await getCurrentUser(stored.access_token) };
        saveAuthSession(nextSession);
        if (active) setSession(nextSession);
      } catch {
        clearAuthSession();
        if (active) setSession(null);
      } finally {
        if (active) setAuthChecked(true);
      }
    }

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  function updateState(partial: Partial<DiagnosisState>) {
    setState((previous) => ({ ...previous, ...partial }));
  }

  function next() {
    const currentIndex = order.indexOf(current);
    if (currentIndex === -1) {
      setCurrent("customer");
      return;
    }
    setCurrent(order[Math.min(currentIndex + 1, order.length - 1)]);
  }

  function previous() {
    const currentIndex = order.indexOf(current);
    if (currentIndex === -1) {
      setCurrent("top");
      return;
    }
    setCurrent(order[Math.max(currentIndex - 1, 0)]);
  }

  function reset() {
    clearState();
    setState(emptyState);
    setCurrent("top");
  }

  function handleLogin(nextSession: AuthSession) {
    saveAuthSession(nextSession);
    setSession(nextSession);
    setCurrent("top");
  }

  async function handleLogout() {
    const accessToken = session?.access_token;
    clearAuthSession();
    setSession(null);
    setCurrent("top");
    if (accessToken) {
      await signOut(accessToken).catch(() => undefined);
    }
  }

  if (!authChecked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-paper px-5 text-ink">
        <div className="rounded-md border border-slate-200 bg-white px-5 py-4 font-semibold text-muted shadow-soft">
          認証状態を確認しています...
        </div>
      </main>
    );
  }

  if (!session) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <AppShell current={current} onMove={setCurrent} userEmail={session.user.email} onLogout={() => void handleLogout()}>
      {current === "top" && (
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-md border border-slate-200 bg-white p-7 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-semibold text-bank">Ver.0.2 ローカルMVP</p>
              <button
                type="button"
                onClick={() => setCurrent("masters")}
                className="rounded-md px-3 py-2 text-xs font-semibold text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
              >
                マスタ管理
              </button>
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-navy">
              数字の把握度、決算書の財務状態、業界平均との比較をその場で見える化します。
            </h2>
            <p className="mt-5 leading-7 text-muted">
              顧客面談で使う診断フローです。アンケート、決算書入力、実質財務チェックを入力すると、診断結果とPDFレポートを作成できます。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => setCurrent("customer")} className="rounded-md bg-bank px-6 py-4 text-lg font-bold text-white">
                新規診断を開始
              </button>
              <button type="button" onClick={() => setCurrent("result")} className="rounded-md bg-bankLight px-6 py-4 text-lg font-bold text-navy">
                前回の診断を開く
              </button>
            </div>
          </section>

          <section className="grid gap-4">
            <ScoreCard
              label="経営数字の見える化スコア"
              score={result.isSurveyComplete ? result.managementVisibilityScore : null}
              statusLabel={result.isSurveyComplete ? "未判定" : "未診断"}
              tone="blue"
            />
            <ScoreCard
              label="決算書財務スコア"
              score={result.isFinancialScoreAvailable ? result.financialScore : null}
              statusLabel={result.isFinancialInputComplete ? "未判定" : "診断を開始してください"}
              tone="bank"
            />
            <ScoreCard
              label="業界比較スコア"
              score={result.isIndustryComparisonAvailable ? result.industryComparisonScore : null}
              statusLabel="未判定"
              tone="gold"
            />
          </section>
        </div>
      )}

      {current === "masters" && (
        <Screen title="マスタ管理" onNext={() => setCurrent("customer")} onPrevious={() => setCurrent("top")}>
          <MasterDataManager
            classifications={state.customIndustryClassifications}
            benchmarks={state.customIndustryBenchmarks}
            onClassificationsChange={(customIndustryClassifications) => updateState({ customIndustryClassifications })}
            onBenchmarksChange={(customIndustryBenchmarks) => updateState({ customIndustryBenchmarks })}
          />
        </Screen>
      )}

      {current === "customer" && (
        <Screen title="顧客情報入力" onNext={next} onPrevious={previous}>
          <CustomerForm value={state.customer} onChange={(customer) => updateState({ customer })} />
        </Screen>
      )}

      {current === "industry" && (
        <Screen title="業種選択" onNext={next} onPrevious={previous}>
          <IndustrySelector
            value={state.industrySelection}
            customClassifications={state.customIndustryClassifications}
            onChange={(industrySelection) => updateState({ industrySelection, industry: industrySelection.smallCode })}
          />
        </Screen>
      )}

      {current === "survey" && (
        <Screen title="経営数字の見える化アンケート" onNext={next} onPrevious={previous}>
          <SurveyQuestionCard answers={state.surveyAnswers} onChange={(surveyAnswers) => updateState({ surveyAnswers })} />
        </Screen>
      )}

      {current === "financials" && (
        <Screen title="決算書主要項目入力" onNext={next} onPrevious={previous}>
          <FinancialInputForm value={state.financials} onChange={(financials) => updateState({ financials })} />
        </Screen>
      )}

      {current === "reality" && (
        <Screen title="実質財務チェック" onNext={next} onPrevious={previous}>
          <RealityAdjustmentForm value={state.realityAdjustments} onChange={(realityAdjustments) => updateState({ realityAdjustments })} />
          <div className="mt-6">
            <IndicatorTable indicators={result.calculatedIndicators} />
          </div>
        </Screen>
      )}

      {current === "result" && (
        <Screen title="診断結果" onNext={next} onPrevious={previous}>
          <div className="grid gap-4 md:grid-cols-3">
            <ScoreCard
              label="経営数字の見える化スコア"
              score={result.isSurveyComplete ? result.managementVisibilityScore : null}
              statusLabel="未診断"
              tone="blue"
            />
            <ScoreCard
              label="決算書財務スコア"
              score={result.isFinancialScoreAvailable ? result.financialScore : null}
              statusLabel="未判定"
              tone="bank"
            />
            <ScoreCard
              label="業界比較スコア"
              score={result.isIndustryComparisonAvailable ? result.industryComparisonScore : null}
              statusLabel="未判定"
              tone="gold"
            />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
              <h3 className="text-xl font-bold">総合診断</h3>
              <p className="mt-3 leading-7 text-slate-700">{result.gapComment}</p>
              <h3 className="mt-6 text-xl font-bold">業界比較コメント</h3>
              <p className="mt-3 leading-7 text-slate-700">{result.industryComparison.comment}</p>
            </section>
            <IndicatorTable indicators={result.calculatedIndicators} />
          </div>
          <section className="mt-6">
            <h3 className="mb-3 text-xl font-bold">業界平均比較</h3>
            <IndustryComparisonTable result={result} />
          </section>
        </Screen>
      )}

      {current === "report" && (
        <>
          <div className="no-print mb-5 flex flex-wrap gap-3">
            <PdfDownloadButton customer={state.customer} />
            <button type="button" onClick={previous} className="rounded-md bg-slate-100 px-5 py-3 font-bold text-ink">
              戻る
            </button>
            <button type="button" onClick={reset} className="rounded-md bg-white px-5 py-3 font-bold text-bank ring-1 ring-bank">
              データをクリア
            </button>
          </div>
          <ReportView state={state} result={result} />
        </>
      )}
    </AppShell>
  );
}

function Screen({
  title,
  children,
  onNext,
  onPrevious
}: {
  title: string;
  children: ReactNode;
  onNext: () => void;
  onPrevious: () => void;
}) {
  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-navy">{title}</h2>
        <div className="no-print flex gap-3">
          <button type="button" onClick={onPrevious} className="rounded-md bg-slate-100 px-5 py-3 font-bold text-ink">
            戻る
          </button>
          <button type="button" onClick={onNext} className="rounded-md bg-bank px-5 py-3 font-bold text-white">
            次へ
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
