import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

export const runtime = "edge";

export const alt = "EBB Memo - Ebbinghaus memory cards";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({
    locale: (routing.locales as readonly string[]).includes(locale)
      ? locale
      : routing.defaultLocale,
    namespace: "og",
  });

  const tags = [t("tag1"), t("tag2"), t("tag3"), t("tag4")];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* ???? */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.95)",
            borderRadius: "32px",
            padding: "60px 80px",
            boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
          }}
        >
          {/* ?? */}
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              color: "#4f46e5",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            ?? EBB Memo
          </div>
          {/* ??? */}
          <div
            style={{
              fontSize: "32px",
              color: "#374151",
              marginBottom: "32px",
              fontWeight: 500,
            }}
          >
            {t("subtitle")}
          </div>
          {/* ?? */}
          <div
            style={{
              fontSize: "22px",
              color: "#6b7280",
              textAlign: "center",
              maxWidth: "700px",
              lineHeight: 1.6,
            }}
          >
            {t("description")}
          </div>
          {/* ???? */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "36px",
            }}
          >
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  background: "#eef2ff",
                  color: "#4f46e5",
                  padding: "8px 20px",
                  borderRadius: "20px",
                  fontSize: "18px",
                  fontWeight: 500,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
