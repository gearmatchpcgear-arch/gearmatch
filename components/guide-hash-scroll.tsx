"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { useLayoutEffect } from "react"

function readLocationHashId() {
  const raw = window.location.hash
  if (!raw || raw === "#") return ""
  try {
    return decodeURIComponent(raw.slice(1))
  } catch {
    return raw.slice(1)
  }
}

function scrollToHashTarget(id: string) {
  if (!id) return false
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: "auto", block: "start" })
  return true
}

/**
 * ガイドページで `#id` 付きURL（クライアント遷移・タブ正規化後を含む）に確実にスクロールする。
 * Next.js のクライアント遷移と `router.replace(..., { scroll: false })` では
 * ブラウザ標準のハッシュスクロールがスキップされやすい。
 */
export function GuideHashScroll() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useLayoutEffect(() => {
    const scrollToCurrentHash = () => scrollToHashTarget(readLocationHashId())

    if (scrollToCurrentHash()) {
      const confirm = window.setTimeout(scrollToCurrentHash, 80)
      window.addEventListener("hashchange", scrollToCurrentHash)
      return () => {
        window.clearTimeout(confirm)
        window.removeEventListener("hashchange", scrollToCurrentHash)
      }
    }

    let cancelled = false
    const delays = [0, 50, 150, 400]
    const timers = delays.map((ms) =>
      window.setTimeout(() => {
        if (!cancelled) scrollToCurrentHash()
      }, ms),
    )
    window.addEventListener("hashchange", scrollToCurrentHash)

    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
      window.removeEventListener("hashchange", scrollToCurrentHash)
    }
  }, [pathname, searchParams])

  return null
}
