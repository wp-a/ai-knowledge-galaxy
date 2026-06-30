"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: ReactNode;
  pressed?: boolean;
};

export function IconButton({ label, icon, pressed, className, ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={cn(
        "grid h-11 w-11 place-items-center rounded-[8px] border border-[var(--line)] bg-white/[0.02] text-[var(--muted)] shadow-[0_0_20px_rgba(113,200,255,0.05)] outline-none backdrop-blur-xl transition duration-200 sm:h-9 sm:w-9",
        "hover:border-[var(--line-strong)] hover:bg-white/[0.055] hover:text-[var(--text)] hover:shadow-[0_0_28px_rgba(113,200,255,0.12)] active:scale-[0.97]",
        "focus-visible:ring-2 focus-visible:ring-[var(--accent)]/70",
        pressed && "border-[var(--accent)]/45 bg-[var(--accent)]/10 text-[var(--text)]",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
