import { site } from "@/config/site";

/** Demo (draft) items ko previewMode off hone par hata deta hai. */
export function visible<T extends { draft?: boolean }>(items: readonly T[]): T[] {
  return items.filter((i) => site.previewMode || !i.draft);
}
