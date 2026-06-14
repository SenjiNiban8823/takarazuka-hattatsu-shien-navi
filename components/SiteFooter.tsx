import Link from "next/link";
import { CITY_HOME, SITE_NAME } from "@/data/site";
import { ExternalIcon } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><p className="footer-title">{SITE_NAME}</p><p>宝塚市で発達支援の情報を探す保護者のための、非公式な情報案内サイトです。</p></div>
        <div><p className="footer-heading">サイト情報</p><ul><li><Link href="/disclaimer/">免責事項</Link></li><li><Link href="/updates/">更新方針・更新履歴</Link></li></ul></div>
        <div><p className="footer-heading">公式情報</p><a className="external-link" href={CITY_HOME} target="_blank" rel="noreferrer">宝塚市公式ホームページ <ExternalIcon /></a></div>
      </div>
      <div className="shell footer-bottom"><p>本サイトは宝塚市および掲載機関とは関係ありません。最終的な確認・判断は必ず公式窓口で行ってください。</p></div>
    </footer>
  );
}
