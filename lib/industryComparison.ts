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
  valueType: "percent" | "number";
  goodComment: string;
  averageComment: string;
  weakComment: string;
};

const metricDefinitions: MetricDefinition[] = [
  {
    key: "grossProfitMargin",
    label: "売上総利益率",
    ownValue: (i) => i.grossMarginRatio,
    higherIsBetter: true,
    valueType: "percent",
    goodComment: "売上総利益率は業界平均を上回っており、粗利確保力は同業比で良好です。",
    averageComment: "売上総利益率は業界平均並みで、粗利確保力は標準的です。",
    weakComment: "売上総利益率は業界平均を下回っており、原価管理や販売単価に改善余地があります。"
  },
  {
    key: "operatingProfitMargin",
    label: "営業利益率",
    ownValue: (i) => i.operatingMarginRatio,
    higherIsBetter: true,
    valueType: "percent",
    goodComment: "営業利益率は業界平均を上回っており、本業の収益力は同業比で良好です。",
    averageComment: "営業利益率は業界平均並みで、本業の収益力は標準的です。",
    weakComment: "営業利益率は業界平均を下回っており、固定費や販売管理費の負担に注意が必要です。"
  },
  {
    key: "ordinaryProfitMargin",
    label: "経常利益率",
    ownValue: (i) => i.ordinaryMarginRatio,
    higherIsBetter: true,
    valueType: "percent",
    goodComment: "経常利益率は業界平均を上回っており、財務費用等を含めた収益力は同業比で良好です。",
    averageComment: "経常利益率は業界平均並みで、経常的な利益水準は標準的です。",
    weakComment: "経常利益率は業界平均を下回っており、支払利息や営業外損益を含めた利益改善が課題です。"
  },
  {
    key: "equityRatio",
    label: "自己資本比率",
    ownValue: (i) => i.equityRatio,
    higherIsBetter: true,
    valueType: "percent",
    goodComment: "自己資本比率は業界平均を上回っており、財務安全性は同業比で良好です。",
    averageComment: "自己資本比率は業界平均並みで、財務安全性は標準的です。",
    weakComment: "自己資本比率は業界平均を下回っており、内部留保の蓄積や資本増強が課題です。"
  },
  {
    key: "currentRatio",
    label: "流動比率",
    ownValue: (i) => i.currentRatio,
    higherIsBetter: true,
    valueType: "percent",
    goodComment: "流動比率は業界平均を上回っており、短期支払能力は同業比で良好です。",
    averageComment: "流動比率は業界平均並みで、短期支払能力は標準的です。",
    weakComment: "流動比率は業界平均を下回っており、短期資金繰りへの注意が必要です。"
  },
  {
    key: "debtToMonthlySales",
    label: "借入金月商倍率",
    ownValue: (i) => i.debtMonthlySalesRatio,
    higherIsBetter: false,
    valueType: "number",
    goodComment: "借入金月商倍率は業界平均を下回っており、借入依存度は同業比で抑えられています。",
    averageComment: "借入金月商倍率は業界平均並みで、借入依存度は標準的です。",
    weakComment: "借入金月商倍率は業界平均を上回っており、借入依存度には注意が必要です。"
  },
  {
    key: "debtRepaymentYears",
    label: "債務償還年数",
    ownValue: (i) => i.debtRepaymentYears,
    higherIsBetter: false,
    valueType: "number",
    goodComment: "債務償還年数は業界平均を下回っており、返済能力は同業比で良好です。",
    averageComment: "債務償還年数は業界平均並みで、返済能力は標準的です。",
    weakComment: "債務償還年数は業界平均を上回っており、返済負担の重さに注意が必要です。"
  },
  {
    key: "receivableCollectionMonths",
    label: "売掛金回収期間",
    ownValue: (i) => i.receivableCollectionMonths,
    higherIsBetter: false,
    valueType: "number",
    goodComment: "売掛金回収期間は業界平均を下回っており、回収サイトは同業比で良好です。",
    averageComment: "売掛金回収期間は業界平均並みで、回収サイトは標準的です。",
    weakComment: "売掛金回収期間は業界平均を上回っており、回収遅延や与信管理に注意が必要です。"
  },
  {
    key: "inventoryTurnoverMonths",
    label: "在庫回転期間",
    ownValue: (i) => i.inventoryTurnoverMonths,
    higherIsBetter: false,
    valueType: "number",
    goodComment: "在庫回転期間は業界平均を下回っており、在庫効率は同業比で良好です。",
    averageComment: "在庫回転期間は業界平均並みで、在庫効率は標準的です。",
    weakComment: "在庫回転期間は業界平均を上回っており、滞留在庫や仕入計画の見直し余地があります。"
  },
  {
    key: "payablePaymentMonths",
    label: "買掛金支払期間",
    ownValue: (i) => i.payablePaymentMonths,
    higherIsBetter: false,
    valueType: "number",
    goodComment: "買掛金支払期間は業界平均を下回っており、仕入債務の支払負担は同業比で軽い状態です。",
    averageComment: "買掛金支払期間は業界平均並みで、仕入債務の支払サイトは標準的です。",
    weakComment: "買掛金支払期間は業界平均を上回っており、仕入債務の支払サイト長期化に注意が必要です。"
  }
];

function isNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function compareMetric(
  ownValue: number,
  benchmarkValue: number,
  metric: MetricDefinition
): Pick<IndustryComparisonRow, "evaluation" | "comment"> {
  const good = metric.higherIsBetter
    ? ownValue >= benchmarkValue * 1.1
    : ownValue <= benchmarkValue * 0.9;
  const average = metric.higherIsBetter
    ? ownValue >= benchmarkValue * 0.9
    : ownValue <= benchmarkValue * 1.1;

  if (good) return { evaluation: "業界平均より良好", comment: metric.goodComment };
  if (average) return { evaluation: "業界平均並み", comment: metric.averageComment };
  return { evaluation: "業界平均より劣後", comment: metric.weakComment };
}

function scoreEvaluation(evaluation: IndustryComparisonRow["evaluation"]): number {
  if (evaluation === "業界平均より良好") return 100;
  if (evaluation === "業界平均並み") return 70;
  return 40;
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
      comment: "業種が未選択のため、同業比較は未判定です。"
    };
  }

  if (!financialComplete) {
    return {
      classificationLevel: "unregistered",
      selectedIndustryLabel,
      rows: [],
      strengths: [],
      weaknesses: [],
      comment: "決算書情報が未入力のため、同業比較は未判定です。"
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
        "選択された業種の業界平均データは未登録です。同業比較を行うには、業界平均マスタにデータを追加してください。"
    };
  }

  const rows = metricDefinitions.reduce<IndustryComparisonRow[]>((items, metric) => {
    const benchmarkValue = benchmark[metric.key];
    const ownValue = metric.ownValue(indicators);
    if (!isNumber(ownValue) || typeof benchmarkValue !== "number" || benchmarkValue === 0) return items;
    const comparison = compareMetric(ownValue, benchmarkValue, metric);
    items.push({
      key: metric.key,
      label: metric.label,
      ownValue,
      benchmarkValue,
      difference: ownValue - benchmarkValue,
      valueType: metric.valueType,
      ...comparison
    });
    return items;
  }, []);

  const rowScores = rows.map((row) => scoreEvaluation(row.evaluation));
  const score = rowScores.length
    ? Math.round(rowScores.reduce((sum, item) => sum + item, 0) / rowScores.length)
    : undefined;
  const strengths = rows
    .filter((row) => row.evaluation === "業界平均より良好")
    .map((row) => row.label)
    .slice(0, 3);
  const weaknesses = rows
    .filter((row) => row.evaluation === "業界平均より劣後")
    .map((row) => row.label)
    .slice(0, 3);
  const keyComments = [
    rows.find((row) => row.key === "grossProfitMargin")?.comment,
    rows.find((row) => row.key === "debtToMonthlySales")?.comment,
    rows.find((row) => row.key === "debtRepaymentYears")?.comment,
    rows.find((row) => row.key === "equityRatio")?.comment
  ].filter(Boolean);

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
      keyComments.length > 0
        ? `同業比較: ${keyComments.join(" ")}`
        : "同業比較に必要な指標が不足しています。"
  };
}
