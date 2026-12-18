import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="vi">
      <body className="antialiased selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
