import { formatScore } from "@/lib/formatting";

type ScoreCardTone = "default" | "blue" | "gold" | "bank";

const toneClasses: Record<ScoreCardTone, { text: string; bar: string }> = {
  default: { text: "text-ink", bar: "bg-slate-500" },
  blue: { text: "text-bank", bar: "bg-bank" },
  bank: { text: "text-bankDark", bar: "bg-bankDark" },
  gold: { text: "text-gold", bar: "bg-gold" }
};

export function ScoreCard({
  label,
  score,
  statusLabel = "未判定",
  tone = "default"
}: {
  label: string;
  score?: number | null;
  statusLabel?: string;
  tone?: ScoreCardTone;
}) {
  const hasScore = typeof score === "number" && Number.isFinite(score);
  const colors = toneClasses[tone];

  return (
    <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className={`mt-2 text-4xl font-bold ${hasScore ? colors.text : "text-slate-500"}`}>
        {hasScore ? formatScore(score) : statusLabel}
      </p>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div
          className={`h-2 rounded-full ${colors.bar}`}
          style={{ width: hasScore ? `${Math.max(0, Math.min(100, score))}%` : "0%" }}
        />
      </div>
    </div>
  );
}
