import { surveyQuestions } from "@/data/surveyQuestions";
import type { DiagnosisResult, DiagnosisState, FinancialStatements, OverallRating } from "@/types";
import { buildComments, buildGapComment } from "./comments";
import { calculateIndicators, calculateRealityIndicators } from "./finance";
import { compareWithIndustry } from "./industryComparison";

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function isNumber(value: number | null | undefined): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function numberOrZero(value: number | null | undefined): number {
  return isNumber(value) ? value : 0;
}

function pointsFromThreshold(value: number | null, thresholds: [number, number, number, number], max: number): number {
  if (!isNumber(value)) return 0;
  if (value >= thresholds[0]) return max;
  if (value >= thresholds[1]) return max * 0.8;
  if (value >= thresholds[2]) return max * 0.6;
  if (value >= thresholds[3]) return max * 0.4;
  return max * 0.2;
}

function inversePoints(value: number | null, thresholds: [number, number, number, number], max: number): number {
  if (!isNumber(value)) return 0;
  if (value <= thresholds[0]) return max;
  if (value <= thresholds[1]) return max * 0.8;
  if (value <= thresholds[2]) return max * 0.6;
  if (value <= thresholds[3]) return max * 0.4;
  return max * 0.2;
}

function ratingFromScore(score: number): OverallRating {
  if (score >= 90) return "S";
  if (score >= 80) return "A";
  if (score >= 70) return "AB";
  if (score >= 60) return "B";
  if (score >= 50) return "BC";
  if (score >= 40) return "C";
  if (score >= 30) return "CD";
  return "D";
}

export function isFinancialInputComplete(financials: FinancialStatements): boolean {
  const required: (keyof FinancialStatements)[] = [
    "sales",
    "grossProfit",
    "operatingProfit",
    "ordinaryProfit",
    "cash",
    "currentAssets",
    "fixedAssets",
    "totalAssets",
    "currentLiabilities",
    "fixedLiabilities",
    "netAssets"
  ];

  return required.every((key) => isNumber(financials[key]));
}

function scoreSurvey(state: DiagnosisState): number | null {
  if (state.surveyAnswers.length !== surveyQuestions.length) return null;
  return clampScore((state.surveyAnswers.reduce((sum, item) => sum + item.score, 0) / 75) * 100);
}

type OverallRatingInput = Pick<
  DiagnosisResult,
  | "calculatedIndicators"
  | "profitabilityScore"
  | "safetyScore"
  | "repaymentScore"
  | "liquidityScore"
  | "financialSoundnessScore"
  | "isFinancialScoreAvailable"
>;

