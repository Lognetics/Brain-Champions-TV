import { SVGProps } from "react";

type IconName =
  | "home" | "play" | "school" | "trophy" | "vote" | "brain" | "users"
  | "medal" | "spark" | "star" | "arrow" | "arrowRight" | "menu" | "close"
  | "youtube" | "instagram" | "facebook" | "x" | "tiktok" | "phone" | "mail"
  | "pin" | "check" | "chevron" | "search" | "bell" | "calendar" | "mentor"
  | "user" | "hands" | "handshake" | "press" | "quote" | "clock" | "globe"
  | "bolt" | "shield" | "heart" | "book" | "live";

const paths: Record<IconName, JSX.Element> = {
  home: <path d="M3 10.5 12 3l9 7.5M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />,
  play: <path d="M6 4.5v15l13-7.5L6 4.5Z" />,
  school: <path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Zm3 2.2V16c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.3M20 10v5" />,
  trophy: <path d="M7 4h10v3a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3m10-4h3v1a3 3 0 0 1-3 3M9 16h6m-4 0v3m2-3v3M8 21h8" />,
  vote: <path d="m9 12 2 2 4-4M5 21h14a2 2 0 0 0 2-2V8l-4-4H7L3 8v11a2 2 0 0 0 2 2Z" />,
  brain: <path d="M9.5 4.5A2.5 2.5 0 0 0 7 7a2.5 2.5 0 0 0-1 4.8M9.5 4.5A2.5 2.5 0 0 1 12 7v11M9.5 4.5C11 4.5 12 5.5 12 7M14.5 4.5A2.5 2.5 0 0 1 17 7a2.5 2.5 0 0 1 1 4.8M12 18a2.5 2.5 0 0 0 4 .5M8 18a2.5 2.5 0 0 0 4 0" />,
  users: <path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm13 8v-1a4 4 0 0 0-3-3.8M16 4.2a3.5 3.5 0 0 1 0 6.6" />,
  medal: <path d="M8 3h8l-2.5 6h-3L8 3Zm4 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 4 1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 15.3l2-.3 1-2Z" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
  star: <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.2l1-5.9L3.5 9.2l5.9-.8L12 3Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  youtube: <path d="M22 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.5A2.5 2.5 0 0 0 2.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.5a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12ZM10 9.5l5 2.5-5 2.5v-5Z" />,
  instagram: <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5-1.5h.01" />,
  facebook: <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V3h-2.5A4 4 0 0 0 10.5 7v1.5H8V11h2.5v10H14V11h2.2l.3-2.5H14Z" />,
  x: <path d="M4 4l16 16M20 4 4 20" />,
  tiktok: <path d="M16 4c.4 2.3 1.8 3.7 4 4v3c-1.6 0-3-.5-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V4h3Z" />,
  phone: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L17 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 1-2Z" />,
  mail: <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1.5 8 5.5 8-5.5" />,
  pin: <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  check: <path d="M5 12.5 10 17l9-10" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  search: <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm6-2 4 4" />,
  bell: <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Zm4 9a2 2 0 0 0 4 0" />,
  calendar: <path d="M4 6h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3-3v4m10-4v4M3 10h18" />,
  mentor: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0M19 8l2 2 3-3" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  hands: <path d="M7 11V6a1.5 1.5 0 0 1 3 0v4m0-1V4.5a1.5 1.5 0 0 1 3 0V10m0-.5V6a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7 6 6 0 0 1-5-2.5L3 14a1.6 1.6 0 0 1 2.4-2L7 13.5" />,
  handshake: <path d="m11 17 2 2a1.5 1.5 0 0 0 2-2l1 1a1.5 1.5 0 0 0 2-2l-4-4-3 1-3-1-4 4M3 8l4-2 4 2M21 8l-4-2-4 2m-1 8-1-1" />,
  press: <path d="M4 5h13a1 1 0 0 1 1 1v12a2 2 0 0 0 2-2V8M4 5a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2h13M7 9h7M7 12h7M7 15h4" />,
  quote: <path d="M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2m14-11h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2" />,
  globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2 4-5.5 4-9s-1.5-7-4-9c-2.5 2-4 5.5-4 9s1.5 7 4 9ZM3.5 9h17M3.5 15h17" />,
  bolt: <path d="M13 3 4 14h6l-1 7 9-11h-6l1-7Z" />,
  shield: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-1 9 1.5 1.5L15 10" />,
  heart: <path d="M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c-2 4.5-9 9-9 9Z" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2V5Zm16 0a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2V5Z" />,
  live: <path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm-3.5 3.5a5 5 0 0 1 0-7m7 0a5 5 0 0 1 0 7M6 19a9 9 0 0 1 0-13m12 0a9 9 0 0 1 0 13" />,
};

export default function Icon({
  name,
  size = 24,
  ...props
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
