/**
 * A clearly marked placeholder for content we don't have yet (never invented).
 * Every pending key is listed in docs/content-gaps.md.
 * Pending items are hidden (or replaced by neutral fallback copy). Set
 * NEXT_PUBLIC_SHOW_PENDING=1 to show them as dashed {{KEY}} chips for a content review.
 */
export type Pending = { readonly pending: string };
export const pending = (key: string): Pending => ({ pending: key });
export const isPending = (v: unknown): v is Pending =>
  typeof v === "object" && v !== null && "pending" in v;
export type Maybe<T> = T | Pending;