function buildOverallRating(
  state: DiagnosisState,
  result: OverallRatingInput
): { score: number | null; rating: OverallRating | null; reason: string } {
  if (!result.isFinancialScoreAvailable) {
    return {
      score: null,
      rating: null,
      reason: "決算書主要項目が未入力のため、総合評点は未判定です。"
    };
  }

  const indicators = result.calculatedIndicators;
  const operatingProfit = numberOrZero(state.financials.operatingProfit);
  const ordinaryProfit = numberOrZero(state.financials.ordinaryProfit);
  const operatingCashFlowProxy = ordinaryProfit + numberOrZero(state.financials.depreciation);
  const netAssets = numberOrZero(state.financials.netAssets);
  const totalDebt =
    numberOrZero(state.financials.shortTermDebt) +
    numberOrZero(state.financials.currentPortionLongTermDebt) +
    numberOrZero(state.financials.longTermDebt);

  const seriousIssues: string[] = [];
  const concerns: string[] = [];
  const positives: string[] = [];

  if (netAssets < 0 || (isNumber(indicators.realityNetAssets) && indicators.realityNetAssets < 0)) {
    seriousIssues.push("債務超過または実質債務超過の懸念があります");
  }
  if (isNumber(indicators.realityEquityRatio) && indicators.realityEquityRatio < 0) {
    seriousIssues.push("実質自己資本比率がマイナスです");
  }
  if (operatingCashFlowProxy <= 0 && totalDebt > 0) {
    seriousIssues.push("営業キャッシュフロー相当額が不足しています");
  }
  if (isNumber(indicators.debtRepaymentYears) && indicators.debtRepaymentYears >= 20) {
    seriousIssues.push("債務償還年数が長期化しています");
  }

  if (isNumber(indicators.realityEquityRatio)) {
    if (indicators.realityEquityRatio >= 20) positives.push("実質自己資本比率は一定水準にあります");
    else if (indicators.realityEquityRatio < 10) concerns.push("実質自己資本比率が低水準です");
  }
  if (operatingProfit > 0 && ordinaryProfit > 0) {
    positives.push("営業利益・経常利益を確保しています");
  } else {
    concerns.push("営業利益または経常利益に赤字懸念があります");
  }
  if (operatingCashFlowProxy > 0) {
    positives.push("営業キャッシュフロー相当額はプラスです");
  } else {
    concerns.push("営業キャッシュフロー相当額が弱い状態です");
  }
  if (isNumber(indicators.debtRepaymentYears)) {
    if (indicators.debtRepaymentYears <= 10) positives.push("債務償還年数は一定水準にあります");
    else if (indicators.debtRepaymentYears > 15) concerns.push("債務償還年数が重い状態です");
  }
  if (isNumber(indicators.debtMonthlySalesRatio)) {
    if (indicators.debtMonthlySalesRatio <= 6) positives.push("借入金月商倍率は一定水準にあります");
    else if (indicators.debtMonthlySalesRatio > 12) concerns.push("借入金月商倍率が高い状態です");
  }
  if (isNumber(indicators.currentRatio)) {
    if (indicators.currentRatio >= 120) positives.push("流動比率は一定水準にあります");
    else if (indicators.currentRatio < 100) concerns.push("流動比率が低く、短期支払能力に注意が必要です");
  }
  if (isNumber(result.financialSoundnessScore)) {
    if (result.financialSoundnessScore >= 80) positives.push("実質財務チェック上の大きな控除項目は限定的です");
    else concerns.push("実質財務チェック上、資産性の確認が必要な項目があります");
  }

  const baseScore = clampScore(
    numberOrZero(result.profitabilityScore) * 0.25 +
      numberOrZero(result.safetyScore) * 0.25 +
      numberOrZero(result.repaymentScore) * 0.25 +
      numberOrZero(result.liquidityScore) * 0.15 +
      numberOrZero(result.financialSoundnessScore) * 0.1
  );
  const adjustedScore = seriousIssues.length > 0
    ? Math.min(baseScore, 29)
    : concerns.length >= 4
      ? Math.min(baseScore, 49)
      : concerns.length >= 2
        ? Math.min(baseScore, 69)
        : baseScore;
  const score = clampScore(adjustedScore);
  const rating = ratingFromScore(score);

  if (seriousIssues.length > 0) {
    return {
      score,
      rating,
      reason: `${seriousIssues[0]}。財務安全性または返済能力に重大な懸念があるため、総合点は${score}点に抑えています。`
    };
  }
  if (concerns.length >= 4) {
    return {
      score,
      rating,
      reason: `${concerns.slice(0, 2).join("。")}。複数の重要指標に懸念があるため、総合点は${score}点です。`
    };
  }
  if (concerns.length >= 2) {
    return {
      score,
      rating,
      reason: `${positives[0] ?? "利益または返済能力は一定水準にあります"}。一方で、${concerns[0]}。総合点は${score}点です。`
    };
  }
  return {
    score,
    rating,
    reason: `${positives.slice(0, 2).join("。")}。収益力・安全性・返済能力・資金繰り・実質財務は概ね良好で、総合点は${score}点です。`
  };
}

