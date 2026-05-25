import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EBB Memo - 艾宾浩斯记忆卡片",
    short_name: "EBB Memo",
    description:
      "基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具，科学安排复习计划，让记忆更高效。",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fafb",
    theme_color: "#4f46e5",
    orientation: "portrait-primary",
    categories: ["education", "productivity"],
    lang: "zh-CN",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

