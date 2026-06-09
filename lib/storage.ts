import type { DiagnosisState, FinancialStatements } from "@/types";

const STORAGE_KEY = "bank-financial-diagnosis-v0";

export const emptyFinancials: FinancialStatements = {
  sales: null,
  costOfSales: null,
  grossProfit: null,
  sga: null,
  operatingProfit: null,
  ordinaryProfit: null,
  netProfit: null,
  depreciation: null,
  cash: null,
  accountsReceivable: null,
  inventory: null,
  currentAssets: null,
  fixedAssets: null,
  totalAssets: null,
  shortTermDebt: null,
  currentPortionLongTermDebt: null,
  longTermDebt: null,
  accountsPayable: null,
  currentLiabilities: null,
  fixedLiabilities: null,
  netAssets: null
};

export const emptyState: DiagnosisState = {
  customer: {
    companyName: "",
    representativeName: "",
    meetingDate: "",
    fiscalYear: "",
    memo: ""
  },
  industry: "",
  industrySelection: {
    largeCode: "",
    middleCode: "",
    smallCode: ""
  },
  customIndustryClassifications: [],
  customIndustryBenchmarks: [],
  surveyAnswers: [],
  financials: emptyFinancials,
  realityAdjustments: {
    officerLoanDeduction: 0,
    officerAdvanceDeduction: 0,
    relatedCompanyLoanDeduction: 0,
    longTermLoanDeduction: 0,
    intangibleAssetDeduction: 0,
    deferredAssetDeduction: 0,
    otherAssetDeduction: 0,
    quasiCapitalRepresentativeLoan: 0
  }
};

function isAllZeroFinancials(financials: Partial<FinancialStatements> | undefined): boolean {
  if (!financials) return true;
  return Object.values(financials).every((value) => value === 0 || value === null || value === undefined);
}

function migrateFinancials(financials: Partial<FinancialStatements> | undefined): FinancialStatements {
  if (isAllZeroFinancials(financials)) return emptyFinancials;
  return { ...emptyFinancials, ...financials };
}

export function loadState(): DiagnosisState {
  if (typeof window === "undefined") return emptyState;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return emptyState;
  try {
    const parsed = JSON.parse(raw) as Partial<DiagnosisState>;
    return {
      ...emptyState,
      ...parsed,
      customer: { ...emptyState.customer, ...parsed.customer },
      industrySelection: { ...emptyState.industrySelection, ...parsed.industrySelection },
      customIndustryClassifications: parsed.customIndustryClassifications ?? [],
      customIndustryBenchmarks: parsed.customIndustryBenchmarks ?? [],
      surveyAnswers: parsed.surveyAnswers ?? [],
      financials: migrateFinancials(parsed.financials),
      realityAdjustments: { ...emptyState.realityAdjustments, ...parsed.realityAdjustments }
    };
  } catch {
    return emptyState;
  }
}

export function saveState(state: DiagnosisState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
