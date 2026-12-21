import type { Metadata } from "next";
import { Andika, Baloo_2, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  variable: "--font-baloo",
});
// Phông chữ tập viết cho phiếu luyện viết (chữ a, g một tầng như vở học sinh)
const andika = Andika({
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  variable: "--font-andika",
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
    <html lang="vi" className={`${baloo.variable} ${vietnam.variable} ${andika.variable}`}>
      <body className="antialiased selection:bg-sun selection:text-ink">
        {children}
      </body>
    </html>
  );
}