export function calculateDiagnosis(state: DiagnosisState): DiagnosisResult {
  const indicators = calculateIndicators(state.financials, state.realityAdjustments);
  const realityIndicators = calculateRealityIndicators(state.financials, state.realityAdjustments);
  const managementVisibilityScore = scoreSurvey(state);
  const isSurveyComplete = state.surveyAnswers.length === surveyQuestions.length;
  const financialComplete = isFinancialInputComplete(state.financials);
  const industryComparison = compareWithIndustry(state, indicators, financialComplete);
  const isIndustryComparisonAvailable = financialComplete && typeof industryComparison.score === "number";

  let profitabilityScore: number | null = null;
  let safetyScore: number | null = null;
  let repaymentScore: number | null = null;
  let liquidityScore: number | null = null;
  let financialSoundnessScore: number | null = null;
  let stabilityScore: number | null = null;
  let financialScore: number | null = null;

  if (financialComplete) {
    profitabilityScore = clampScore(
      pointsFromThreshold(indicators.ordinaryMarginRatio, [5, 3, 1, 0], 35) +
        pointsFromThreshold(indicators.operatingMarginRatio, [5, 3, 1, 0], 35) +
        pointsFromThreshold(indicators.grossMarginRatio, [50, 35, 20, 10], 30)
    );

    safetyScore = clampScore(
      pointsFromThreshold(indicators.realityEquityRatio, [30, 15, 5, 0], 45) +
        pointsFromThreshold(indicators.equityRatio, [30, 15, 5, 0], 20) +
        (isNumber(indicators.realityNetAssets) && indicators.realityNetAssets >= 0 ? 20 : 5) +
        pointsFromThreshold(indicators.currentRatio, [150, 120, 100, 80], 15)
    );

    const officerAssetRatio = isNumber(state.financials.netAssets) && state.financials.netAssets > 0
      ? (state.realityAdjustments.officerLoanDeduction + state.realityAdjustments.officerAdvanceDeduction) / state.financials.netAssets
      : 1;

    repaymentScore = clampScore(
      inversePoints(indicators.debtRepaymentYears, [5, 10, 15, 25], 45) +
        inversePoints(indicators.debtMonthlySalesRatio, [3, 6, 12, 18], 35) +
        inversePoints(officerAssetRatio, [0.1, 0.25, 0.5, 1], 20)
    );

    liquidityScore = clampScore(pointsFromThreshold(indicators.liquidityRatio, [3, 2, 1, 0.5], 100));
    financialSoundnessScore = clampScore(
      state.realityAdjustments.officerLoanDeduction +
        state.realityAdjustments.officerAdvanceDeduction +
        state.realityAdjustments.relatedCompanyLoanDeduction ===
        0
        ? 100
        : 55
    );
    stabilityScore = 60;
    financialScore = clampScore(
      profitabilityScore * 0.25 +
        safetyScore * 0.25 +
        repaymentScore * 0.25 +
        liquidityScore * 0.15 +
        financialSoundnessScore * 0.1
    );
  }

  const totalScore =
    isSurveyComplete && financialScore !== null
      ? clampScore(((managementVisibilityScore ?? 0) + financialScore) / 2)
      : managementVisibilityScore;

  const overall = buildOverallRating(state, {
    calculatedIndicators: indicators,
    profitabilityScore,
    safetyScore,
    repaymentScore,
    liquidityScore,
    financialSoundnessScore,
    isFinancialScoreAvailable: financialComplete && financialScore !== null
  });

  const resultBase: DiagnosisResult = {
    managementVisibilityScore,
    financialScore,
    industryComparisonScore: isIndustryComparisonAvailable ? industryComparison.score ?? null : null,
    totalScore,
    overallScore: overall.score,
    overallRating: overall.rating,
    overallRatingReason: overall.reason,
    profitabilityScore,
    safetyScore,
    repaymentScore,
    liquidityScore,
    financialSoundnessScore,
    stabilityScore,
    calculatedIndicators: indicators,
    realityIndicators,
    industryComparison,
    comments: [],
    gapComment: "",
    improvementSuggestions: [
      "月次試算表、資金繰り表、借入金返済予定表を毎月同じタイミングで確認できる体制を整える。",
      "役員貸付金、仮払金、関係会社貸付金など資産性を確認されやすい項目の内容と回収方針を整理する。",
      "金融機関向けに、利益改善策、資金繰り見通し、返済原資の説明資料を準備する。"
    ],
    topIssues: [],
    isSurveyComplete,
    isFinancialInputComplete: financialComplete,
    isFinancialScoreAvailable: financialComplete && financialScore !== null,
    isIndustryComparisonAvailable
  };

  const issueCandidates = [
    { label: "実質自己資本比率", score: safetyScore },
    { label: "借入金返済能力", score: repaymentScore },
    { label: "現預金余力", score: liquidityScore },
    { label: "経営数字の見える化", score: managementVisibilityScore },
    { label: "収益性", score: profitabilityScore }
  ].filter((item): item is { label: string; score: number } => item.score !== null);

  const topIssues = issueCandidates
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((item) => item.label);

  const result: DiagnosisResult = {
    ...resultBase,
    topIssues,
    gapComment: buildGapComment(resultBase)
  };
  return { ...result, comments: buildComments(result) };
}
