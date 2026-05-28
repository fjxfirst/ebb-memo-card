import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "我的卡片",
  description:
    "管理你的艾宾浩斯记忆卡片，查看学习进度和掌握状态，编辑或删除卡片。",
  openGraph: {
    title: "我的卡片 | EBB Memo",
    description:
      "管理你的艾宾浩斯记忆卡片，查看学习进度和掌握状态，编辑或删除卡片。",
  },
  twitter: {
    card: "summary",
    title: "我的卡片 | EBB Memo",
    description:
      "管理你的艾宾浩斯记忆卡片，查看学习进度和掌握状态，编辑或删除卡片。",
  },
  alternates: {
    canonical: "/profile",
  },
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
