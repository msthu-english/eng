import type { Metadata } from "next";
import { Baloo_2, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  variable: "--font-baloo",
});
const vietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-vietnam",
});

export const metadata: Metadata = {
  title: "Ms Thư - English | Hệ thống Tạo Đề Thi Tiếng Anh Tiểu Học (Lớp 1–5)",
  description:
    "Web SaaS tạo đề thi & phiếu bài tập Tiếng Anh Tiểu học Lớp 1–5 chuẩn Bộ GD&ĐT (Global Success, i-Learn Smart Start, Family and Friends) kèm Tranh minh họa, Audio Listening, PDF màu A4 & Word (.docx).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${baloo.variable} ${vietnam.variable}`}>
      <body className="antialiased selection:bg-sun selection:text-ink">
        {children}
      </body>
    </html>
  );
}
