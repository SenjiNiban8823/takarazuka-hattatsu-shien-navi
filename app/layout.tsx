import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}｜非公式ガイド`, template: `%s｜${SITE_NAME}` },
  description: "宝塚市で子どもの発達支援に関する相談先、制度用語、公式情報を探すための非公式ガイドです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body><a className="skip-link" href="#main">本文へ移動</a><SiteHeader /><main id="main">{children}</main><SiteFooter /></body></html>;
}
