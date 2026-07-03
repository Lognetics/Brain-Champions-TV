"use client";

import Image from "next/image";
import { ReactNode, useState } from "react";
import Modal from "./Modal";
import Icon from "./Icon";
import { Pill } from "./ui";
import { images } from "@/lib/site";

export type Article = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  img: number;
  body?: string[];
};

export function ArticleContent({ article }: { article: Article }) {
  return (
    <article>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[2rem] sm:aspect-[2/1]">
        <Image
          src={images.liveEvent[article.img]}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-950/60 to-transparent" />
        <span className="absolute left-5 top-5">
          <Pill tone="gold">{article.category}</Pill>
        </span>
      </div>
      <div className="p-7 sm:p-9">
        <div className="flex items-center gap-1.5 text-xs font-medium text-royal-900/50">
          <Icon name="calendar" size={14} />
          <time>{article.date}</time>
        </div>
        <h2 className="h-display mt-3 text-2xl text-royal-950 sm:text-3xl">{article.title}</h2>
        <p className="mt-4 text-base font-medium leading-relaxed text-royal-900/80">
          {article.excerpt}
        </p>
        {article.body?.map((p, i) => (
          <p key={i} className="mt-4 text-[0.95rem] leading-relaxed text-royal-900/65">
            {p}
          </p>
        ))}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-royal-100 pt-6">
          <span className="text-sm font-semibold text-royal-900/60">Share this story:</span>
          <ShareButtons title={article.title} />
        </div>
      </div>
    </article>
  );
}

function ShareButtons({ title }: { title: string }) {
  const share = (network: "x" | "facebook" | "whatsapp") => {
    const url = typeof window !== "undefined" ? window.location.href : "https://brainchampionstv.org";
    const text = encodeURIComponent(title);
    const u = encodeURIComponent(url);
    const links = {
      x: `https://twitter.com/intent/tweet?text=${text}&url=${u}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      whatsapp: `https://wa.me/?text=${text}%20${u}`,
    };
    window.open(links[network], "_blank", "noopener,noreferrer");
  };
  return (
    <div className="flex gap-2">
      {(["x", "facebook", "whatsapp"] as const).map((n) => (
        <button
          key={n}
          onClick={() => share(n)}
          aria-label={`Share on ${n}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-royal-100 text-royal-700 transition hover:border-gold-400 hover:bg-gold-400 hover:text-royal-950"
        >
          <Icon name={n === "whatsapp" ? "tiktok" : n} size={16} />
        </button>
      ))}
    </div>
  );
}

const variants: Record<string, string> = {
  gold: "btn-gold",
  royal: "btn-royal",
  ghost: "btn-ghost",
  outline: "btn-outline",
};

export default function ArticleButton({
  article,
  variant = "royal",
  className = "",
  children,
}: {
  article: Article;
  variant?: "gold" | "royal" | "ghost" | "outline";
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className={`${variants[variant]} ${className}`} onClick={() => setOpen(true)}>
        {children}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label={article.title}>
        <ArticleContent article={article} />
      </Modal>
    </>
  );
}
