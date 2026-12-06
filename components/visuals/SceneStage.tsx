"use client"

import type { ReactNode } from "react"

/**
 * Frosted content stage — keeps scene copy readable over the decorative atmosphere.
 */
export function SceneStage({
  children,
  wide = false,
  glass = true,
}: {
  children: ReactNode
  wide?: boolean
  glass?: boolean
}) {
  return (
    <div
      className={`slide-fit mx-auto w-full h-full max-h-full ${wide ? "max-w-7xl" : "max-w-6xl"} ${
        glass
          ? "scene-stage rounded-2xl md:rounded-3xl border border-white/70 bg-white/80 px-4 py-4 shadow-[0_16px_48px_rgba(11,31,58,0.07)] backdrop-blur-md md:px-8 md:py-5"
          : ""
      }`}
    >
      {children}
    </div>
  )
}
