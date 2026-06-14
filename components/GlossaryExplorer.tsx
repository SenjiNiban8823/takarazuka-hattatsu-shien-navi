"use client";

import { useMemo, useState } from "react";
import type { GlossaryTerm } from "@/data/glossary";
import { ExternalIcon, SearchIcon } from "./Icons";

export function GlossaryExplorer({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return terms;
    return terms.filter((item) => [item.term, item.reading, item.summary, ...item.related].filter(Boolean).join(" ").toLowerCase().includes(normalized));
  }, [query, terms]);

  return <><div className="search-box"><SearchIcon /><label className="sr-only" htmlFor="glossary-search">用語を検索</label><input id="glossary-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例：受給者証、放課後等デイサービス" /><span aria-live="polite">{filtered.length}件</span></div><div className="glossary-list">{filtered.map((item) => <article className="term-card" key={item.term}><div className="term-heading"><h2>{item.term}</h2>{item.reading && <span>{item.reading}</span>}</div><p>{item.summary}</p>{item.note && <p className="term-note">注意：{item.note}</p>}<div className="related"><span>関連することば</span>{item.related.map((term) => <button key={term} type="button" onClick={() => setQuery(term)}>{term}</button>)}</div><a className="source-link" href={item.sourceUrl} target="_blank" rel="noreferrer">出典：{item.sourceLabel} <ExternalIcon /></a></article>)}</div>{filtered.length === 0 && <div className="empty-state"><p>一致する用語がありません。</p><button type="button" onClick={() => setQuery("")}>すべての用語を表示</button></div>}</>;
}
