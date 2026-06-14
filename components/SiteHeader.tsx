import Link from "next/link";
import { primaryNav, SITE_NAME } from "@/data/site";

export function SiteHeader() {
  return (
    <>
      <div className="unofficial-bar">宝塚市の公式サイトではありません</div>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">た</span>
            <span><b>{SITE_NAME}</b><small>非公式ガイド</small></span>
          </Link>
          <nav aria-label="メインメニュー">
            <ul className="nav-list">
              {primaryNav.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
