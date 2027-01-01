"use client";

import { Bookmark, Check, CheckCircle2, Circle, Link2 } from "lucide-react";
import { useState } from "react";
import { t } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils/cn";
import { useLocaleStore } from "@/stores/localeStore";
import { useProgressStore } from "@/stores/progressStore";

type ProgressButtonProps = {
  nodeId: string;
};

export function ProgressButton({ nodeId }: ProgressButtonProps) {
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
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => setStatus(nodeId, nextStatus)}
        className={cn(
          "inline-flex h-7.5 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition active:scale-[0.97]",
          status === "done" && "bg-emerald-600/12 text-emerald-700 dark:bg-emerald-500/16 dark:text-emerald-300",
          status === "learning" && "bg-amber-600/12 text-amber-700 dark:bg-amber-500/16 dark:text-amber-300",
          status === "not-started" && "bg-[var(--bg-subtle)] text-[var(--text)] hover:bg-[var(--bg-muted)]",
        )}
      >
        {status === "done" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3 w-3 opacity-60" />}
        {statusLabel}
      </button>

      <button
        type="button"
        aria-pressed={bookmarked}
        onClick={() => toggleBookmark(nodeId)}
        className={cn(
          "inline-flex h-7.5 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition active:scale-[0.97]",
          bookmarked
            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
            : "text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]",
        )}
      >
        <Bookmark className={cn("h-3.5 w-3.5", bookmarked && "fill-current")} />
        {bookmarked ? text.saved : text.save}
      </button>

      <button
        type="button"
        aria-label={copied ? text.linkCopied : text.shareLink}
        title={copied ? text.linkCopied : text.shareLink}
        onClick={handleCopyLink}
        className={cn(
          "inline-flex h-7.5 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition active:scale-[0.97]",
          copied
            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
            : "text-[var(--muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]",
        )}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
        <span>{copied ? text.linkCopied : text.shareLink}</span>
      </button>
    </div>
  );
}
