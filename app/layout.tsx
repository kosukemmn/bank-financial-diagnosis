import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "銀行目線 財務診断システム",
  description: "顧客面談で使う銀行目線の財務診断MVP"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
