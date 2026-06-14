import Link from "next/link";

export default function NotFound() { return <div className="shell not-found"><p className="eyebrow">404</p><h1>ページが見つかりません</h1><p>URLが変わったか、ページがまだ公開されていない可能性があります。</p><Link className="button button-primary" href="/">トップページへ戻る</Link></div>; }
