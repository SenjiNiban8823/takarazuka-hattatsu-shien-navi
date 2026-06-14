import Link from "next/link";
import { ArrowRightIcon, BookIcon, ChatIcon, HeartIcon } from "@/components/Icons";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { OfficialLinkCard } from "@/components/OfficialLinkCard";
import { officialLinks } from "@/data/official-links";

export default function Home() {
  return <>
    <section className="home-hero"><div className="shell hero-grid"><div><p className="eyebrow">宝塚市で発達支援の情報を探している方へ</p><h1>「どこに聞けばいい？」を、<br /><em>ひとつずつ整理する。</em></h1><p className="hero-lead">子どもの発達が気になったとき、相談先や制度の情報へ迷わず進むための非公式ガイドです。</p><div className="hero-actions"><Link className="button button-primary" href="/first-guide/">はじめてナビを使う <ArrowRightIcon /></Link><Link className="text-link" href="/official-links/">相談先を一覧から探す <ArrowRightIcon /></Link></div></div><div className="hero-visual" aria-hidden="true"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-card card-a"><ChatIcon /><span>まず相談</span></div><div className="visual-card card-b"><BookIcon /><span>ことばを知る</span></div><div className="visual-center"><HeartIcon /><strong>ひとりで<br />抱えこまない</strong></div></div></div></section>
    <div className="shell overlap"><DisclaimerBox compact /></div>
    <section className="section"><div className="shell"><div className="section-heading"><div><p className="eyebrow">START HERE</p><h2>今の気持ちに近い入口から</h2></div><p>診断の有無にかかわらず、気になる段階から公式窓口へ相談できます。</p></div><div className="choice-grid"><Link className="choice-card choice-coral" href="/first-guide/"><span aria-hidden="true">01</span><ChatIcon /><h3>どこに相談するか迷っている</h3><p>2つの質問から、状況に近い公式窓口への入口を確認します。</p><b>はじめてナビを使う <ArrowRightIcon /></b></Link><Link className="choice-card choice-blue" href="/official-links/#福祉サービス"><span aria-hidden="true">02</span><BookIcon /><h3>制度やサービスを知りたい</h3><p>障害児通所支援の手続きや、市の公式ガイドラインへの入口です。</p><b>公式情報を見る <ArrowRightIcon /></b></Link><Link className="choice-card choice-green" href="/glossary/"><span aria-hidden="true">03</span><BookIcon /><h3>知らないことばがある</h3><p>受給者証、児童発達支援などを、短い説明から確認できます。</p><b>用語集を見る <ArrowRightIcon /></b></Link></div></div></section>
    <section className="section section-tint"><div className="shell"><div className="section-heading"><div><p className="eyebrow">OFFICIAL LINKS</p><h2>よく使う公式ページ</h2></div><Link className="text-link" href="/official-links/">すべての公式リンク <ArrowRightIcon /></Link></div><div className="official-grid">{officialLinks.slice(0, 3).map((item) => <OfficialLinkCard key={item.url} item={item} />)}</div></div></section>
    <section className="section"><div className="shell phase-note"><div><p className="eyebrow">PHASE 2</p><h2>この公開版でできること</h2><p>公式情報への案内、用語集に加え、状況に応じて確認先を整理する「はじめてナビ」を利用できます。回答は保存・送信されません。</p></div><Link className="button button-secondary" href="/updates/">更新方針を見る <ArrowRightIcon /></Link></div></section>
  </>;
}
