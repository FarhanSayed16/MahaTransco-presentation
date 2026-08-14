"use client"

import * as React from "react"

/** Stage stays full-bleed — presenter assist is a floating tag/card, not a side takeover. */
export function MainStage({ children }: { children: React.ReactNode }) {
  return (
    <main className="absolute inset-x-0 top-0 bottom-[5.75rem] z-10 flex items-center justify-center overflow-y-auto px-4 md:px-8">
      <div className="my-auto w-full flex justify-center py-4">{children}</div>
    </main>
  )
}
