import type { Metadata } from "next";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { FirstGuide } from "@/components/FirstGuide";
import { PageHero } from "@/components/PageHero";
import { officialLinks } from "@/data/official-links";

export const metadata: Metadata = { title: "はじめてナビ" };

export default function FirstGuidePage() {
  return <><PageHero eyebrow="FIRST GUIDE" title="今の状況から、次の確認先を探す"><p>2つの質問から、宝塚市などの公式情報への入口を案内します。</p></PageHero><div className="shell narrow content-stack"><DisclaimerBox /><FirstGuide links={officialLinks} /></div></>;
}
