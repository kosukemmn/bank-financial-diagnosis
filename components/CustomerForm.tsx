import type { CustomerInfo } from "@/types";

const fields: { key: keyof CustomerInfo; label: string; type?: string }[] = [
  { key: "companyName", label: "会社名" },
  { key: "representativeName", label: "代表者名" },
  { key: "meetingDate", label: "面談日", type: "date" },
  { key: "fiscalYear", label: "決算期" }
];

export function CustomerForm({
  value,
  onChange
}: {
  value: CustomerInfo;
  onChange: (value: CustomerInfo) => void;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {fields.map((field) => (
        <label key={field.key} className="grid gap-2">
          <span className="text-sm font-semibold text-slate-700">{field.label}</span>
          <input
            type={field.type ?? "text"}
            value={value[field.key]}
            onChange={(event) => onChange({ ...value, [field.key]: event.target.value })}
            className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
          />
        </label>
      ))}
      <label className="grid gap-2 lg:col-span-2">
        <span className="text-sm font-semibold text-slate-700">メモ</span>
        <textarea
          value={value.memo}
          onChange={(event) => onChange({ ...value, memo: event.target.value })}
          rows={5}
          className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
        />
      </label>
    </div>
  );
}
