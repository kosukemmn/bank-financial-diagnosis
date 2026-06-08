import type { IndustryBenchmark, IndustrySelection } from "@/types";
import { industryClassifications } from "./industryClassifications";

export const industries = industryClassifications.map((item) => ({
  id: item.smallCode,
  label: item.smallName
}));

const sourceName = "アプリ内サンプル 業界平均マスタ";
const fiscalYear = "2024年度";

export const industryBenchmarks: IndustryBenchmark[] = [
  {
    level: "large",
    code: "D",
    sourceName,
    fiscalYear,
    grossProfitMargin: 24,
    operatingProfitMargin: 4,
    ordinaryProfitMargin: 3.5,
    equityRatio: 26,
    currentRatio: 130,
    cashToMonthlySales: 1.2,
    debtToMonthlySales: 6
  },
  {
    level: "small",
    code: "D06-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 24,
    operatingProfitMargin: 4.5,
    ordinaryProfitMargin: 4,
    equityRatio: 28,
    currentRatio: 135,
    cashToMonthlySales: 1.3,
    debtToMonthlySales: 5.8
  },
  {
    level: "large",
    code: "E",
    sourceName,
    fiscalYear,
    grossProfitMargin: 28,
    operatingProfitMargin: 5,
    ordinaryProfitMargin: 4.5,
    equityRatio: 30,
    currentRatio: 145,
    cashToMonthlySales: 1.4,
    debtToMonthlySales: 4.8
  },
  {
    level: "small",
    code: "E09-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 27,
    operatingProfitMargin: 5.2,
    ordinaryProfitMargin: 4.8,
    equityRatio: 32,
    currentRatio: 150,
    cashToMonthlySales: 1.6,
    debtToMonthlySales: 4.2
  },
  {
    level: "large",
    code: "G",
    sourceName,
    fiscalYear,
    grossProfitMargin: 31,
    operatingProfitMargin: 4.5,
    ordinaryProfitMargin: 4,
    equityRatio: 27,
    currentRatio: 135,
    cashToMonthlySales: 1.2,
    debtToMonthlySales: 5
  },
  {
    level: "small",
    code: "G39-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 30,
    operatingProfitMargin: 4,
    ordinaryProfitMargin: 3.5,
    equityRatio: 25,
    currentRatio: 130,
    cashToMonthlySales: 1.1,
    debtToMonthlySales: 5.5
  },
  {
    level: "large",
    code: "I",
    sourceName,
    fiscalYear,
    grossProfitMargin: 32,
    operatingProfitMargin: 3.5,
    ordinaryProfitMargin: 3,
    equityRatio: 22,
    currentRatio: 125,
    cashToMonthlySales: 1,
    debtToMonthlySales: 6
  },
  {
    level: "middle",
    code: "I58",
    sourceName,
    fiscalYear,
    grossProfitMargin: 34,
    operatingProfitMargin: 4,
    ordinaryProfitMargin: 3.5,
    equityRatio: 20,
    currentRatio: 120,
    cashToMonthlySales: 1,
    debtToMonthlySales: 6.8
  },
  {
    level: "small",
    code: "I58-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 33,
    operatingProfitMargin: 4,
    ordinaryProfitMargin: 3.6,
    equityRatio: 19,
    currentRatio: 118,
    cashToMonthlySales: 1,
    debtToMonthlySales: 7
  },
  {
    level: "large",
    code: "K",
    sourceName,
    fiscalYear,
    grossProfitMargin: 35,
    operatingProfitMargin: 7,
    ordinaryProfitMargin: 6.5,
    equityRatio: 28,
    currentRatio: 140,
    cashToMonthlySales: 1.3,
    debtToMonthlySales: 8
  },
  {
    level: "small",
    code: "K68-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 32,
    operatingProfitMargin: 7.5,
    ordinaryProfitMargin: 7,
    equityRatio: 30,
    currentRatio: 145,
    cashToMonthlySales: 1.4,
    debtToMonthlySales: 8
  },
  {
    level: "large",
    code: "L",
    sourceName,
    fiscalYear,
    grossProfitMargin: 64,
    operatingProfitMargin: 6,
    ordinaryProfitMargin: 5.5,
    equityRatio: 30,
    currentRatio: 145,
    cashToMonthlySales: 1.5,
    debtToMonthlySales: 4.5
  },
  {
    level: "small",
    code: "L72-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 62,
    operatingProfitMargin: 5.5,
    ordinaryProfitMargin: 5,
    equityRatio: 27,
    currentRatio: 138,
    cashToMonthlySales: 1.3,
    debtToMonthlySales: 4.8
  },
  {
    level: "large",
    code: "M",
    sourceName,
    fiscalYear,
    grossProfitMargin: 68,
    operatingProfitMargin: 6,
    ordinaryProfitMargin: 5.5,
    equityRatio: 21,
    currentRatio: 125,
    cashToMonthlySales: 1.1,
    debtToMonthlySales: 6.5
  },
  {
    level: "middle",
    code: "M76",
    sourceName,
    fiscalYear,
    grossProfitMargin: 70,
    operatingProfitMargin: 6.5,
    ordinaryProfitMargin: 5.8,
    equityRatio: 22,
    currentRatio: 126,
    cashToMonthlySales: 1.15,
    debtToMonthlySales: 6.2
  },
  {
    level: "small",
    code: "M76-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 72,
    operatingProfitMargin: 9,
    ordinaryProfitMargin: 8,
    equityRatio: 35,
    currentRatio: 160,
    cashToMonthlySales: 2,
    debtToMonthlySales: 3.5
  },
  {
    level: "small",
    code: "M76-02-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 70,
    operatingProfitMargin: 7,
    ordinaryProfitMargin: 6,
    equityRatio: 22,
    currentRatio: 125,
    cashToMonthlySales: 1.2,
    debtToMonthlySales: 6.5
  },
  {
    level: "large",
    code: "N",
    sourceName,
    fiscalYear,
    grossProfitMargin: 62,
    operatingProfitMargin: 5,
    ordinaryProfitMargin: 4.5,
    equityRatio: 22,
    currentRatio: 120,
    cashToMonthlySales: 1.1,
    debtToMonthlySales: 5.5
  },
  {
    level: "small",
    code: "N80-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 65,
    operatingProfitMargin: 5,
    ordinaryProfitMargin: 4.5,
    equityRatio: 20,
    currentRatio: 115,
    cashToMonthlySales: 1,
    debtToMonthlySales: 6
  },
  {
    level: "large",
    code: "O",
    sourceName,
    fiscalYear,
    grossProfitMargin: 78,
    operatingProfitMargin: 7,
    ordinaryProfitMargin: 6.5,
    equityRatio: 32,
    currentRatio: 150,
    cashToMonthlySales: 1.6,
    debtToMonthlySales: 4
  },
  {
    level: "small",
    code: "O82-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 79,
    operatingProfitMargin: 7.5,
    ordinaryProfitMargin: 7,
    equityRatio: 33,
    currentRatio: 152,
    cashToMonthlySales: 1.7,
    debtToMonthlySales: 3.8
  },
  {
    level: "large",
    code: "P",
    sourceName,
    fiscalYear,
    grossProfitMargin: 78,
    operatingProfitMargin: 7.5,
    ordinaryProfitMargin: 6.8,
    equityRatio: 33,
    currentRatio: 150,
    cashToMonthlySales: 1.7,
    debtToMonthlySales: 4
  },
  {
    level: "small",
    code: "P83-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 80,
    operatingProfitMargin: 8,
    ordinaryProfitMargin: 7,
    equityRatio: 34,
    currentRatio: 155,
    cashToMonthlySales: 1.8,
    debtToMonthlySales: 3.8
  },
  {
    level: "large",
    code: "R",
    sourceName,
    fiscalYear,
    grossProfitMargin: 58,
    operatingProfitMargin: 4.8,
    ordinaryProfitMargin: 4.2,
    equityRatio: 24,
    currentRatio: 130,
    cashToMonthlySales: 1.2,
    debtToMonthlySales: 5.2
  },
  {
    level: "small",
    code: "R91-01-001",
    sourceName,
    fiscalYear,
    grossProfitMargin: 55,
    operatingProfitMargin: 4.5,
    ordinaryProfitMargin: 4,
    equityRatio: 23,
    currentRatio: 128,
    cashToMonthlySales: 1.1,
    debtToMonthlySales: 5.5
  }
];

