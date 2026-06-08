import type { SurveyCategory } from "@/types";

export const answerOptions = [
  { label: "すぐ答えられる", score: 5 },
  { label: "だいたい分かる", score: 4 },
  { label: "確認すれば分かる", score: 3 },
  { label: "現時点では分からない", score: 1 }
];

export const surveyCategories: Record<SurveyCategory, string> = {
  salesProfit: "売上・利益",
  grossMargin: "粗利・原価",
  cashFlow: "資金繰り",
  debtRepayment: "借入・返済",
  monthlyManagement: "月次管理"
};

export const surveyQuestions: { id: string; category: SurveyCategory; text: string }[] = [
  { id: "q1", category: "salesProfit", text: "前期の年間売上高はおおよそ把握されていますか。" },
  { id: "q2", category: "salesProfit", text: "前期の経常利益はおおよそ把握されていますか。" },
  { id: "q3", category: "salesProfit", text: "今期の売上が前期より増えているか減っているか把握されていますか。" },
  { id: "q4", category: "grossMargin", text: "自社の粗利率または原価率を把握されていますか。" },
  { id: "q5", category: "grossMargin", text: "どの商品・サービスが利益に貢献しているか把握されていますか。" },
  { id: "q6", category: "grossMargin", text: "毎月の固定費がいくら程度か把握されていますか。" },
  { id: "q7", category: "cashFlow", text: "現在の現預金残高を把握されていますか。" },
  { id: "q8", category: "cashFlow", text: "現預金が月商の何か月分あるか把握されていますか。" },
  { id: "q9", category: "cashFlow", text: "3か月先の資金残高を予測されていますか。" },
  { id: "q10", category: "cashFlow", text: "資金繰り表を作成されていますか。" },
  { id: "q11", category: "debtRepayment", text: "現在の借入残高を把握されていますか。" },
  { id: "q12", category: "debtRepayment", text: "毎月の借入返済額を把握されていますか。" },
  { id: "q13", category: "debtRepayment", text: "現在の利益水準で借入を何年程度で返せるか把握されていますか。" },
  { id: "q14", category: "monthlyManagement", text: "月次試算表は翌月何日頃に確認できますか。" },
  { id: "q15", category: "monthlyManagement", text: "試算表を見て経営判断に活用されていますか。" }
];
