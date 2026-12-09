import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Plain panel with a small header, for visuals inside feature cards. */
export function VisualPanel({
  label,
  action,
  children,
  className,
}: {
  label: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-surface edge-highlight",
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between gap-3 border-b border-line bg-white/[0.02] px-3.5">
        <span className="truncate font-mono text-[11px] text-fg-subtle">{label}</span>
        {action}
      </div>
      {children}
    </div>
  );
}
