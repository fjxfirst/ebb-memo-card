import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "创建记忆卡片",
  description:
    "创建艾宾浩斯记忆卡片，正面写下问题或提示词，背面写下答案或详解，开始你的科学记忆之旅。",
  openGraph: {
    title: "创建记忆卡片 | EBB Memo",
    description:
      "创建艾宾浩斯记忆卡片，正面写下问题或提示词，背面写下答案或详解，开始你的科学记忆之旅。",
  },
  twitter: {
    card: "summary",
    title: "创建记忆卡片 | EBB Memo",
    description:
      "创建艾宾浩斯记忆卡片，正面写下问题或提示词，背面写下答案或详解，开始你的科学记忆之旅。",
  },
  alternates: {
    canonical: "/create",
  },
};

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
