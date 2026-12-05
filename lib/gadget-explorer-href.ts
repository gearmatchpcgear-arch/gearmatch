import type { CategoryId } from "@/lib/gadgets"
import { GADGET_DETAIL_QUERY_PARAM } from "@/lib/gadget-detail-url"

const GADGET_EXPLORER_CATEGORY_IDS = [
  "mouse",
  "keyboard",
  "mic",
  "monitor",
  "gaming-chair",
  "audio-interface",
  "camera",
  "monitor-arm",
] as const satisfies readonly CategoryId[]

/** トップ一覧のスペック絞り込みアコーディオンを初期展開するクエリ */
export const GADGET_EXPLORER_OPEN_FILTER_PARAM = "openFilter"

type BuildGadgetExplorerCategoryHrefOptions = {
  /** true のとき `openFilter=<category>` を付与し、該当カテゴリの絞り込みを初期展開する */
  openFilter?: boolean
}

/** トップ一覧でカテゴリ絞り込みを開く内部リンク */
export function buildGadgetExplorerCategoryHref(
  category: CategoryId,
  options?: BuildGadgetExplorerCategoryHrefOptions,
): string {
  const params = new URLSearchParams()
  params.set("category", category)
  if (options?.openFilter) {
    params.set(GADGET_EXPLORER_OPEN_FILTER_PARAM, category)
  }
  return `/?${params.toString()}`
}

/** トップ一覧でカテゴリ＋製品詳細を開く内部リンク（クローラー向け） */
export function buildGadgetExplorerHref(category: CategoryId, gadgetId: string): string {
  const params = new URLSearchParams()
  params.set("category", category)
  params.set(GADGET_DETAIL_QUERY_PARAM, gadgetId)
  return `/?${params.toString()}`
}

export function parseGadgetExplorerCategoryParam(
  raw: string | null | undefined,
): CategoryId | null {
  if (!raw) return null
  return (GADGET_EXPLORER_CATEGORY_IDS as readonly string[]).includes(raw)
    ? (raw as CategoryId)
    : null
}

export function shouldOpenGadgetExplorerSpecFilter(
  params: URLSearchParams,
  category: CategoryId | "all",
): boolean {
  if (category === "all") return false
  const raw = params.get(GADGET_EXPLORER_OPEN_FILTER_PARAM)?.trim()
  if (!raw) return false
  if (raw === "1" || raw === "true") return true
  return raw === category
}

export function isGadgetExplorerGuideCategoryReferrer(
  referrer: string,
  currentOrigin: string,
  category: CategoryId,
): boolean {
  if (!referrer) return false
  try {
    const url = new URL(referrer)
    if (url.origin !== currentOrigin) return false
    const path = `/guide/${category}`
    return url.pathname === path || url.pathname.startsWith(`${path}/`)
  } catch {
    return false
  }
}

export function isGadgetExplorerGuideMouseReferrer(
  referrer: string,
  currentOrigin: string,
): boolean {
  return isGadgetExplorerGuideCategoryReferrer(referrer, currentOrigin, "mouse")
}