import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "暖爪宠物洗护 | 专业宠物洗澡美容单页",
  description: "暖爪宠物洗护提供宠物洗澡、美容造型、皮毛护理和猫咪轻柔洗护服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
