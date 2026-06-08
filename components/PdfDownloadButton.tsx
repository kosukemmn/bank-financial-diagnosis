"use client";

import { useState } from "react";
import { downloadReportPdf } from "@/lib/pdf";
import type { CustomerInfo } from "@/types";

export function PdfDownloadButton({ customer }: { customer: CustomerInfo }) {
  const [status, setStatus] = useState<"idle" | "running" | "error">("idle");

  async function handleClick() {
    setStatus("running");
    try {
      await downloadReportPdf("report-pdf-root", customer);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={status === "running"}
        className="rounded-md bg-bank px-6 py-4 text-lg font-bold text-white shadow-soft disabled:opacity-60"
      >
        {status === "running" ? "PDF作成中..." : "PDFレポートをダウンロード"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-700">
          PDF出力に失敗しました。画面を再読み込みしてから、もう一度お試しください。
        </p>
      )}
    </div>
  );
}
