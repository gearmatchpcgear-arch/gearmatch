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

/** 一覧の UI 状態クエリ（canonical 対象外。クロール抑制用 rel） */
export const GADGET_EXPLORER_QUERY_LINK_REL = "nofollow"

const GADGET_EXPLORER_UI_QUERY_KEYS = [
  "category",
  GADGET_DETAIL_QUERY_PARAM,
  GADGET_EXPLORER_OPEN_FILTER_PARAM,
] as const

function pathnameIsHome(pathname: string | null | undefined): boolean {
  const path = (pathname ?? "/").split("?")[0].split("#")[0] || "/"
  return path === "/" || path === ""
}

function searchHasExplorerUiQuery(search: string): boolean {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  return GADGET_EXPLORER_UI_QUERY_KEYS.some((key) => params.has(key))
}

function queryRecordHasExplorerUiKey(query: Record<string, unknown>): boolean {
  return GADGET_EXPLORER_UI_QUERY_KEYS.some((key) => {
    const value = query[key]
    return value != null && value !== ""
  })
}

/** トップ一覧の UI 状態（category / product / openFilter）を含む href か */
export function isGadgetExplorerUiHref(href: unknown): boolean {
  if (typeof href === "string") {
    const hashIndex = href.indexOf("#")
    const withoutHash = hashIndex === -1 ? href : href.slice(0, hashIndex)
    const qIndex = withoutHash.indexOf("?")
    if (qIndex === -1) return false
    if (!pathnameIsHome(withoutHash.slice(0, qIndex))) return false
    return searchHasExplorerUiQuery(withoutHash.slice(qIndex + 1))
  }

  if (!href || typeof href !== "object") return false
  const obj = href as {
    pathname?: string | null
    query?: unknown
    search?: string | null
  }
  if (!pathnameIsHome(obj.pathname)) return false
  if (obj.search && searchHasExplorerUiQuery(obj.search)) return true
  const query = obj.query
  if (!query) return false
  if (typeof query === "string") return searchHasExplorerUiQuery(query)
  if (typeof query === "object" && !Array.isArray(query)) {
    return queryRecordHasExplorerUiKey(query as Record<string, unknown>)
  }
  return false
}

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

/** トップ一覧でカテゴリ＋製品詳細を開くユーザー向けリンク（nofollow で出力する） */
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

/** ガイドCTAなど、クエリURLを使わずトップ一覧の初期状態を渡す */
const GADGET_EXPLORER_LANDING_INTENT_KEY = "pcgearmatch:gadget-explorer-landing"

export type GadgetExplorerLandingIntent = {
  category: CategoryId
  openFilter: boolean
}

export function setGadgetExplorerLandingIntent(intent: GadgetExplorerLandingIntent): void {
  if (typeof window === "undefined") return
  try {
    window.sessionStorage.setItem(
      GADGET_EXPLORER_LANDING_INTENT_KEY,
      JSON.stringify({
        category: intent.category,
        openFilter: Boolean(intent.openFilter),
      }),
    )
  } catch {
    // private mode / storage blocked
  }
}

export function consumeGadgetExplorerLandingIntent(): GadgetExplorerLandingIntent | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.sessionStorage.getItem(GADGET_EXPLORER_LANDING_INTENT_KEY)
    if (!raw) return null
    window.sessionStorage.removeItem(GADGET_EXPLORER_LANDING_INTENT_KEY)
    const parsed = JSON.parse(raw) as { category?: unknown; openFilter?: unknown }
    const category = parseGadgetExplorerCategoryParam(
      typeof parsed?.category === "string" ? parsed.category : null,
    )
    if (!category) return null
    return { category, openFilter: Boolean(parsed?.openFilter) }
  } catch {
    return null
  }
}
