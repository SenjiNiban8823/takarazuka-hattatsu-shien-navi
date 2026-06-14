import type { OfficialLink } from "@/data/official-links";
import { ExternalIcon } from "./Icons";
import { LastChecked } from "./LastChecked";

export function OfficialLinkCard({ item }: { item: OfficialLink }) {
  return <article className="official-card"><div><span className="pill">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><dl><div><dt>このページの対象</dt><dd>{item.audience}</dd></div><div><dt>運営</dt><dd>{item.organization}</dd></div></dl></div><div className="card-footer"><LastChecked date={item.checked} /><a className="button button-secondary" href={item.url} target="_blank" rel="noreferrer">公式ページを開く <ExternalIcon /></a></div></article>;
}
