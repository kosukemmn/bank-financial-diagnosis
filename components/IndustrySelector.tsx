import {
  middleClassificationsForLarge,
  smallClassificationsForMiddle,
  uniqueLargeClassifications
} from "@/data/industryClassifications";
import type { IndustryClassification, IndustrySelection } from "@/types";

export function IndustrySelector({
  value,
  customClassifications = [],
  onChange
}: {
  value: IndustrySelection;
  customClassifications?: IndustryClassification[];
  onChange: (value: IndustrySelection) => void;
}) {
  const largeOptions = uniqueLargeClassifications(customClassifications);
  const middleOptions = value.largeCode ? middleClassificationsForLarge(value.largeCode, customClassifications) : [];
  const smallOptions = value.middleCode ? smallClassificationsForMiddle(value.middleCode, customClassifications) : [];

  return (
    <div className="grid gap-5 rounded-md border border-slate-200 bg-white p-5 shadow-soft">
      <p className="text-sm leading-6 text-muted">
        日本標準産業分類に近い形で、大分類、中分類、小分類の順に選択します。Ver.0.1ではサンプル分類のみ登録しています。
      </p>
      <div className="grid gap-4 lg:grid-cols-3">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">大分類</span>
          <select
            value={value.largeCode}
            onChange={(event) =>
              onChange({ largeCode: event.target.value, middleCode: "", smallCode: "" })
            }
            className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
          >
            <option value="">選択してください</option>
            {largeOptions.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">中分類</span>
          <select
            value={value.middleCode}
            onChange={(event) =>
              onChange({ largeCode: value.largeCode, middleCode: event.target.value, smallCode: "" })
            }
            disabled={!value.largeCode}
            className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20 disabled:bg-slate-100"
          >
            <option value="">選択してください</option>
            {middleOptions.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">小分類</span>
          <select
            value={value.smallCode}
            onChange={(event) =>
              onChange({ largeCode: value.largeCode, middleCode: value.middleCode, smallCode: event.target.value })
            }
            disabled={!value.middleCode}
            className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20 disabled:bg-slate-100"
          >
            <option value="">選択してください</option>
            {smallOptions.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
