import type { Metadata } from "next"
import type { CategoryId } from "@/lib/gadgets"
import {
  getGuideCategoryTabSeo,
  isGuideTabSeoCategory,
  resolveGuideCategoryActiveTab,
  type GuideTabSeoCategory,
} from "@/lib/guide-tab-seo"
import { getGuideCategoryLabel, guideCategoryPath } from "@/lib/guide-routes"
import { SITE_NAME } from "@/lib/site-config"
import { sitePageMetadata } from "@/lib/site-metadata"
import { GUIDE_RECOMMENDATION_TAB_PARAM } from "@/lib/guide-recommendation-tab-url"
import { isGuideTabbedCategory } from "@/lib/guide-tab-config"

export type GuidePageSearchParams = {
  [key: string]: string | string[] | undefined
}

function readTabParam(searchParams?: GuidePageSearchParams): string | undefined {
  if (!searchParams) return undefined
  const raw = searchParams[GUIDE_RECOMMENDATION_TAB_PARAM]
  if (typeof raw === "string") return raw
  if (Array.isArray(raw)) {
    return raw.find((value) => typeof value === "string" && value.trim())
  }
  return undefined
}

export function buildGuideCategoryPageMetadata(
  category: CategoryId,
  searchParams?: GuidePageSearchParams,
): Metadata {
  const path = guideCategoryPath(category)
  const label = getGuideCategoryLabel(category)

  if (isGuideTabSeoCategory(category)) {
    const rawTab = readTabParam(searchParams)
    const seoCategory = category as GuideTabSeoCategory
    const tabId = resolveGuideCategoryActiveTab(seoCategory, rawTab)
    const tabSeo = getGuideCategoryTabSeo(seoCategory, tabId)
    const canonicalParams = isGuideTabbedCategory(category)
      ? { [GUIDE_RECOMMENDATION_TAB_PARAM]: tabId }
      : undefined
    return sitePageMetadata({
      path,
      title: tabSeo.title,
      description: tabSeo.description,
      searchParams: canonicalParams,
    })
  }

  const title = `${label}おすすめ比較｜選び方とスペック一覧 | ${SITE_NAME}`
  const description = `${label}の失敗しない選び方とおすすめモデルを比較。価格・スペック・レビュー評価を一覧で確認でき、自分に合う1台が見つかります。`
  return sitePageMetadata({ path, title, description })
}
