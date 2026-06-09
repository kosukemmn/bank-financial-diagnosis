import { formatNumber, formatPercent, formatScore } from "@/lib/formatting";
import type { DiagnosisResult, DiagnosisState, IndustryComparisonRow } from "@/types";
import { IndicatorTable } from "./IndicatorTable";
import { ScoreCard } from "./ScoreCard";

function renderComparisonValue(row: IndustryComparisonRow, value?: number) {
  if (value === undefined || !Number.isFinite(value)) return "未登録";
  if (row.valueType === "number") return value.toFixed(1);
  return formatPercent(value);
}

function renderOverallRating(result: DiagnosisResult) {
  if (!result.overallRating || result.overallScore === null) return "未判定";
  return `${result.overallRating}（${result.overallScore}点）`;
}

export function IndustryComparisonTable({ result }: { result: DiagnosisResult }) {
  const comparison = result.industryComparison;

  if (!comparison.rows.length) {
    return (
      <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        {comparison.comment}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-bankLight text-left">
            <th className="px-4 py-3 font-semibold">指標名</th>
            <th className="px-4 py-3 text-right font-semibold">自社数値</th>
            <th className="px-4 py-3 text-right font-semibold">業界平均</th>
            <th className="px-4 py-3 font-semibold">判定</th>
            <th className="px-4 py-3 font-semibold">コメント</th>
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr key={row.key} className="border-t border-slate-100">
              <td className="px-4 py-3 font-semibold">{row.label}</td>
              <td className="px-4 py-3 text-right">{renderComparisonValue(row, row.ownValue)}</td>
              <td className="px-4 py-3 text-right">{renderComparisonValue(row, row.benchmarkValue)}</td>
              <td className="px-4 py-3">{row.evaluation}</td>
              <td className="px-4 py-3 leading-6">{row.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReportView({ state, result }: { state: DiagnosisState; result: DiagnosisResult }) {
  const comparison = result.industryComparison;

  return (
    <article id="report-pdf-root" className="print-page mx-auto max-w-5xl rounded-md border border-slate-200 bg-white p-7 shadow-soft">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-bank">銀行面談用 財務診断レポート</p>
          <h2 className="mt-2 text-3xl font-bold text-navy">{state.customer.companyName || "未入力企業"}</h2>
        </div>
        <dl className="grid gap-1 text-sm text-slate-700">
          <div>代表者: {state.customer.representativeName || "未入力"}</div>
          <div>面談日: {state.customer.meetingDate || "未入力"}</div>
          <div>決算期: {state.customer.fiscalYear || "未入力"}</div>
          <div>業種: {comparison.selectedIndustryLabel}</div>
        </dl>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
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
          label="業界比較参考スコア"
          score={result.isIndustryComparisonAvailable ? result.industryComparisonScore : null}
          statusLabel="未判定"
          tone="gold"
        />
      </section>

      <section className="mt-7">
        <h3 className="text-xl font-bold text-navy">総合診断</h3>
        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-4">
          <p className="text-lg font-bold text-navy">総合評点: {renderOverallRating(result)}</p>
          <p className="mt-2 leading-7 text-slate-700">理由: {result.overallRatingReason}</p>
          <p className="mt-2 leading-7 text-slate-700">{result.gapComment}</p>
        </div>
        <div className="mt-3 rounded-md bg-bankLight p-4 leading-7 text-slate-700">
          <p className="font-semibold text-bank">同業比の強み・弱み</p>
          <p className="mt-1">{comparison.comment}</p>
        </div>
      </section>

      <section className="mt-7 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-xl font-bold text-navy">主要財務指標</h3>
          <IndicatorTable indicators={result.calculatedIndicators} />
        </div>
        <div>
          <h3 className="mb-3 text-xl font-bold text-navy">実質財務チェック</h3>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-muted">決算書上の純資産</p>
            <p className="text-2xl font-bold">{formatNumber(state.financials.netAssets)}円</p>
            <p className="mt-4 text-sm text-muted">実質純資産</p>
            <p className="text-2xl font-bold">{formatNumber(result.calculatedIndicators.realityNetAssets)}円</p>
            <p className="mt-4 text-sm text-muted">財務健全性スコア</p>
            <p className="text-2xl font-bold">{formatScore(result.financialSoundnessScore)}</p>
          </div>
        </div>
      </section>

      <section className="mt-7">
        <div className="mb-3 flex flex-col gap-1">
          <h3 className="text-xl font-bold text-navy">業界平均比較</h3>
          <p className="text-sm text-muted">
            データ出所: {comparison.sourceName ?? "未登録"} / 対象年度: {comparison.fiscalYear ?? "未登録"} / 分類レベル: {comparison.classificationLevel}
          </p>
          <p className="text-sm text-muted">
            この比較は総合評点を直接決めるものではなく、財務診断コメントを補強する参考情報です。
          </p>
        </div>
        <IndustryComparisonTable result={result} />
      </section>

      <section className="mt-7 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-bold text-navy">業界平均と比べた強み</h3>
          <ul className="mt-3 grid gap-2">
            {(comparison.strengths.length ? comparison.strengths : ["登録済みデータでは明確な強みは限定的です。"]).map((item) => (
              <li key={item} className="rounded-md bg-slate-50 px-4 py-3 leading-6">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy">業界平均と比べた弱み</h3>
          <ul className="mt-3 grid gap-2">
            {(comparison.weaknesses.length ? comparison.weaknesses : ["登録済みデータでは大きな弱みは限定的です。"]).map((item) => (
              <li key={item} className="rounded-md bg-slate-50 px-4 py-3 leading-6">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-7 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-bold text-navy">主な課題トップ3</h3>
          <ol className="mt-3 grid gap-2">
            {result.topIssues.map((issue, index) => (
              <li key={issue} className="rounded-md bg-slate-50 px-4 py-3 font-semibold">
                {index + 1}. {issue}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-xl font-bold text-navy">改善提案</h3>
          <ul className="mt-3 grid gap-2">
            {result.improvementSuggestions.map((suggestion) => (
              <li key={suggestion} className="rounded-md bg-slate-50 px-4 py-3 leading-6">
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-7">
        <h3 className="text-xl font-bold text-navy">免責事項</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          本診断は、決算書、ヒアリング内容、登録された業界平均データをもとにした参考診断です。
          金融機関による正式な格付け、融資可否、融資条件を保証するものではありません。
          業界平均値は対象年度、調査対象、業種分類、企業規模などにより異なるため、参考情報として取り扱ってください。
        </p>
      </section>
    </article>
  );
}
