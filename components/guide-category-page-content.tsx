"use client"

import Link from "next/link"
import { Suspense, useEffect, useMemo } from "react"
import { GuideNav } from "@/components/guide-nav"
import { GuidePointsSection } from "@/components/guide-points-section"
import { GuideAudioInterfaceRecommendations } from "@/components/guide-audio-interface-recommendations"
import { GuideCameraRecommendations } from "@/components/guide-camera-recommendations"
import { GuideCategoryRecommendations } from "@/components/guide-category-recommendations"
import { GuideCategoryTabSeoArticles } from "@/components/guide-category-tab-seo-articles"
import { GuideKeyboardSection } from "@/components/guide-keyboard-section"
import { GuideMicRecommendations } from "@/components/guide-mic-recommendations"
import { GuideMonitorArmRecommendations } from "@/components/guide-monitor-arm-recommendations"
import { GuideMonitorSection } from "@/components/guide-monitor-section"
import { GuideMouseRecommendations } from "@/components/guide-mouse-recommendations"
import { GUIDE_CONTENTS, getGuideSubtitle } from "@/lib/guide-content"
import {
  getGuideCategoryRecommendationImageUrls,
  preloadGuideProductImages,
} from "@/lib/guide-image-preload"
import { isGuideTabbedCategory } from "@/lib/guide-tab-config"
import { getGuideCategoryLabel, type GuideCategorySlug } from "@/lib/guide-routes"
import { getGuideCategoryDefaultTab, isGuideTabSeoCategory } from "@/lib/guide-tab-seo"
import { gadgets, getListableGadgets, type CategoryId } from "@/lib/gadgets"
import { GADGET_EXPLORER_OPEN_FILTER_PARAM } from "@/lib/gadget-explorer-href"

const GUIDE_COMPARE_LIST_CTA: Partial<
  Record<CategoryId, { before: string; linkLabel: string }>
> = {
  mouse: {
    before: "重量・接続・形状の目安が決まったら、",
    linkLabel: "マウスの一覧",
  },
  keyboard: {
    before: "配列・サイズ・スイッチの目安が決まったら、",
    linkLabel: "キーボードの一覧",
  },
  mic: {
    before: "タイプ・接続・指向性の目安が決まったら、",
    linkLabel: "マイクの一覧",
  },
  monitor: {
    before: "サイズ・Hz・パネルの目安が決まったら、",
    linkLabel: "モニターの一覧",
  },
  "gaming-chair": {
    before: "フィット・リクライニング・素材の目安が決まったら、",
    linkLabel: "ゲーミングチェアの一覧",
  },
  "audio-interface": {
    before: "入力・電源・レートの目安が決まったら、",
    linkLabel: "オーディオインターフェイスの一覧",
  },
  camera: {
    before: "解像度・fps・画角の目安が決まったら、",
    linkLabel: "カメラの一覧",
  },
  "monitor-arm": {
    before: "耐荷重・VESA・取付方式の目安が決まったら、",
    linkLabel: "モニターアームの一覧",
  },
}

type GuideCategoryPageContentProps = {
  category: GuideCategorySlug
  guideActiveTab?: string
}

function guideSeoSlot(category: CategoryId, initialTab?: string) {
  if (!isGuideTabSeoCategory(category)) return null
  const tab = initialTab ?? (isGuideTabbedCategory(category) ? getGuideCategoryDefaultTab(category) : "overview")
  return (
    <Suspense fallback={null}>
      <GuideCategoryTabSeoArticles category={category} initialTab={tab} />
    </Suspense>
  )
}

function GuideCategoryRecommendationsSection({
  category,
  pool,
  guideActiveTab,
}: {
  category: CategoryId
  pool: ReturnType<typeof getListableGadgets>
  guideActiveTab?: string
}) {
  const label = getGuideCategoryLabel(category)
  const seoSlot = guideSeoSlot(category, guideActiveTab)

  switch (category) {
    case "mouse":
      return <GuideMouseRecommendations pool={pool} seoSlot={seoSlot} />
    case "keyboard":
      return <GuideKeyboardSection pool={pool} seoSlot={seoSlot} />
    case "audio-interface":
      return <GuideAudioInterfaceRecommendations pool={pool} seoSlot={seoSlot} />
    case "mic":
      return <GuideMicRecommendations pool={pool} seoSlot={seoSlot} />
    case "camera":
      return <GuideCameraRecommendations pool={pool} seoSlot={seoSlot} />
    case "monitor-arm":
      return <GuideMonitorArmRecommendations pool={pool} seoSlot={seoSlot} />
    case "monitor":
      return <GuideMonitorSection pool={pool} seoSlot={seoSlot} />
    case "gaming-chair":
      return (
        <GuideCategoryRecommendations
          category={category}
          categoryLabel={label}
          pool={pool}
          seoSlot={seoSlot}
        />
      )
    default:
      return (
        <GuideCategoryRecommendations category={category} categoryLabel={label} pool={pool} />
      )
  }
}

export function GuideCategoryPageContent({
  category,
  guideActiveTab,
}: GuideCategoryPageContentProps) {
  const listableGadgets = useMemo(() => getListableGadgets(gadgets, false), [])
  const currentGuide = GUIDE_CONTENTS[category]
  const activeLabel = getGuideCategoryLabel(category)

  useEffect(() => {
    const urls = getGuideCategoryRecommendationImageUrls(category, listableGadgets)
    return preloadGuideProductImages(urls, 8)
  }, [category, listableGadgets])

  return (
    <div className="min-w-0 w-full max-w-full">
      <GuideNav currentCategory={category} />

      <GuidePointsSection
        title={currentGuide.title}
        titleIcon={currentGuide.titleIcon}
        subtitle={getGuideSubtitle(activeLabel, currentGuide.subtitle)}
        points={currentGuide.points}
        layout={currentGuide.pointsLayout}
        boxed={currentGuide.boxed}
      />

      {GUIDE_COMPARE_LIST_CTA[category] ? (
        <p className="mb-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-muted-foreground shadow-sm sm:mb-8 sm:px-6 sm:py-4">
          {GUIDE_COMPARE_LIST_CTA[category]!.before}
          <Link
            href={{
              pathname: "/",
              query: {
                category,
                [GADGET_EXPLORER_OPEN_FILTER_PARAM]: category,
              },
            }}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {GUIDE_COMPARE_LIST_CTA[category]!.linkLabel}
          </Link>
          から価格・スペックで絞り込めます。
        </p>
      ) : null}

      <GuideCategoryRecommendationsSection
        category={category}
        pool={listableGadgets}
        guideActiveTab={guideActiveTab}
      />
    </div>
  )
}