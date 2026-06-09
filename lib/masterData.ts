import type { IndustryBenchmark, IndustryClassification } from "@/types";

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell.trim());
  return cells;
}

function parseCsv(text: string): Record<string, string>[] {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  });
}

function parseRows(text: string): Record<string, unknown>[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed) as unknown;
    if (Array.isArray(parsed)) return parsed as Record<string, unknown>[];
    if (typeof parsed === "object" && parsed !== null && Array.isArray((parsed as { rows?: unknown }).rows)) {
      return (parsed as { rows: Record<string, unknown>[] }).rows;
    }
    throw new Error("JSONは配列、または { rows: [...] } の形式で指定してください。");
  }
  return parseCsv(trimmed);
}

function textValue(row: Record<string, unknown>, key: string): string {
  const value = row[key];
  return typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
}

function numberValue(row: Record<string, unknown>, key: string): number | undefined {
  const raw = textValue(row, key).replace(/,/g, "");
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function parseIndustryClassifications(text: string): IndustryClassification[] {
  return parseRows(text).map((row) => {
    const item = {
      largeCode: textValue(row, "largeCode"),
      largeName: textValue(row, "largeName"),
      middleCode: textValue(row, "middleCode"),
      middleName: textValue(row, "middleName"),
      smallCode: textValue(row, "smallCode"),
      smallName: textValue(row, "smallName")
    };
    if (!item.largeCode || !item.largeName || !item.middleCode || !item.middleName || !item.smallCode || !item.smallName) {
      throw new Error("業種分類マスタには largeCode, largeName, middleCode, middleName, smallCode, smallName が必要です。");
    }
    return item;
  });
}

export function parseIndustryBenchmarks(text: string): IndustryBenchmark[] {
  return parseRows(text).map((row) => {
    const level = textValue(row, "level") as IndustryBenchmark["level"];
    const item: IndustryBenchmark = {
      level,
      code: textValue(row, "code"),
      sourceName: textValue(row, "sourceName"),
      fiscalYear: textValue(row, "fiscalYear"),
      grossProfitMargin: numberValue(row, "grossProfitMargin"),
      operatingProfitMargin: numberValue(row, "operatingProfitMargin"),
      ordinaryProfitMargin: numberValue(row, "ordinaryProfitMargin"),
      equityRatio: numberValue(row, "equityRatio"),
      currentRatio: numberValue(row, "currentRatio"),
      cashToMonthlySales: numberValue(row, "cashToMonthlySales"),
      debtToMonthlySales: numberValue(row, "debtToMonthlySales"),
      debtRepaymentYears: numberValue(row, "debtRepaymentYears"),
      receivableCollectionMonths: numberValue(row, "receivableCollectionMonths"),
      inventoryTurnoverMonths: numberValue(row, "inventoryTurnoverMonths"),
      payablePaymentMonths: numberValue(row, "payablePaymentMonths")
    };
    if (!["small", "middle", "large"].includes(item.level) || !item.code || !item.sourceName || !item.fiscalYear) {
      throw new Error("業界平均マスタには level, code, sourceName, fiscalYear が必要です。levelは small/middle/large のいずれかです。");
    }
    return item;
  });
}

export const classificationCsvTemplate =
  "largeCode,largeName,middleCode,middleName,smallCode,smallName\nM,宿泊業，飲食サービス業,M76,飲食店,M76-99-001,サンプル飲食店";

export const benchmarkCsvTemplate =
  "level,code,sourceName,fiscalYear,grossProfitMargin,operatingProfitMargin,ordinaryProfitMargin,equityRatio,currentRatio,cashToMonthlySales,debtToMonthlySales,debtRepaymentYears,receivableCollectionMonths,inventoryTurnoverMonths,payablePaymentMonths\nsmall,M76-99-001,自社マスタ,2024年度,70,6,5,20,120,1.2,6,10,1.0,0.5,0.8";
