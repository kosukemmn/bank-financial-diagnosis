export type IndustryType = string;

export type StepId =
  | "top"
  | "masters"
  | "customer"
  | "industry"
  | "survey"
  | "financials"
  | "reality"
  | "result"
  | "report";

export type IndustrySelection = {
  largeCode: string;
  middleCode: string;
  smallCode: string;
};

export type IndustryClassification = {
  largeCode: string;
  largeName: string;
  middleCode: string;
  middleName: string;
  smallCode: string;
  smallName: string;
};

export type CustomerInfo = {
  companyName: string;
  representativeName: string;
  meetingDate: string;
  fiscalYear: string;
  memo: string;
};

export type SurveyCategory =
  | "salesProfit"
  | "grossMargin"
  | "cashFlow"
  | "debtRepayment"
  | "monthlyManagement";

export type SurveyAnswer = {
  questionId: string;
  category: SurveyCategory;
  answerLabel: string;
  score: number;
};

export type FinancialStatements = {
  sales: number | null;
  costOfSales: number | null;
  grossProfit: number | null;
  sga: number | null;
  operatingProfit: number | null;
  ordinaryProfit: number | null;
  netProfit: number | null;
  depreciation: number | null;
  cash: number | null;
  accountsReceivable: number | null;
  inventory: number | null;
  currentAssets: number | null;
  fixedAssets: number | null;
  totalAssets: number | null;
  shortTermDebt: number | null;
  currentPortionLongTermDebt: number | null;
  longTermDebt: number | null;
  accountsPayable: number | null;
  currentLiabilities: number | null;
  fixedLiabilities: number | null;
  netAssets: number | null;
};

export type RealityAdjustments = {
  officerLoanDeduction: number;
  officerAdvanceDeduction: number;
  relatedCompanyLoanDeduction: number;
  longTermLoanDeduction: number;
  intangibleAssetDeduction: number;
  deferredAssetDeduction: number;
  otherAssetDeduction: number;
  quasiCapitalRepresentativeLoan: number;
};

export type CalculatedIndicators = {
  grossMarginRatio: number | null;
  operatingMarginRatio: number | null;
  ordinaryMarginRatio: number | null;
  debtMonthlySalesRatio: number | null;
  debtRepaymentYears: number | null;
  receivableCollectionMonths: number | null;
  inventoryTurnoverMonths: number | null;
  payablePaymentMonths: number | null;
  liquidityRatio: number | null;
  currentRatio: number | null;
  fixedLongTermFitRatio: number | null;
  equityRatio: number | null;
  realityEquityRatio: number | null;
  realityNetAssets: number | null;
  realityTotalAssets: number | null;
};

export type IndustryBenchmark = {
  level: "small" | "middle" | "large";
  code: string;
  sourceName: string;
  fiscalYear: string;
  grossProfitMargin?: number;
  operatingProfitMargin?: number;
  ordinaryProfitMargin?: number;
  equityRatio?: number;
  currentRatio?: number;
  cashToMonthlySales?: number;
  debtToMonthlySales?: number;
  debtRepaymentYears?: number;
  receivableCollectionMonths?: number;
  inventoryTurnoverMonths?: number;
  payablePaymentMonths?: number;
};

export type IndustryComparisonRow = {
  key: Exclude<keyof IndustryBenchmark, "level" | "code" | "sourceName" | "fiscalYear">;
  label: string;
  ownValue: number;
  benchmarkValue?: number;
  difference?: number;
  evaluation: "業界平均より良好" | "業界平均並み" | "業界平均より劣後";
  comment: string;
  valueType: "percent" | "number";
};

export type IndustryComparison = {
  score?: number;
  sourceName?: string;
  fiscalYear?: string;
  classificationLevel: "small" | "middle" | "large" | "unregistered";
  selectedIndustryLabel: string;
  rows: IndustryComparisonRow[];
  strengths: string[];
  weaknesses: string[];
  comment: string;
};

export type OverallRating = "S" | "A" | "AB" | "B" | "BC" | "C" | "CD" | "D";

export type DiagnosisResult = {
  managementVisibilityScore: number | null;
  financialScore: number | null;
  industryComparisonScore?: number | null;
  totalScore: number | null;
  overallScore: number | null;
  overallRating: OverallRating | null;
  overallRatingReason: string;
  profitabilityScore: number | null;
  safetyScore: number | null;
  repaymentScore: number | null;
  liquidityScore: number | null;
  financialSoundnessScore: number | null;
  stabilityScore: number | null;
  calculatedIndicators: CalculatedIndicators;
  realityIndicators: CalculatedIndicators;
  industryComparison: IndustryComparison;
  comments: string[];
  gapComment: string;
  improvementSuggestions: string[];
  topIssues: string[];
  isSurveyComplete: boolean;
  isFinancialInputComplete: boolean;
  isFinancialScoreAvailable: boolean;
  isIndustryComparisonAvailable: boolean;
};

export type DiagnosisState = {
  customer: CustomerInfo;
  industry: IndustryType | "";
  industrySelection: IndustrySelection;
  customIndustryClassifications: IndustryClassification[];
  customIndustryBenchmarks: IndustryBenchmark[];
  surveyAnswers: SurveyAnswer[];
  financials: FinancialStatements;
  realityAdjustments: RealityAdjustments;
};
