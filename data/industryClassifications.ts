import type { IndustryClassification } from "@/types";

export const industryClassifications: IndustryClassification[] = [
  {
    largeCode: "D",
    largeName: "建設業",
    middleCode: "D06",
    middleName: "総合工事業",
    smallCode: "D06-01-001",
    smallName: "一般土木建築工事業"
  },
  {
    largeCode: "D",
    largeName: "建設業",
    middleCode: "D00",
    middleName: "建設業",
    smallCode: "D00-AVG-001",
    smallName: "建設業"
  },
  {
    largeCode: "E",
    largeName: "製造業",
    middleCode: "E09",
    middleName: "食料品製造業",
    smallCode: "E09-01-001",
    smallName: "パン・菓子製造業"
  },
  {
    largeCode: "E",
    largeName: "製造業",
    middleCode: "E00",
    middleName: "製造業",
    smallCode: "E00-AVG-001",
    smallName: "製造業"
  },
  {
    largeCode: "G",
    largeName: "情報通信業",
    middleCode: "G39",
    middleName: "情報サービス業",
    smallCode: "G39-01-001",
    smallName: "受託開発ソフトウェア業"
  },
  {
    largeCode: "I",
    largeName: "卸売業，小売業",
    middleCode: "I58",
    middleName: "飲食料品小売業",
    smallCode: "I58-01-001",
    smallName: "食料品スーパー"
  },
  {
    largeCode: "I",
    largeName: "卸売業，小売業",
    middleCode: "I50",
    middleName: "卸売業",
    smallCode: "I50-AVG-001",
    smallName: "卸売業"
  },
  {
    largeCode: "I",
    largeName: "卸売業，小売業",
    middleCode: "I56",
    middleName: "小売業",
    smallCode: "I56-AVG-001",
    smallName: "小売業"
  },
  {
    largeCode: "K",
    largeName: "不動産業，物品賃貸業",
    middleCode: "K68",
    middleName: "不動産取引業",
    smallCode: "K68-01-001",
    smallName: "不動産代理・仲介業"
  },
  {
    largeCode: "K",
    largeName: "不動産業，物品賃貸業",
    middleCode: "K00",
    middleName: "不動産業",
    smallCode: "K00-AVG-001",
    smallName: "不動産業"
  },
  {
    largeCode: "L",
    largeName: "学術研究，専門・技術サービス業",
    middleCode: "L72",
    middleName: "専門サービス業",
    smallCode: "L72-01-001",
    smallName: "税理士事務所"
  },
  {
    largeCode: "M",
    largeName: "宿泊業，飲食サービス業",
    middleCode: "M76",
    middleName: "飲食店",
    smallCode: "M76-01-001",
    smallName: "食堂，レストラン"
  },
  {
    largeCode: "M",
    largeName: "宿泊業，飲食サービス業",
    middleCode: "M75",
    middleName: "宿泊業",
    smallCode: "M75-AVG-001",
    smallName: "宿泊業"
  },
  {
    largeCode: "M",
    largeName: "宿泊業，飲食サービス業",
    middleCode: "M76",
    middleName: "飲食店",
    smallCode: "M76-AVG-001",
    smallName: "飲食業"
  },
  {
    largeCode: "M",
    largeName: "宿泊業，飲食サービス業",
    middleCode: "M76",
    middleName: "飲食店",
    smallCode: "M76-02-001",
    smallName: "酒場，ビヤホール"
  },
  {
    largeCode: "N",
    largeName: "生活関連サービス業，娯楽業",
    middleCode: "N80",
    middleName: "娯楽業",
    smallCode: "N80-01-001",
    smallName: "フィットネスクラブ"
  },
  {
    largeCode: "N",
    largeName: "生活関連サービス業，娯楽業",
    middleCode: "N78",
    middleName: "洗濯・理容・美容・浴場業",
    smallCode: "N78-AVG-001",
    smallName: "美容業"
  },
  {
    largeCode: "O",
    largeName: "教育，学習支援業",
    middleCode: "O82",
    middleName: "その他の教育，学習支援業",
    smallCode: "O82-01-001",
    smallName: "学習塾"
  },
  {
    largeCode: "P",
    largeName: "医療，福祉",
    middleCode: "P83",
    middleName: "医療業",
    smallCode: "P83-01-001",
    smallName: "一般診療所"
  },
  {
    largeCode: "P",
    largeName: "医療，福祉",
    middleCode: "P00",
    middleName: "医療・福祉",
    smallCode: "P00-AVG-001",
    smallName: "医療・福祉"
  },
  {
    largeCode: "H",
    largeName: "運輸業，郵便業",
    middleCode: "H44",
    middleName: "道路貨物運送業",
    smallCode: "H44-AVG-001",
    smallName: "運送業"
  },
  {
    largeCode: "R",
    largeName: "サービス業（他に分類されないもの）",
    middleCode: "R91",
    middleName: "その他の事業サービス業",
    smallCode: "R91-01-001",
    smallName: "ビルメンテナンス業"
  }
];

export function resolveIndustryClassifications(custom: IndustryClassification[] = []) {
  const merged = new Map<string, IndustryClassification>();
  for (const item of industryClassifications) merged.set(item.smallCode, item);
  for (const item of custom) merged.set(item.smallCode, item);
  return Array.from(merged.values());
}

export function findIndustryBySelection(selection: {
  largeCode: string;
  middleCode: string;
  smallCode: string;
}, custom: IndustryClassification[] = []) {
  const items = resolveIndustryClassifications(custom);
  return (
    items.find((item) => item.smallCode === selection.smallCode) ??
    items.find((item) => item.middleCode === selection.middleCode) ??
    items.find((item) => item.largeCode === selection.largeCode)
  );
}

export function uniqueLargeClassifications(custom: IndustryClassification[] = []) {
  const items = resolveIndustryClassifications(custom);
  return Array.from(
    new Map(items.map((item) => [item.largeCode, item.largeName])).entries()
  ).map(([code, name]) => ({ code, name }));
}

export function middleClassificationsForLarge(largeCode: string, custom: IndustryClassification[] = []) {
  const items = resolveIndustryClassifications(custom);
  return Array.from(
    new Map(
      items
        .filter((item) => item.largeCode === largeCode)
        .map((item) => [item.middleCode, item.middleName])
    ).entries()
  ).map(([code, name]) => ({ code, name }));
}

export function smallClassificationsForMiddle(middleCode: string, custom: IndustryClassification[] = []) {
  return resolveIndustryClassifications(custom)
    .filter((item) => item.middleCode === middleCode)
    .map((item) => ({ code: item.smallCode, name: item.smallName }));
}
