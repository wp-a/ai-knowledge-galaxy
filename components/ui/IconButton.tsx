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
        "grid h-11 w-11 place-items-center rounded-[8px] border border-[var(--line)] bg-white/[0.025] text-[var(--muted)] outline-none backdrop-blur-xl transition duration-200 sm:h-9 sm:w-9",
        "hover:border-[var(--line-strong)] hover:bg-white/[0.05] hover:text-[var(--text)] active:scale-[0.97]",
        "focus-visible:ring-2 focus-visible:ring-[var(--accent)]/65",
        pressed && "border-[var(--accent)]/38 bg-[var(--accent)]/9 text-[var(--text)]",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
