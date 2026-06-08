import type { StepId } from "@/types";

const labels: { id: StepId; label: string }[] = [
  { id: "top", label: "トップ" },
  { id: "customer", label: "顧客" },
  { id: "industry", label: "業種" },
  { id: "survey", label: "アンケート" },
  { id: "financials", label: "決算書" },
  { id: "reality", label: "実質チェック" },
  { id: "result", label: "診断結果" },
  { id: "report", label: "レポート" }
];

export function StepNavigation({
  current,
  onMove
}: {
  current: StepId;
  onMove: (step: StepId) => void;
}) {
  return (
    <nav className="no-print flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3">
      {labels.map((step) => (
        <button
          key={step.id}
          type="button"
          onClick={() => onMove(step.id)}
          className={`shrink-0 rounded-md px-3 py-2 text-sm font-semibold transition ${
            current === step.id
              ? "bg-bank text-white"
              : "bg-bankLight text-navy hover:bg-blue-100"
          }`}
        >
          {step.label}
        </button>
      ))}
    </nav>
  );
}
