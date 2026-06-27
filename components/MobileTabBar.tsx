"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileTabs } from "@/lib/site";
import Icon, { IconName } from "./Icon";

export default function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-royal-100 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {mobileTabs.map((tab) => {
          const active = pathname === tab.href;
          const isVote = tab.href === "/vote";
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                  active ? "text-royal-800" : "text-royal-900/50"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                    isVote
                      ? "bg-gold-sheen text-royal-950 shadow-glow"
                      : active
                      ? "bg-royal-50 text-royal-800"
                      : "text-royal-900/60"
                  }`}
                >
                  <Icon name={tab.icon as IconName} size={20} />
                </span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
