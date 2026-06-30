"use client";

import { Bookmark, CheckCircle2, CircleDot } from "lucide-react";
import { useProgressStore } from "@/stores/progressStore";
import { cn } from "@/lib/utils/cn";
import { t } from "@/lib/i18n/dictionary";
import { useLocaleStore } from "@/stores/localeStore";

type ProgressButtonProps = {
  nodeId: string;
};

export function ProgressButton({ nodeId }: ProgressButtonProps) {
  const bookmarked = useProgressStore((state) => state.bookmarkedNodeIds.includes(nodeId));
  const toggleBookmark = useProgressStore((state) => state.toggleNodeBookmark);
  const status = useProgressStore((state) => state.nodeStatus[nodeId] ?? "not-started");
  const setStatus = useProgressStore((state) => state.setNodeStatus);
  const locale = useLocaleStore((state) => state.locale);
  const text = t(locale);

  const nextStatus = status === "not-started" ? "learning" : status === "learning" ? "done" : "not-started";
  const statusLabel = status === "not-started" ? text.todo : status === "learning" ? text.learning : text.done;

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        aria-pressed={bookmarked}
        className={cn(
          "inline-flex h-8 items-center gap-2 whitespace-nowrap border border-white/10 bg-white/[0.04] px-3 text-xs text-[var(--muted)]",
          bookmarked && "border-[var(--accent)]/50 text-[var(--accent)]",
        )}
        onClick={() => toggleBookmark(nodeId)}
      >
        <Bookmark className="h-3.5 w-3.5" />
        {text.save}
      </button>
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 whitespace-nowrap border border-white/10 bg-white/[0.04] px-3 text-xs text-[var(--muted)] hover:text-[var(--text)]"
        onClick={() => setStatus(nodeId, nextStatus)}
      >
        {status === "done" ? <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" /> : <CircleDot className="h-3.5 w-3.5" />}
        {statusLabel}
      </button>
    </div>
  );
}
