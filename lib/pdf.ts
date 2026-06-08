import type { CustomerInfo } from "@/types";

function sanitizeFilePart(value: string): string {
  return (value || "未入力")
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "_")
    .slice(0, 60);
}

export function buildPdfFileName(customer: CustomerInfo): string {
  const company = sanitizeFilePart(customer.companyName);
  const date = customer.meetingDate || new Date().toISOString().slice(0, 10);
  return `銀行目線財務診断レポート_${company}_${date}.pdf`;
}

export async function downloadReportPdf(elementId: string, customer: CustomerInfo): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) throw new Error("PDF化するレポート領域が見つかりません。");

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf")
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true
  });
  const imageData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imageWidth = pageWidth;
  const imageHeight = (canvas.height * imageWidth) / canvas.width;
  let heightLeft = imageHeight;
  let position = 0;

  pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imageHeight;
    pdf.addPage();
    pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(buildPdfFileName(customer));
}
