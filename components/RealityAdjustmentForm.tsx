import type { RealityAdjustments } from "@/types";
import { formatNumber } from "@/lib/formatting";

const fields: { key: keyof RealityAdjustments; label: string; help: string }[] = [
  { key: "officerLoanDeduction", label: "役員貸付金控除額", help: "回収可能性を確認されやすい項目です。" },
  { key: "officerAdvanceDeduction", label: "役員仮払金控除額", help: "内容の明確性を確認します。" },
  { key: "relatedCompanyLoanDeduction", label: "関係会社貸付金控除額", help: "回収見込みを説明できるか確認します。" },
  { key: "longTermLoanDeduction", label: "長期貸付金控除額", help: "事業性や回収可能性を確認します。" },
  { key: "intangibleAssetDeduction", label: "無形固定資産控除額", help: "実質価値が説明しにくい場合に控除します。" },
  { key: "deferredAssetDeduction", label: "繰延資産控除額", help: "保守的に評価されやすい項目です。" },
  { key: "otherAssetDeduction", label: "その他資産性控除額", help: "資産性が弱い項目を入力します。" },
  { key: "quasiCapitalRepresentativeLoan", label: "代表者借入金のうち資本性評価額", help: "実質自己資本に近いものとして加算します。" }
];

function parseAdjustmentAmount(value: string): number {
  const normalized = value.replace(/,/g, "").trim();
  if (!normalized) return 0;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function RealityAdjustmentForm({
  value,
  onChange
}: {
  value: RealityAdjustments;
  onChange: (value: RealityAdjustments) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => (
        <label key={field.key} className="grid gap-2 rounded-md border border-slate-200 bg-white p-4 shadow-soft">
          <span className="text-sm font-bold text-slate-700">{field.label}</span>
          <input
            inputMode="decimal"
            value={value[field.key] ? formatNumber(value[field.key]) : ""}
            onChange={(event) => onChange({ ...value, [field.key]: parseAdjustmentAmount(event.target.value) })}
            className="rounded-md border border-slate-300 bg-white px-3 py-3 text-right text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
          />
          <span className="text-xs text-muted">{field.help}</span>
        </label>
      ))}
    </div>
  );
}
