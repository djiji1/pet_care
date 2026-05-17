import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "茸茸小屋宠物洗护",
  description:
    "茸茸小屋为猫咪和狗狗提供预约制洗护、造型修剪、皮肤观察与低刺激护理。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
