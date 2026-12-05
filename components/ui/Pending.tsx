import { isPending, type Maybe } from "@/content/pending";
import { SHOW_PENDING } from "@/lib/links";

/** Visible marker for missing content (dev/preview only). Live builds render nothing. */
export function PendingChip({ k, className = "" }: { k: string; className?: string }) {
  if (!SHOW_PENDING) return null;
  return (
    <span
      className={`t-data inline-block max-w-full break-all rounded-md border border-dashed border-gold/70 px-2 py-1 text-[11px] text-gold ${className}`}
      title="Content pending: see docs/content-gaps.md"
    >
      {`{{${k}}}`}
    </span>
  );
}

/** Renders `children(value)` when the value is real, a pending chip otherwise. */
export function Known<T>({ value, children, chipClassName }: { value: Maybe<T>; children: (v: T) => React.ReactNode; chipClassName?: string }) {
  if (isPending(value)) return <PendingChip k={value.pending} className={chipClassName} />;
  return <>{children(value)}</>;
}
