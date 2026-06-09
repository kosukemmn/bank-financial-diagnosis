import type { CalculatedIndicators, FinancialStatements, RealityAdjustments } from "@/types";

export function n(value: number | null | undefined): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function hasValue(value: number | null | undefined): boolean {
  return typeof value === "number" && Number.isFinite(value);
}

function safeRatio(numerator: number | null | undefined, denominator: number | null | undefined): number | null {
  if (!hasValue(numerator) || !hasValue(denominator)) return null;
  if (denominator === 0) return null;
  return (n(numerator) / n(denominator)) * 100;
}

export function calculateIndicators(
  financials: FinancialStatements,
  adjustments: RealityAdjustments
): CalculatedIndicators {
  const totalDebt =
    n(financials.shortTermDebt) +
    n(financials.currentPortionLongTermDebt) +
    n(financials.longTermDebt);
  const repaySource = n(financials.ordinaryProfit) + n(financials.depreciation);
  const deductions =
    adjustments.officerLoanDeduction +
    adjustments.officerAdvanceDeduction +
    adjustments.relatedCompanyLoanDeduction +
    adjustments.longTermLoanDeduction +
    adjustments.intangibleAssetDeduction +
    adjustments.deferredAssetDeduction +
    adjustments.otherAssetDeduction;
  const realityNetAssets = hasValue(financials.netAssets)
    ? n(financials.netAssets) - deductions + adjustments.quasiCapitalRepresentativeLoan
    : null;
  const realityTotalAssets = hasValue(financials.totalAssets)
    ? n(financials.totalAssets) - deductions
    : null;
  const debtRepaymentYears =
    hasValue(financials.ordinaryProfit) && hasValue(financials.depreciation) && repaySource > 0
      ? totalDebt / repaySource
      : null;
  const receivableCollectionMonths =
    hasValue(financials.accountsReceivable) && hasValue(financials.sales) && n(financials.sales) > 0
      ? n(financials.accountsReceivable) / (n(financials.sales) / 12)
      : null;
  const inventoryTurnoverMonths =
    hasValue(financials.inventory) && hasValue(financials.costOfSales) && n(financials.costOfSales) > 0
      ? n(financials.inventory) / (n(financials.costOfSales) / 12)
      : null;
  const payablePaymentMonths =
    hasValue(financials.accountsPayable) && hasValue(financials.costOfSales) && n(financials.costOfSales) > 0
      ? n(financials.accountsPayable) / (n(financials.costOfSales) / 12)
      : null;

  return {
    grossMarginRatio: safeRatio(financials.grossProfit, financials.sales),
    operatingMarginRatio: safeRatio(financials.operatingProfit, financials.sales),
    ordinaryMarginRatio: safeRatio(financials.ordinaryProfit, financials.sales),
    debtMonthlySalesRatio: hasValue(financials.sales) && n(financials.sales) > 0 ? totalDebt / (n(financials.sales) / 12) : null,
    debtRepaymentYears,
    receivableCollectionMonths,
    inventoryTurnoverMonths,
    payablePaymentMonths,
    liquidityRatio: hasValue(financials.cash) && hasValue(financials.sales) && n(financials.sales) > 0
      ? n(financials.cash) / (n(financials.sales) / 12)
      : null,
    currentRatio: safeRatio(financials.currentAssets, financials.currentLiabilities),
    fixedLongTermFitRatio:
      hasValue(financials.fixedAssets) && hasValue(financials.fixedLiabilities) && hasValue(financials.netAssets)
        ? safeRatio(financials.fixedAssets, n(financials.fixedLiabilities) + n(financials.netAssets))
        : null,
    equityRatio: safeRatio(financials.netAssets, financials.totalAssets),
    realityEquityRatio:
      realityNetAssets !== null && realityTotalAssets !== null ? safeRatio(realityNetAssets, realityTotalAssets) : null,
    realityNetAssets,
    realityTotalAssets
  };
}

export function calculateRealityIndicators(
  financials: FinancialStatements,
  adjustments: RealityAdjustments
): CalculatedIndicators {
  return calculateIndicators(financials, adjustments);
}
