"use client";

import { useState } from "react";
import {
  benchmarkCsvTemplate,
  classificationCsvTemplate,
  parseIndustryBenchmarks,
  parseIndustryClassifications
} from "@/lib/masterData";
import type { IndustryBenchmark, IndustryClassification } from "@/types";

export function MasterDataManager({
  classifications,
  benchmarks,
  onClassificationsChange,
  onBenchmarksChange
}: {
  classifications: IndustryClassification[];
  benchmarks: IndustryBenchmark[];
  onClassificationsChange: (items: IndustryClassification[]) => void;
  onBenchmarksChange: (items: IndustryBenchmark[]) => void;
}) {
  const [message, setMessage] = useState("");

  async function readFile(file: File, kind: "classifications" | "benchmarks") {
    try {
      const text = await file.text();
      if (kind === "classifications") {
        const items = parseIndustryClassifications(text);
        onClassificationsChange(items);
        setMessage(`業種分類マスタを${items.length}件読み込みました。`);
      } else {
        const items = parseIndustryBenchmarks(text);
        onBenchmarksChange(items);
        setMessage(`業界平均マスタを${items.length}件読み込みました。`);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "マスタの読み込みに失敗しました。");
    }
  }

  return (
    <div className="grid gap-5">
      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
        <h3 className="text-xl font-bold">業種分類マスタ</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          CSVまたはJSONで、largeCode, largeName, middleCode, middleName, smallCode, smallName を指定してください。
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void readFile(file, "classifications");
              event.currentTarget.value = "";
            }}
            className="block rounded-md border border-slate-300 bg-white px-3 py-2"
          />
          <button
            type="button"
            onClick={() => onClassificationsChange([])}
            className="rounded-md bg-slate-100 px-4 py-2 font-semibold text-ink"
          >
            追加分をクリア
          </button>
          <span className="text-sm font-semibold text-muted">追加分 {classifications.length}件</span>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-md bg-slate-50 p-3 text-xs text-slate-700">{classificationCsvTemplate}</pre>
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
        <h3 className="text-xl font-bold">業界平均マスタ</h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          CSVまたはJSONで、level, code, sourceName, fiscalYear と比較指標を指定してください。levelは small, middle, large のいずれかです。
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="file"
            accept=".csv,.json,application/json,text/csv"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void readFile(file, "benchmarks");
              event.currentTarget.value = "";
            }}
            className="block rounded-md border border-slate-300 bg-white px-3 py-2"
          />
          <button
            type="button"
            onClick={() => onBenchmarksChange([])}
            className="rounded-md bg-slate-100 px-4 py-2 font-semibold text-ink"
          >
            追加分をクリア
          </button>
          <span className="text-sm font-semibold text-muted">追加分 {benchmarks.length}件</span>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-md bg-slate-50 p-3 text-xs text-slate-700">{benchmarkCsvTemplate}</pre>
      </section>

      {message && <p className="rounded-md bg-bank/10 px-4 py-3 text-sm font-semibold text-bank">{message}</p>}
    </div>
  );
}
