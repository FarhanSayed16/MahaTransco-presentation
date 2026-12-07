"use client"

import * as React from "react"
import type { DeckId } from "@/lib/content/deck"

type Meta = {
  title: string
  presenter: string
  profiles: number[]
  liveUrl?: string
  basePath?: string
  audience?: "officers" | "trainees"
}

type ResourceItem = { name: string; url: string; type: string }

type DeckContextValue = {
  deck: DeckId
  meta: Meta
  resources: { title: string; items: ResourceItem[] }
  /** Path phones should open for this deck, e.g. "/" or "/trainees" */
  joinPath: string
}

const DeckContext = React.createContext<DeckContextValue | null>(null)

export function DeckProvider({
  deck,
  meta,
  resources,
  children,
}: {
  deck: DeckId
  meta: Meta
  resources: { title: string; items: ResourceItem[] }
  children: React.ReactNode
}) {
  const joinPath = meta.basePath || (deck === "trainees" ? "/trainees" : "/")
  const value = React.useMemo(
    () => ({ deck, meta, resources, joinPath }),
    [deck, meta, resources, joinPath]
  )
  return <DeckContext.Provider value={value}>{children}</DeckContext.Provider>
}

export function useDeck() {
  const ctx = React.useContext(DeckContext)
  if (!ctx) {
    return {
      deck: "officers" as DeckId,
      meta: {
        title: "The AI Masterclass",
        presenter: "",
        profiles: [60, 90, 120],
        basePath: "/",
      },
      resources: { title: "Toolkit", items: [] as ResourceItem[] },
      joinPath: "/",
    }
  }
  return ctx
}
