"use client"

import * as React from "react"

/** Full-bleed stage — no page scroll; slides must fit the viewport band. */
export function MainStage({ children }: { children: React.ReactNode }) {
  return (
    <main className="absolute inset-x-0 top-0 bottom-[5.75rem] z-10 flex items-center justify-center overflow-hidden px-3 md:px-6">
      <div className="w-full h-full max-h-full flex items-center justify-center py-2 md:py-3">
        {children}
      </div>
    </main>
  )
}
