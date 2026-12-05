/**
 * A clearly marked placeholder for content we don't have yet (never invented).
 * Every pending key is listed in docs/content-gaps.md.
 * On the live site pending items are hidden; in dev and in preview builds with
 * NEXT_PUBLIC_SHOW_PENDING=1 they show as a dashed chip so nobody forgets them.
 */
export type Pending = { readonly pending: string };
export const pending = (key: string): Pending => ({ pending: key });
export const isPending = (v: unknown): v is Pending =>
  typeof v === "object" && v !== null && "pending" in v;
export type Maybe<T> = T | Pending;
