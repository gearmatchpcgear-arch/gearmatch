"use client"

import Link from "next/link"
import type { ComponentProps } from "react"
import {
  GADGET_EXPLORER_QUERY_LINK_REL,
  isGadgetExplorerUiHref,
} from "@/lib/gadget-explorer-href"

type GadgetExplorerQueryLinkProps = Omit<ComponentProps<typeof Link>, "rel" | "prefetch">

/**
 * 一覧の UI 状態クエリ（category / product / openFilter）付きリンク。
 * ユーザー遷移は維持し、検索エンジンへのクロール対象リンクとしては扱わせない。
 */
export function GadgetExplorerQueryLink({ href, ...props }: GadgetExplorerQueryLinkProps) {
  const isUiHref = isGadgetExplorerUiHref(href)
  return (
    <Link
      href={href}
      {...props}
      rel={isUiHref ? GADGET_EXPLORER_QUERY_LINK_REL : undefined}
      prefetch={isUiHref ? false : undefined}
    />
  )
}
