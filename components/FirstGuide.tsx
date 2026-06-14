"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, ExternalIcon } from "./Icons";
import type { OfficialLink } from "@/data/official-links";

type Age = "preschool" | "school" | "unsure";
type Purpose = "talk" | "education" | "service" | "provider";

const ageOptions: { value: Age; label: string; note: string }[] = [
  { value: "preschool", label: "未就学", note: "乳幼児、保育所・幼稚園に通っている" },
  { value: "school", label: "就学中", note: "小学生から18歳以下" },
  { value: "unsure", label: "年齢で決めにくい", note: "まず相談内容から探したい" },
];

const purposeOptions: { value: Purpose; label: string; note: string }[] = [
  { value: "talk", label: "まず相談したい", note: "発達や生活上の困りごとを話したい" },
  { value: "education", label: "園・学校のこと", note: "就園、就学、学習や学校生活を相談したい" },
  { value: "service", label: "制度・手続きを知りたい", note: "障害児通所支援や受給者証などを調べたい" },
  { value: "provider", label: "事業所を探したい", note: "市の公式一覧を確認したい" },
];

function selectLinks(links: OfficialLink[], age: Age, purpose: Purpose) {
  if (purpose === "provider") return links.filter((item) => item.category === "事業所探し");
  if (purpose === "service") return links.filter((item) => item.category === "福祉サービス");
  if (purpose === "education") {
    return age === "preschool"
      ? links.filter((item) => item.category === "未就学" || item.category === "就園・就学")
      : links.filter((item) => item.title === "教育相談" || item.category === "就園・就学");
  }
  if (age === "preschool") {
    return links.filter((item) => item.title === "子ども発達総合相談" || item.category === "未就学");
  }
  if (age === "school") {
    return links.filter((item) => item.title === "子ども発達総合相談" || item.title === "教育相談");
  }
  return links.filter((item) => item.category === "最初の相談").slice(0, 3);
}

export function FirstGuide({ links }: { links: OfficialLink[] }) {
  const [age, setAge] = useState<Age | null>(null);
  const [purpose, setPurpose] = useState<Purpose | null>(null);
  const results = age && purpose ? selectLinks(links, age, purpose) : [];

  function reset() {
    setAge(null);
    setPurpose(null);
  }

  return (
    <div className="guide-panel">
      <div className="guide-privacy"><strong>回答は保存・送信されません</strong><span>この画面の中だけで案内を切り替えます。</span></div>

      <fieldset className="guide-step">
        <legend><span>1</span>お子さんの状況に近いもの</legend>
        <div className="guide-options">
          {ageOptions.map((option) => <button className={age === option.value ? "selected" : ""} type="button" aria-pressed={age === option.value} onClick={() => setAge(option.value)} key={option.value}><strong>{option.label}</strong><small>{option.note}</small></button>)}
        </div>
      </fieldset>

      <fieldset className="guide-step" disabled={!age}>
        <legend><span>2</span>今、確認したいこと</legend>
        <div className="guide-options guide-options-two">
          {purposeOptions.map((option) => <button className={purpose === option.value ? "selected" : ""} type="button" aria-pressed={purpose === option.value} onClick={() => setPurpose(option.value)} key={option.value}><strong>{option.label}</strong><small>{option.note}</small></button>)}
        </div>
      </fieldset>

      {results.length > 0 && <section className="guide-result" aria-live="polite">
        <p className="eyebrow">NEXT STEP</p>
        <h2>まず確認する公式窓口</h2>
        <p>これは診断や利用可否の判定ではありません。迷う場合は、最初の窓口で相談内容を伝えてください。</p>
        <ol className="next-steps"><li>下の公式ページで受付方法と対象を確認する</li><li>相談したいことを短くメモする</li><li>分からない点を窓口へ確認する</li></ol>
        <div className="guide-results">{results.map((item) => <article key={item.url}><span>{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><a className="button button-primary" href={item.url} target="_blank" rel="noreferrer">公式ページを開く <ExternalIcon /></a></article>)}</div>
        <div className="guide-result-actions"><button type="button" onClick={reset}>最初から選び直す</button><Link href="/official-links/">公式リンクをすべて見る <ArrowRightIcon /></Link></div>
      </section>}
    </div>
  );
}
