import { formatNumber, formatPercent } from "@/lib/formatting";
import type { CalculatedIndicators } from "@/types";

const rows: { key: keyof CalculatedIndicators; label: string; type: "percent" | "number" | "money" }[] = [
  { key: "grossMarginRatio", label: "粗利率", type: "percent" },
  { key: "ordinaryMarginRatio", label: "経常利益率", type: "percent" },
  { key: "debtMonthlySalesRatio", label: "借入金月商倍率", type: "number" },
  { key: "debtRepaymentYears", label: "債務償還年数", type: "number" },
  { key: "receivableCollectionMonths", label: "売掛金回転期間", type: "number" },
  { key: "inventoryTurnoverMonths", label: "在庫回転期間", type: "number" },
  { key: "payablePaymentMonths", label: "買掛金回転期間", type: "number" },
  { key: "liquidityRatio", label: "現預金月商倍率", type: "number" },
  { key: "currentRatio", label: "流動比率", type: "percent" },
  { key: "fixedLongTermFitRatio", label: "固定長期適合率", type: "percent" },
  { key: "equityRatio", label: "決算書上の自己資本比率", type: "percent" },
  { key: "realityEquityRatio", label: "実質自己資本比率", type: "percent" },
  { key: "realityNetAssets", label: "実質純資産", type: "money" },
  { key: "realityTotalAssets", label: "実質総資産", type: "money" }
];

function renderValue(value: number | null, type: "percent" | "number" | "money") {
  if (value === null || value === undefined || !Number.isFinite(value)) return "算定不可";
  if (type === "percent") return formatPercent(value);
  if (type === "money") return `${formatNumber(value)}円`;
  return value.toFixed(1);
}

export function IndicatorTable({ indicators }: { indicators: CalculatedIndicators }) {
  return (
    <div className="overflow-hidden rounded-md border border-blue-100 bg-white">
      <table className="w-full border-collapse text-sm">
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-slate-100 last:border-b-0">
              <th className="bg-bankLight px-4 py-3 text-left font-semibold text-slate-700">{row.label}</th>
              <td className="px-4 py-3 text-right font-bold">{renderValue(indicators[row.key], row.type)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
