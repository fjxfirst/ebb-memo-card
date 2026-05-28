import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "意见反馈",
  description: "提交你的意见和建议，帮助我们改进 EBB Memo。",
  openGraph: {
    title: "意见反馈 | EBB Memo",
    description: "提交你的意见和建议，帮助我们改进 EBB Memo。",
  },
  twitter: {
    card: "summary",
    title: "意见反馈 | EBB Memo",
    description: "提交你的意见和建议，帮助我们改进 EBB Memo。",
  },
  alternates: {
    canonical: "/feedback",
  },
};

export default function FeedbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
