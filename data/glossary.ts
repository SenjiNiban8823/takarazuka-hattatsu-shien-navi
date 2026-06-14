export type GlossaryTerm = {
  term: string;
  reading?: string;
  summary: string;
  note?: string;
  related: string[];
  sourceUrl: string;
  sourceLabel: string;
};

const serviceSource = "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1050614.html";
const consultationSource = "https://www.city.takarazuka.hyogo.jp/1060678/1059162/1059789.html";
const educationSource = "https://www.city.takarazuka.hyogo.jp/1060680/1060698/1061552/1061561/1043701/index.html";

export const glossary: GlossaryTerm[] = [
  { term: "子ども発達支援センター", summary: "子どもの発達に関する相談や支援を行う宝塚市の機関です。相談内容に応じて、まず連絡先や受付方法を公式ページで確認します。", related: ["発達相談", "障害児相談支援"], sourceUrl: consultationSource, sourceLabel: "宝塚市「子ども発達総合相談」" },
  { term: "発達相談", summary: "ことば、行動、生活、学習など、子どもの発達について気になることを相談することです。診断がなくても相談できる窓口があります。", related: ["子ども発達支援センター", "教育相談"], sourceUrl: consultationSource, sourceLabel: "宝塚市「子ども発達総合相談」" },
  { term: "教育相談", summary: "家庭や学校での困りごと、ことば、学習、就学などを相談する窓口です。宝塚市では来所相談と電話相談が案内されています。", related: ["就学相談", "特別支援教育"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060680/1060699/kyoikuiinkai/1044140/index.html", sourceLabel: "宝塚市「教育相談」" },
  { term: "就学相談", summary: "入学先や学びの場、学校生活で必要な支援について、就学前から教育委員会などへ相談することです。", related: ["特別支援教育", "合理的配慮"], sourceUrl: educationSource, sourceLabel: "宝塚市「特別支援教育の推進」" },
  { term: "障害児通所支援", reading: "しょうがいじつうしょしえん", summary: "子どもが自宅から施設などへ通って受ける支援の総称です。児童発達支援や放課後等デイサービスなどがあります。", note: "利用できるかどうかや支給量は、市の確認・決定が必要です。", related: ["児童発達支援", "放課後等デイサービス", "受給者証"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "児童発達支援", summary: "主に未就学の子どもが通い、日常生活の基本的な動作や集団生活への適応などに関する支援を受けるサービスです。", related: ["障害児通所支援", "個別支援計画"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "放課後等デイサービス", summary: "主に就学している子どもが、放課後や学校休業日に通って支援を受けるサービスです。", related: ["障害児通所支援", "個別支援計画"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "保育所等訪問支援", summary: "支援員が保育所、幼稚園、学校などを訪問し、子どもの集団生活への適応を支えるサービスです。", related: ["障害児通所支援", "合理的配慮"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "居宅訪問型児童発達支援", summary: "外出が難しい状態にある子どもの自宅を訪問して、発達を支えるための支援を行うサービスです。", related: ["障害児通所支援", "児童発達支援"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "障害児相談支援", summary: "障害児通所支援の利用に関する計画づくりや、利用後の状況確認などを行う相談支援です。", related: ["障害児支援利用計画", "相談支援専門員", "モニタリング"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060678/1059162/1060747.html", sourceLabel: "宝塚市「障碍者相談支援」" },
  { term: "受給者証", reading: "じゅきゅうしゃしょう", summary: "障害児通所支援などについて、市が決定したサービスの種類や支給量、利用者負担などが記載される証書です。", note: "療育手帳とは別のものです。", related: ["支給決定", "療育手帳", "契約支給量"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1062125/index.html", sourceLabel: "宝塚市「障害福祉サービス等の利用について」" },
  { term: "支給決定", summary: "申請内容や子どもの状況などを市が確認し、利用できるサービスの種類や量などを決めることです。", related: ["受給者証", "支給量"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "支給量", summary: "市が支給決定した、サービスを利用できる日数や時間などの上限です。実際の利用日は事業所との調整も必要です。", related: ["支給決定", "契約支給量"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "利用者負担", summary: "サービス利用時に利用者が負担する費用です。所得区分などにより月額上限が設けられる場合があります。最新条件は市へ確認します。", related: ["世帯所得", "受給者証"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1062125/index.html", sourceLabel: "宝塚市「障害福祉サービス等の利用について」" },
  { term: "世帯所得", summary: "利用者負担の上限などを確認するときに参照される世帯の所得です。制度ごとに範囲や判定方法があるため、市へ確認します。", related: ["利用者負担"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1062125/index.html", sourceLabel: "宝塚市「障害福祉サービス等の利用について」" },
  { term: "障害児支援利用計画", summary: "子どもや家族の希望、生活上の課題、利用する支援などを整理した計画です。支給決定の手続きで提出を求められることがあります。", related: ["障害児相談支援", "セルフプラン"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "セルフプラン", summary: "相談支援事業所へ計画作成を依頼せず、本人や家族が作成する利用計画の呼び方です。提出方法は市へ確認します。", related: ["障害児支援利用計画", "障害児相談支援"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "相談支援専門員", summary: "本人や家族の相談を受け、サービス利用計画の作成や関係機関との調整などを担う専門職です。", related: ["障害児相談支援", "モニタリング"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1062121/1000616.html", sourceLabel: "宝塚市「障害福祉サービス等事業所一覧」" },
  { term: "個別支援計画", summary: "事業所が、子どもと家族の希望や状況を踏まえて、支援の目標や内容を具体的にまとめる計画です。", related: ["児童発達支援", "放課後等デイサービス"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "モニタリング", summary: "計画どおりに支援が進んでいるか、生活や希望に変化がないかを定期的に確認し、必要に応じて計画を見直すことです。", related: ["障害児相談支援", "障害児支援利用計画"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "契約支給量", summary: "受給者証の支給量の範囲内で、利用者と事業所が契約した利用量です。複数事業所を利用する場合も合計が上限を超えないよう確認します。", related: ["受給者証", "支給量"], sourceUrl: serviceSource, sourceLabel: "宝塚市「障害福祉サービス等ガイドライン」" },
  { term: "療育手帳", summary: "知的障害のある人などを対象として都道府県等が交付する手帳です。宝塚市の公式ページで対象や申請書類を確認できます。", note: "障害児通所支援の受給者証とは別のものです。", related: ["受給者証", "発達検査"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1045553/1045567.html", sourceLabel: "宝塚市「療育手帳について」" },
  { term: "発達検査", summary: "子どもの発達の状態や得意・苦手の傾向を把握するために行われる検査です。結果だけで診断や支援方法が自動的に決まるものではありません。", related: ["発達相談", "療育手帳"], sourceUrl: "https://www.city.takarazuka.hyogo.jp/1060682/1060705/1045553/1045567.html", sourceLabel: "宝塚市「療育手帳について」" },
  { term: "合理的配慮", summary: "障害のある人から困りごとや希望が伝えられたとき、負担が重すぎない範囲で、学びや生活への参加を妨げる障壁を取り除くために行う調整です。", related: ["特別支援教育", "保育所等訪問支援"], sourceUrl: educationSource, sourceLabel: "宝塚市「特別支援教育の推進」" },
  { term: "特別支援教育", summary: "障害のある子ども一人ひとりの教育的ニーズを把握し、生活や学習上の困難を改善・克服するために必要な支援を行う教育です。", related: ["就学相談", "合理的配慮"], sourceUrl: educationSource, sourceLabel: "宝塚市「特別支援教育の推進」" },
];
