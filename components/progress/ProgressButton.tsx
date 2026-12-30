"use client";

import { Bookmark, Check, CheckCircle2, CircleDot, Link2 } from "lucide-react";
import { useState } from "react";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

type ProgressButtonProps = {
  nodeId: string;
  compact?: boolean;
};

export function ProgressButton({ nodeId, compact = false }: ProgressButtonProps) {
  const bookmarked = useProgressStore((state) => state.bookmarkedNodeIds.includes(nodeId));
  const toggleBookmark = useProgressStore((state) => state.toggleNodeBookmark);
  const status = useProgressStore((state) => state.nodeStatus[nodeId] ?? "not-started");
  const setStatus = useProgressStore((state) => state.setNodeStatus);
  const locale = useLocaleStore((state) => state.locale);
  const [copied, setCopied] = useState(false);
  const text = t(locale);

  const nextStatus = status === "not-started" ? "learning" : status === "learning" ? "done" : "not-started";
  const statusLabel = status === "not-started" ? text.todo : status === "learning" ? text.learning : text.done;

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("node", nodeId);
    try {
      await navigator.clipboard?.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <div className={cn("flex shrink-0 flex-wrap items-center gap-1.5", compact && "w-full justify-between border-b border-[var(--line)] px-4 py-2.5")}>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-pressed={bookmarked}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-white/10 bg-white/[0.04] px-2.5 text-xs text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-[var(--text)]",
            bookmarked && "border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)]",
          )}
          onClick={() => toggleBookmark(nodeId)}
        >
          <Bookmark className="h-3.5 w-3.5" />
          {text.save}
        </button>
        <button
          type="button"
          className={cn(
            "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-white/10 bg-white/[0.04] px-2.5 text-xs text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-[var(--text)]",
            status === "done" && "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
            status === "learning" && "border-amber-400/40 bg-amber-400/10 text-amber-200",
          )}
          onClick={() => setStatus(nodeId, nextStatus)}
        >
          {status === "done" ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> : <CircleDot className="h-3.5 w-3.5" />}
          {statusLabel}
        </button>
      </div>
      <button
        type="button"
        aria-label={copied ? text.linkCopied : text.shareLink}
        title={copied ? text.linkCopied : text.shareLink}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[6px] border border-white/10 bg-white/[0.04] px-2.5 text-xs text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-[var(--text)]",
          copied && "border-[var(--accent)]/50 text-[var(--accent)]",
        )}
        onClick={handleCopyLink}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
        {compact && <span>{copied ? text.linkCopied : text.shareLink}</span>}
      </button>
    </div>
  );
}
