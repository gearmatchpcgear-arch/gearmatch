"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CategoryId } from "@/lib/gadgets"
import { setGadgetExplorerLandingIntent } from "@/lib/gadget-explorer-href"

type GuideDatabaseCtaProps = {
  category: CategoryId
  /** 目安がついたあとの一文（未指定時は汎用文） */
  inlineLead?: string
  className?: string
}

const DEFAULT_INLINE_LEAD =
  "選び方の目安がついたら、トップページのデータベースで条件を絞り込んで比較できます。"

export function GuideDatabaseCta({ category, inlineLead, className }: GuideDatabaseCtaProps) {
  return (
    <aside
      className={cn(
        "mb-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:mb-8 sm:px-6 sm:py-4",
        className,
      )}
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        {inlineLead?.trim() || DEFAULT_INLINE_LEAD}
      </p>
      <Link
        href="/"
        onClick={() => {
          setGadgetExplorerLandingIntent({ category, openFilter: true })
        }}
        className={cn(
          "mt-3 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl",
          "bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm",
          "transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "sm:w-auto sm:px-5",
        )}
      >
        条件で絞り込んで比較する
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
    </aside>
  )
}
