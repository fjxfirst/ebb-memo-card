import type { MetadataRoute } from "next";

/**
 * 应用清单（与语言无关的根级资源）
 * 站点本身会根据浏览器语言自动选择中/英文界面，因此名称与描述采用双语表述
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EBB Memo - 艾宾浩斯记忆卡片 / Ebbinghaus Memory Cards",
    short_name: "EBB Memo",
    description:
      "基于艾宾浩斯遗忘曲线的免费智能记忆卡片工具 / A free memory card tool based on the Ebbinghaus forgetting curve.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fafb",
    theme_color: "#4f46e5",
    orientation: "portrait-primary",
    categories: ["education", "productivity"],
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
