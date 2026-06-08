import { findIndustryBySelection } from "@/data/industryClassifications";
import { getIndustryBenchmark } from "@/data/industryBenchmarks";
import type {
  CalculatedIndicators,
  DiagnosisState,
  IndustryBenchmark,
  IndustryComparison,
  IndustryComparisonRow
} from "@/types";

type BenchmarkMetricKey = Exclude<
  keyof IndustryBenchmark,
  "level" | "code" | "sourceName" | "fiscalYear"
>;

type MetricDefinition = {
  key: BenchmarkMetricKey;
  label: string;
  ownValue: (indicators: CalculatedIndicators) => number | null;
  higherIsBetter: boolean;
};

const metricDefinitions: MetricDefinition[] = [
  { key: "grossProfitMargin", label: "売上総利益率", ownValue: (i) => i.grossMarginRatio, higherIsBetter: true },
  { key: "operatingProfitMargin", label: "営業利益率", ownValue: (i) => i.operatingMarginRatio, higherIsBetter: true },
  { key: "ordinaryProfitMargin", label: "経常利益率", ownValue: (i) => i.ordinaryMarginRatio, higherIsBetter: true },
  { key: "equityRatio", label: "自己資本比率", ownValue: (i) => i.realityEquityRatio, higherIsBetter: true },
  { key: "currentRatio", label: "流動比率", ownValue: (i) => i.currentRatio, higherIsBetter: true },
  { key: "cashToMonthlySales", label: "現預金月商倍率", ownValue: (i) => i.liquidityRatio, higherIsBetter: true },
  { key: "debtToMonthlySales", label: "借入金月商倍率", ownValue: (i) => i.debtMonthlySalesRatio, higherIsBetter: false }
];

function isNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function scoreRatio(ratio: number): number {
  if (ratio >= 1.2) return 100;
  if (ratio >= 1) return 80;
  if (ratio >= 0.9) return 60;
  if (ratio >= 0.8) return 40;
  return 20;
}

function evaluateRow(ownValue: number, benchmarkValue: number, higherIsBetter: boolean): string {
  const ratio = higherIsBetter
    ? ownValue / benchmarkValue
    : ownValue === 0
      ? 1.2
      : benchmarkValue / ownValue;
  if (ratio >= 1.2) return "同業比で良好";
  if (ratio >= 1) return "同業比でやや良好";
  if (ratio >= 0.9) return "同業比で概ね平均水準";
  return "同業比で改善余地あり";
}

function classificationLevelLabel(level: IndustryBenchmark["level"]): IndustryComparison["classificationLevel"] {
  if (level === "small") return "small";
  if (level === "middle") return "middle";
  return "large";
}

export function compareWithIndustry(
  state: DiagnosisState,
  indicators: CalculatedIndicators,
  financialComplete = true
): IndustryComparison {
  const classification = findIndustryBySelection(state.industrySelection, state.customIndustryClassifications);
  const benchmark = getIndustryBenchmark(state.industrySelection, state.customIndustryBenchmarks);
  const selectedIndustryLabel = classification
    ? `${classification.largeName} > ${classification.middleName} > ${classification.smallName}`
    : "未選択";

  if (!state.industrySelection.smallCode && !state.industrySelection.middleCode && !state.industrySelection.largeCode) {
    return {
      classificationLevel: "unregistered",
      selectedIndustryLabel,
      rows: [],
      strengths: [],
      weaknesses: [],
      comment: "業種が未選択のため、業界平均比較は未判定です。"
    };
  }

  if (!financialComplete) {
    return {
      classificationLevel: "unregistered",
      selectedIndustryLabel,
      rows: [],
      strengths: [],
      weaknesses: [],
      comment: "決算書情報が未入力のため、業界平均比較は未判定です。"
    };
  }

  if (!benchmark) {
    return {
      classificationLevel: "unregistered",
      selectedIndustryLabel,
      rows: [],
      strengths: [],
      weaknesses: [],
      comment:
        "選択された業種の業界平均データは未登録です。業界平均比較を行うには、業界平均マスタにデータを追加してください。"
    };
  }

  const rows = metricDefinitions.reduce<IndustryComparisonRow[]>((items, metric) => {
    const benchmarkValue = benchmark[metric.key];
    const ownValue = metric.ownValue(indicators);
    if (!isNumber(ownValue) || typeof benchmarkValue !== "number" || benchmarkValue === 0) return items;
    items.push({
      key: metric.key,
      label: metric.label,
      ownValue,
      benchmarkValue,
      difference: ownValue - benchmarkValue,
      evaluation: evaluateRow(ownValue, benchmarkValue, metric.higherIsBetter)
    });
    return items;
  }, []);

  const rowScores = rows.map((row) => {
    const metric = metricDefinitions.find((item) => item.key === row.key);
    if (!metric || !row.benchmarkValue) return 0;
    const ratio = metric.higherIsBetter
      ? row.ownValue / row.benchmarkValue
      : row.ownValue === 0
        ? 1.2
        : row.benchmarkValue / row.ownValue;
    return scoreRatio(ratio);
  });
  const score = rowScores.length
    ? Math.round(rowScores.reduce((sum, item) => sum + item, 0) / rowScores.length)
    : undefined;
  const strengths = rows
    .filter((row) => row.evaluation.includes("良好"))
    .map((row) => row.label)
    .slice(0, 3);
  const weaknesses = rows
    .filter((row) => row.evaluation.includes("改善"))
    .map((row) => row.label)
    .slice(0, 3);

  return {
    score,
    sourceName: benchmark.sourceName,
    fiscalYear: benchmark.fiscalYear,
    classificationLevel: classificationLevelLabel(benchmark.level),
    selectedIndustryLabel,
    rows,
    strengths,
    weaknesses,
    comment:
      weaknesses.length > 0
        ? `同業比では${strengths.join("、") || "一部指標"}に強みがありますが、${weaknesses.join("、")}に改善余地があります。`
        : "同業平均と比較して大きく劣後する指標は限定的です。現在の強みを金融機関向け説明資料に反映しやすい状態です。"
  };
}
