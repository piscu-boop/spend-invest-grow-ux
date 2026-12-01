import type { ReactNode } from "react";

type Tone = "teal" | "gold" | "muted";

const TONE: Record<Tone, string> = {
  teal: "text-ic-teal",
  gold: "text-ic-gold",
  muted: "text-ic-muted",
};

export function Eyebrow({ children, tone = "teal", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={`text-[13px] font-semibold uppercase tracking-[0.24em] ${TONE[tone]} ${className}`}>{children}</p>
  );
}

export function SectionTitle({ children, className = "", as: Tag = "h2" }: { children: ReactNode; className?: string; as?: "h1" | "h2" }) {
  return (
    <Tag
      className={`text-balance font-display font-medium leading-[1.15] tracking-[-0.01em] text-white text-[clamp(30px,4vw,52px)] ${className}`}
    >
      {children}
    </Tag>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-ic-teal px-7 py-4 text-base font-semibold text-ic-ink transition hover:bg-ic-teal-hover";

export const btnGhost =
  "inline-flex items-center justify-center rounded-full border border-ic-edge px-7 py-4 text-base font-medium text-white transition hover:border-ic-teal hover:text-ic-teal";
