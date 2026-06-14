import type { Metadata } from "next";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { OfficialLinkCard } from "@/components/OfficialLinkCard";
import { PageHero } from "@/components/PageHero";
import { officialLinkCategories, officialLinks } from "@/data/official-links";
import { LAST_CHECKED } from "@/data/site";

export const metadata: Metadata = { title: "公式リンク集", description: "宝塚市の発達支援・障害児通所支援に関する公式ページを目的別に整理しています。" };

export default function OfficialLinksPage() {
  return <><PageHero eyebrow="OFFICIAL LINKS" title="目的から公式情報を探す"><p>宝塚市などが公開しているページを、相談したいことや調べたい内容ごとに整理しました。</p><p className="checked-line">掲載内容の最終確認：{LAST_CHECKED}</p></PageHero><div className="shell narrow content-stack"><DisclaimerBox />{officialLinkCategories.map((category) => { const items = officialLinks.filter((item) => item.category === category); if (!items.length) return null; return <section key={category} id={category} className="link-section"><h2>{category}</h2><div className="official-grid">{items.map((item) => <OfficialLinkCard item={item} key={item.url} />)}</div></section>; })}</div></>;
}