export function resolveIndustryBenchmarks(custom: IndustryBenchmark[] = []) {
  const merged = new Map<string, IndustryBenchmark>();
  for (const item of industryBenchmarks) merged.set(`${item.level}:${item.code}`, item);
  for (const item of custom) merged.set(`${item.level}:${item.code}`, item);
  return Array.from(merged.values());
}

export function getIndustryBenchmark(
  selection: IndustrySelection,
  custom: IndustryBenchmark[] = []
): IndustryBenchmark | undefined {
  const items = resolveIndustryBenchmarks(custom);
  return (
    items.find((item) => item.level === "small" && item.code === selection.smallCode) ??
    items.find((item) => item.level === "middle" && item.code === selection.middleCode) ??
    items.find((item) => item.level === "large" && item.code === selection.largeCode)
  );
}

export function getProfitabilityThresholds(
  selection: IndustrySelection,
  custom: IndustryBenchmark[] = []
): {
  grossMarginExcellent: number;
  grossMarginGood: number;
  grossMarginWatch: number;
} {
  const benchmark = getIndustryBenchmark(selection, custom);
  const gross = benchmark?.grossProfitMargin ?? 50;
  return {
    grossMarginExcellent: gross * 1.1,
    grossMarginGood: gross,
    grossMarginWatch: gross * 0.75
  };
}
