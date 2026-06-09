import type { DiagnosisResult } from "@/types";

function scoreLevel(score: number): "高い" | "標準" | "低い" {
  if (score >= 65) return "高い";
  if (score >= 45) return "標準";
  return "低い";
}

export function buildGapComment(result: Pick<
  DiagnosisResult,
  "managementVisibilityScore" | "financialScore" | "isSurveyComplete" | "isFinancialScoreAvailable"
>): string {
  if (!result.isSurveyComplete && !result.isFinancialScoreAvailable) {
    return "決算書情報およびアンケート回答が未入力のため、現時点では診断を実施できません。顧客情報、社長アンケート、決算書主要項目を入力後に診断結果を表示します。";
  }
  if (result.isSurveyComplete && !result.isFinancialScoreAvailable) {
    return "経営数字の見える化診断は完了しています。決算書情報を入力すると、銀行目線の財務スコア、実態財務チェック、業界平均比較を表示できます。";
  }
  if (!result.isSurveyComplete && result.isFinancialScoreAvailable) {
    return "決算書に基づく財務診断は完了しています。社長アンケートを入力すると、経営数字の把握状況とのギャップ診断を表示できます。";
  }

  const management = scoreLevel(result.managementVisibilityScore ?? 0);
  const finance = scoreLevel(result.financialScore ?? 0);

  if (management === "低い" && finance === "低い") {
    return "決算書上の財務状態に加え、経営判断に必要な数字の把握体制にも改善余地があります。月次管理、資金繰り、借入返済見通しを早期に見える化することが重要です。";
  }
  if (management === "高い" && finance === "低い") {
    return "主要な経営数字は把握されていますが、借入返済負担や実質純資産の弱さに課題があります。把握できている数字を利益改善計画と金融機関への説明資料に落とし込む段階です。";
  }
  if (management === "低い" && finance === "高い") {
    return "決算書上の財務状態は大きく悪くありませんが、数字の把握や月次管理には改善余地があります。業績悪化や資金需要が発生した時の初動を早める体制づくりが有効です。";
  }
  return "財務内容、経営管理体制ともに比較的安定しています。今後は資金調達力を活かした投資判断、利益計画、金融機関との条件交渉に取り組みやすい状態です。";
}

export function buildComments(result: DiagnosisResult): string[] {
  const comments: string[] = [];
  if (!result.isSurveyComplete && !result.isFinancialScoreAvailable) {
    return [
      "決算書情報およびアンケート回答が未入力のため、現時点では診断を実施できません。顧客情報、社長アンケート、決算書主要項目を入力後に診断結果を表示します。"
    ];
  }
  if (result.isSurveyComplete && !result.isFinancialScoreAvailable) {
    return [
      "経営数字の見える化診断は完了しています。決算書情報を入力すると、銀行目線の財務スコア、実態財務チェック、業界平均比較を表示できます。"
    ];
  }
  if (!result.isSurveyComplete && result.isFinancialScoreAvailable) {
    return [
      "決算書に基づく財務診断は完了しています。社長アンケートを入力すると、経営数字の把握状況とのギャップ診断を表示できます。"
    ];
  }

  if ((result.calculatedIndicators.debtRepaymentYears ?? 0) > 10) {
    comments.push("現在の利益水準に対して借入返済負担が重い状態です。利益改善計画と返済条件の整理が重要になります。");
  }
  if ((result.calculatedIndicators.liquidityRatio ?? 0) < 1) {
    comments.push("現預金残高が月商1か月分を下回っています。短期的な資金繰り変動への備えを確認してください。");
  }
  if ((result.calculatedIndicators.realityEquityRatio ?? 0) < 5) {
    comments.push("実質自己資本比率が低く、資産性の低い項目を除いた財務体質には改善余地があります。");
  }
  if ((result.managementVisibilityScore ?? 0) < 50) {
    comments.push("社長アンケートでは、月次数字や資金繰りの見える化に改善余地があります。");
  }
  if (result.industryComparison.rows.length > 0) {
    comments.push(result.industryComparison.comment);
  }
  if (comments.length === 0) {
    comments.push("現時点で大きな警戒項目は限定的です。数字の定期確認と金融機関向け説明資料の整備を継続してください。");
  }
  return comments;
}
