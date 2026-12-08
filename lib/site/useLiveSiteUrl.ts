"use client"

import * as React from "react"
import { resolveLiveSiteUrl } from "@/lib/site/liveUrl"
import { useDeck } from "@/lib/deck/DeckContext"

const subscribe = () => () => {}

/** Client hook: QR always targets the live site, never a stale tunnel URL. */
export function useLiveSiteUrl(path = ""): string {
  const { meta } = useDeck()
  const runtimeOrigin = React.useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => undefined
  )
  const base = resolveLiveSiteUrl(runtimeOrigin, meta.liveUrl)
  return path ? `${base}${path.startsWith("/") ? path : `/${path}`}` : base
}
