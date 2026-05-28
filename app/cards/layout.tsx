import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "卡片管理",
  description:
    "管理您的所有记忆卡片，支持编辑、删除和练习操作。",
  openGraph: {
    title: "卡片管理 | EBB Memo",
    description:
      "管理您的所有记忆卡片，支持编辑、删除和练习操作。",
  },
  twitter: {
    card: "summary",
    title: "卡片管理 | EBB Memo",
    description: "管理您的所有记忆卡片，支持编辑、删除和练习操作。",
  },
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/cards",
  },
};

export default function CardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

