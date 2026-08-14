"use client"

import * as React from "react"
import { usePresenterAssist } from "@/lib/navigation/usePresenterAssist"

/**
 * Tiny presenter-only HUD — charcoal/amber (not brand teal).
 * Stays visible across scene changes while notes card remains expanded.
 */
export function PresenterCue({
  title = "Tip",
  children,
  className = "",
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  const on = usePresenterAssist()
  if (!on) return null

  return (
    <div
      role="note"
      className={`rounded-md border border-zinc-600/80 bg-zinc-900/90 px-2.5 py-1.5 text-[11px] leading-snug text-zinc-200 shadow-sm ${className}`}
    >
      <span className="font-bold uppercase tracking-wider text-amber-400/95 text-[9px] mr-1.5">
        {title}
      </span>
      <span className="text-zinc-300">{children}</span>
    </div>
  )
}
