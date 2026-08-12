"use client"

import * as React from "react"
import { resolveLiveSiteUrl } from "@/lib/site/liveUrl"

/** Client hook: QR always targets the live site, never a stale tunnel URL. */
export function useLiveSiteUrl(path = ""): string {
  const [url, setUrl] = React.useState(() => {
    const base = resolveLiveSiteUrl(undefined)
    return path ? `${base}${path.startsWith("/") ? path : `/${path}`}` : base
  })

  React.useEffect(() => {
    const base = resolveLiveSiteUrl(window.location.origin)
    setUrl(path ? `${base}${path.startsWith("/") ? path : `/${path}`}` : base)
  }, [path])

  return url
}
