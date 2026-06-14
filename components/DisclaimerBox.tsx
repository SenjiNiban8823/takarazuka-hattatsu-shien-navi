import Link from "next/link";
import { ShieldIcon } from "./Icons";

export function DisclaimerBox({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`disclaimer-box${compact ? " compact" : ""}`} aria-label="このサイトの位置づけ">
      <ShieldIcon />
      <div><strong>このサイトは非公式の案内サイトです</strong><p>診断や制度利用の可否を判定するものではありません。情報は必ず宝塚市などの公式ページ・窓口でご確認ください。</p>{!compact && <Link href="/disclaimer/">免責事項を読む</Link>}</div>
    </aside>
  );
}
