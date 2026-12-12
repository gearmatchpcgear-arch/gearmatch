"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CategoryId } from "@/lib/gadgets"
import { setGadgetExplorerLandingIntent } from "@/lib/gadget-explorer-href"

type GuideDatabaseCtaVariant = "inline" | "compact" | "end"

type GuideDatabaseCtaProps = {
  category: CategoryId
  /** 目安がついたあとの一文（未指定時は汎用文） */
  inlineLead?: string
  className?: string
  variant?: GuideDatabaseCtaVariant
}

const DEFAULT_INLINE_LEAD =
  "選び方の目安がついたら、トップページのデータベースで条件を絞り込んで比較できます。"

const DEFAULT_COMPACT_LEAD =
  "条件で候補を絞るなら、トップページのデータベースが便利です。"

const DEFAULT_END_LEAD =
  "スペックや予算の目安がついたら、トップページのデータベースで条件を絞り込んで比較できます。"

function defaultLead(variant: GuideDatabaseCtaVariant) {
  if (variant === "compact") return DEFAULT_COMPACT_LEAD
  if (variant === "end") return DEFAULT_END_LEAD
  return DEFAULT_INLINE_LEAD
}

export function GuideDatabaseCta({
  category,
  inlineLead,
  className,
  variant = "inline",
}: GuideDatabaseCtaProps) {
  const isCompact = variant === "compact"

  return (
    <aside
      className={cn(
        isCompact
          ? "mt-4 border-t border-slate-200/80 pt-3"
          : "mb-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:mb-8 sm:px-6 sm:py-4",
        className,
      )}
    >
      <p
        className={cn(
          "leading-relaxed text-muted-foreground",
          isCompact ? "text-xs sm:text-sm" : "text-sm",
        )}
      >
        {inlineLead?.trim() || defaultLead(variant)}
      </p>
      <Link
        href="/"
        onClick={() => {
          setGadgetExplorerLandingIntent({ category, openFilter: true })
        }}
        className={cn(
          "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl",
          "bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm",
          "transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isCompact ? "mt-2 w-full sm:w-auto sm:px-5" : "mt-3 w-full sm:w-auto sm:px-5",
        )}
      >
        条件で絞り込んで比較する
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
    </aside>
  )
}
