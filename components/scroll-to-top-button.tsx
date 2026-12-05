"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

const SHOW_AFTER_SCROLL_Y = 240

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > SHOW_AFTER_SCROLL_Y)
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="ページの先頭へ"
      title="ページの先頭へ"
      tabIndex={visible ? undefined : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-4 left-4 z-40 inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-card text-foreground shadow-md transition-opacity duration-200 sm:bottom-5 sm:left-5 sm:size-10",
        visible
          ? "opacity-100 hover:border-primary/40 hover:bg-accent/40"
          : "pointer-events-none opacity-0",
      )}
    >
      <ArrowUp className="size-4 text-primary" aria-hidden />
    </button>
  )
}
