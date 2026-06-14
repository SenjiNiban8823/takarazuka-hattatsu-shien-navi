export type OfficialLink = {
  title: string;
  description: string;
  url: string;
  audience: string;
  organization: string;
  category: "最初の相談" | "未就学" | "就園・就学" | "福祉サービス" | "手帳・制度" | "事業所探し";
  checked: string;
};

export const officialLinks: OfficialLink[] = [
  {
    title: "子ども発達総合相談",
    description: "子どもの発達について相談したいときの窓口です。開催日時、場所、申込先を確認できます。",
    url: "https://www.city.takarazuka.hyogo.jp/1060678/1059162/1059789.html",
    audience: "子どもの発達が気になる保護者",
    organization: "宝塚市 子ども発達支援センター",
    category: "最初の相談",
    checked: "2026年6月14日",
  },
  {
    title: "教育相談",
    description: "家庭や学校での困りごと、ことば、学習、就学、落ち着きなどについて相談できる窓口です。",
    url: "https://www.city.takarazuka.hyogo.jp/1060680/1060699/kyoikuiinkai/1044140/index.html",
    audience: "宝塚市在住の3歳から18歳以下の人と保護者",
    organization: "宝塚市 教育支援課",
    category: "最初の相談",
    checked: "2026年6月14日",
  },
  {
    title: "乳幼児のための教室・相談事業",
    description: "乳幼児の発育・発達、育児、栄養などについて、保健師や栄養士へ相談できる事業の案内です。",
    url: "https://www.city.takarazuka.hyogo.jp/1060680/1060698/1061552/1061556/1000532.html",
    audience: "乳幼児の保護者",
    organization: "宝塚市 健康推進課",
    category: "未就学",
    checked: "2026年6月14日",
  },
  {
    title: "特別支援教育の推進（就学前から就学に向けて）",
    description: "就園・就学相談や特別支援教育、就学説明会の案内と連絡先を確認できます。",
    url: "https://www.city.takarazuka.hyogo.jp/1060680/1060698/1061552/1061561/1043701/index.html",
    audience: "就園・就学について相談したい保護者",
    organization: "宝塚市 幼児教育センター・学校教育課",
    category: "就園・就学",
    checked: "2026年6月14日",
  },
  {
    title: "障害福祉サービス等の利用について",
    description: "障害福祉サービス等の申請、利用者負担額の軽減、転入・転出時の手続きへの入口です。",
    url: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1062125/index.html",
    audience: "サービスの利用手続きを調べたい人",
    organization: "宝塚市 障碍福祉課",
    category: "福祉サービス",
    checked: "2026年6月14日",
  },
  {
    title: "障害福祉サービス等ガイドライン",
    description: "障害児通所支援を含むサービスの対象者、標準支給量、運用上の留意事項をまとめた市の資料です。",
    url: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1050614.html",
    audience: "制度の詳しい基準を公式資料で確認したい人",
    organization: "宝塚市 障碍福祉課",
    category: "福祉サービス",
    checked: "2026年6月14日",
  },
  {
    title: "障碍者相談支援",
    description: "地域の委託相談支援事業所と、相談できる日時を確認できます。",
    url: "https://www.city.takarazuka.hyogo.jp/1060678/1059162/1060747.html",
    audience: "地域の相談支援窓口を探している人",
    organization: "宝塚市 障碍福祉課",
    category: "最初の相談",
    checked: "2026年6月14日",
  },
  {
    title: "療育手帳について",
    description: "療育手帳の対象、申請・更新・再交付に必要な書類を確認できます。",
    url: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1045553/1045567.html",
    audience: "療育手帳について調べたい人",
    organization: "宝塚市 障碍福祉課",
    category: "手帳・制度",
    checked: "2026年6月14日",
  },
  {
    title: "障害福祉サービス等事業所一覧",
    description: "宝塚市が指定する障害児通所支援、相談支援などの事業所一覧を確認できます。ランキングではありません。",
    url: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1000616.html",
    audience: "市内の指定事業所を公式一覧から探したい人",
    organization: "宝塚市 障碍福祉課",
    category: "事業所探し",
    checked: "2026年6月14日",
  },
];

export const officialLinkCategories = [
  "最初の相談",
  "未就学",
  "就園・就学",
  "福祉サービス",
  "手帳・制度",
  "事業所探し",
] as const;
