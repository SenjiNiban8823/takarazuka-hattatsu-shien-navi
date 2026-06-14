import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function ArrowRightIcon(props: IconProps) { return <svg {...base} {...props}><path d="M5 12h14M14 7l5 5-5 5" /></svg>; }
export function ExternalIcon(props: IconProps) { return <svg {...base} {...props}><path d="M14 5h5v5M19 5l-9 9" /><path d="M12 7H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-6" /></svg>; }
export function SearchIcon(props: IconProps) { return <svg {...base} {...props}><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></svg>; }
export function ChatIcon(props: IconProps) { return <svg {...base} {...props}><path d="M5 18.5 3.5 21l.5-4A8 8 0 1 1 7 19" /><path d="M8 10h8M8 14h5" /></svg>; }
export function BookIcon(props: IconProps) { return <svg {...base} {...props}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5zM20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z" /></svg>; }
export function ShieldIcon(props: IconProps) { return <svg {...base} {...props}><path d="M12 3 5 6v5c0 4.6 2.8 8.1 7 10 4.2-1.9 7-5.4 7-10V6z" /><path d="m9 12 2 2 4-5" /></svg>; }
export function CalendarIcon(props: IconProps) { return <svg {...base} {...props}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>; }
export function HeartIcon(props: IconProps) { return <svg {...base} {...props}><path d="M20.8 8.5c0 5-8.8 10.2-8.8 10.2S3.2 13.5 3.2 8.5A4.4 4.4 0 0 1 12 8a4.4 4.4 0 0 1 8.8.5Z" /></svg>; }
