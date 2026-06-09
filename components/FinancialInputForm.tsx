import type { FinancialStatements } from "@/types";
import { formatNumber } from "@/lib/formatting";

const groups: { title: string; fields: { key: keyof FinancialStatements; label: string }[] }[] = [
  {
    title: "損益計算書",
    fields: [
      { key: "sales", label: "売上高" },
      { key: "costOfSales", label: "売上原価" },
      { key: "grossProfit", label: "売上総利益" },
      { key: "sga", label: "販売管理費" },
      { key: "operatingProfit", label: "営業利益" },
      { key: "ordinaryProfit", label: "経常利益" },
      { key: "netProfit", label: "当期純利益" },
      { key: "depreciation", label: "減価償却費" }
    ]
  },
  {
    title: "貸借対照表",
    fields: [
      { key: "cash", label: "現預金" },
      { key: "accountsReceivable", label: "売掛金" },
      { key: "inventory", label: "棚卸資産" },
      { key: "currentAssets", label: "流動資産" },
      { key: "fixedAssets", label: "固定資産" },
      { key: "totalAssets", label: "総資産" },
      { key: "shortTermDebt", label: "短期借入金" },
      { key: "currentPortionLongTermDebt", label: "1年以内返済長期借入金" },
      { key: "longTermDebt", label: "長期借入金" },
      { key: "accountsPayable", label: "買掛金" },
      { key: "currentLiabilities", label: "流動負債" },
      { key: "fixedLiabilities", label: "固定負債" },
      { key: "netAssets", label: "純資産" }
    ]
  }
];

function parseMoneyInput(value: string): number | null {
  const cleaned = value.replace(/,/g, "").trim();
  if (cleaned === "") return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function FinancialInputForm({
  value,
  onChange
}: {
  value: FinancialStatements;
  onChange: (value: FinancialStatements) => void;
}) {
  return (
    <div className="grid gap-6">
      {groups.map((group) => (
        <section key={group.title} className="rounded-md border border-blue-100 bg-white p-5 shadow-soft">
          <h2 className="text-xl font-bold text-ink">{group.title}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {group.fields.map((field) => (
              <label key={field.key} className="grid gap-2">
                <span className="text-sm font-semibold text-slate-700">{field.label}</span>
                <input
                  inputMode="decimal"
                  value={value[field.key] === null || value[field.key] === undefined ? "" : formatNumber(value[field.key] ?? 0)}
                  onChange={(event) =>
                    onChange({
                      ...value,
                      [field.key]: parseMoneyInput(event.target.value)
                    })
                  }
                  className="rounded-md border border-slate-300 bg-white px-3 py-3 text-right text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
                />
              </label>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
