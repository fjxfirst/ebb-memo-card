import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "学习卡片",
  description:
    "使用艾宾浩斯遗忘曲线进行智能复习，通过四档评级（忘记、困难、良好、轻松）自动调整复习间隔，高效巩固记忆。",
  openGraph: {
    title: "学习卡片 | EBB Memo",
    description:
      "使用艾宾浩斯遗忘曲线进行智能复习，四档评级自动调整复习间隔，高效巩固记忆。",
  },
  twitter: {
    card: "summary",
    title: "学习卡片 | EBB Memo",
    description:
      "使用艾宾浩斯遗忘曲线进行智能复习，四档评级自动调整复习间隔，高效巩固记忆。",
  },
  alternates: {
    canonical: "/study",
  },
};

export default function StudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
