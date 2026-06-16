import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetaTest — پلتفرم مدیریت کنکور",
  description: "MetaTest | پلتفرم مدیریت کنکور برای دانش‌آموزان، معلمان و مشاوران",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
