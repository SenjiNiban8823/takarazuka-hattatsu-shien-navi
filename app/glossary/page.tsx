import type { Metadata } from "next";
import { DisclaimerBox } from "@/components/DisclaimerBox";
import { GlossaryExplorer } from "@/components/GlossaryExplorer";
import { PageHero } from "@/components/PageHero";
import { glossary } from "@/data/glossary";
import { LAST_CHECKED } from "@/data/site";

export const metadata: Metadata = { title: "発達支援の用語集", description: "受給者証、児童発達支援、放課後等デイサービスなどの用語を保護者向けに短く説明します。" };

export default function GlossaryPage() { return <><PageHero eyebrow="GLOSSARY" title="発達支援のことばを調べる"><p>制度や相談で出てくることばを、最初に意味をつかむための短い説明にしました。</p><p className="checked-line">掲載内容の最終確認：{LAST_CHECKED}</p></PageHero><div className="shell narrow content-stack"><DisclaimerBox /><GlossaryExplorer terms={glossary} /></div></>; }
