/**
 * トップページデータベース向け GA4 カスタムイベント。
 * window.gtag が無い（未ロード・広告ブロッカー）場合も例外を出さない。
 * 検索キーワード原文は送らず、カテゴリ・ID・件数・ドメイン等の安全な値のみ送る。
 */

export const DB_ANALYTICS_EVENTS = {
  search: "db_search",
  categoryChange: "db_category_change",
  filterApply: "db_filter_apply",
  productClick: "db_product_click",
  outboundClick: "db_outbound_click",
} as const

export type DbAnalyticsEventName =
  (typeof DB_ANALYTICS_EVENTS)[keyof typeof DB_ANALYTICS_EVENTS]

type GtagFn = (...args: unknown[]) => void

type DbEventParamValue = string | number | boolean

type DbEventParams = Record<string, DbEventParamValue | undefined>

const MAX_PARAM_STRING_LENGTH = 100

type WindowWithGtag = Window & { gtag?: GtagFn }

function getGtag(): GtagFn | null {
  if (typeof window === "undefined") return null
  const gtag = (window as WindowWithGtag).gtag
  return typeof gtag === "function" ? gtag : null
}

function sanitizeString(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, MAX_PARAM_STRING_LENGTH)
}

function sanitizeParams(params: DbEventParams): Record<string, DbEventParamValue> {
  const out: Record<string, DbEventParamValue> = {}
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue
    if (typeof value === "string") {
      const next = sanitizeString(value)
      if (!next) continue
      out[key] = next
      continue
    }
    if (typeof value === "number") {
      if (!Number.isFinite(value)) continue
      out[key] = value
      continue
    }
    out[key] = value
  }
  return out
}

/** 例外を握りつぶし、UI / 遷移を阻害しない */
export function trackDbEvent(eventName: DbAnalyticsEventName, params: DbEventParams = {}): void {
  try {
    const gtag = getGtag()
    if (!gtag) return
    gtag("event", eventName, sanitizeParams(params))
  } catch {
    // 計測失敗は無視する
  }
}

export function outboundLinkDomain(url: string): string {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return sanitizeString(host.replace(/^www\./, "")) || "unknown"
  } catch {
    return "unknown"
  }
}

export function trackDbSearch(input: {
  category: string
  queryLength: number
}): void {
  const queryLength = Math.max(0, Math.floor(input.queryLength))
  trackDbEvent(DB_ANALYTICS_EVENTS.search, {
    category: input.category,
    has_query: queryLength > 0 ? 1 : 0,
    query_length: queryLength,
  })
}

export function trackDbCategoryChange(category: string): void {
  trackDbEvent(DB_ANALYTICS_EVENTS.categoryChange, { category })
}

export function trackDbFilterApply(input: {
  category: string
  filterGroup: string
  activeFilterCount: number
}): void {
  trackDbEvent(DB_ANALYTICS_EVENTS.filterApply, {
    category: input.category,
    filter_group: input.filterGroup,
    active_filter_count: Math.max(0, Math.floor(input.activeFilterCount)),
  })
}

export function trackDbProductClick(input: {
  category: string
  productId: string
  productName: string
}): void {
  trackDbEvent(DB_ANALYTICS_EVENTS.productClick, {
    category: input.category,
    product_id: input.productId,
    product_name: input.productName,
  })
}

export function trackDbOutboundClick(input: {
  category?: string
  productId?: string
  productName?: string
  url: string
}): void {
  trackDbEvent(DB_ANALYTICS_EVENTS.outboundClick, {
    category: input.category,
    product_id: input.productId,
    product_name: input.productName,
    link_domain: outboundLinkDomain(input.url),
  })
}
