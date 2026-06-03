import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "MITA Academy | أكاديمية المسار الدولية",
  description: "نظام بيئي تعليمي هجين (Hybrid Learning Ecosystem) لسد الفجوة بين النظرية والتطبيق للأفراد والمؤسسات.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.variable}>
        {children}
      </body>
    </html>
  );
}
