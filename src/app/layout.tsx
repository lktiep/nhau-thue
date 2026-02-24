import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nhậu Thuê - Book Cao Thủ Nhậu Online | #1 Việt Nam",
  description: "Nền tảng đặt người đi nhậu thay đầu tiên tại Việt Nam. Mượn người đô cao, nhậu dùm bạn. Chuyên nghiệp - An toàn - Đẳng cấp.",
  keywords: "nhậu thuê, nhậu dùm, book nhậu, uống rượu thuê, việt nam",
  openGraph: {
    title: "Nhậu Thuê - Book Cao Thủ Nhậu Online",
    description: "Nền tảng đặt người đi nhậu thay đầu tiên tại Việt Nam",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
