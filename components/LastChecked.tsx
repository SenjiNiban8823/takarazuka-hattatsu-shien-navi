import { CalendarIcon } from "./Icons";

export function LastChecked({ date }: { date: string }) { return <span className="last-checked"><CalendarIcon />最終確認：{date}</span>; }
