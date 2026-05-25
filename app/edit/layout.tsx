import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "编辑卡片",
  description: "编辑记忆卡片的正面问题和背面答案内容。",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/edit",
  },
};

export default function EditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

