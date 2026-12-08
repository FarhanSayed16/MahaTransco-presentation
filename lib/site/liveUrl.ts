import officersMeta from "@/content/decks/officers/workshop.meta.json"

const DEV_HOST_RE = /^(localhost|127\.0\.0\.1)(:\d+)?$/i
const TUNNEL_RE = /\.devtunnels\.ms$/i

function cleanUrl(raw?: string | null): string | null {
  if (!raw) return null
  const trimmed = raw.trim().replace(/\/$/, "")
  if (!trimmed || trimmed === '""') return null
  try {
    const u = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`)
    if (u.protocol !== "http:" && u.protocol !== "https:") return null
    return u.origin
  } catch {
    return null
  }
}

function isUnusableHost(origin: string): boolean {
  try {
    const { hostname } = new URL(origin)
    return DEV_HOST_RE.test(hostname) || TUNNEL_RE.test(hostname)
  } catch {
    return true
  }
}

/**
 * Resolve the URL phones should open when scanning the workshop QR.
 * Priority: NEXT_PUBLIC_SITE_URL → non-local runtime origin → preferredMetaUrl → officers workshop.meta liveUrl
 */
export function resolveLiveSiteUrl(runtimeOrigin?: string | null, preferredMetaUrl?: string | null): string {
  const fromEnv = cleanUrl(process.env.NEXT_PUBLIC_SITE_URL)
  if (fromEnv) return fromEnv

  const fromRuntime = cleanUrl(runtimeOrigin)
  if (fromRuntime && !isUnusableHost(fromRuntime)) return fromRuntime

  const fromPreferred = cleanUrl(preferredMetaUrl)
  if (fromPreferred) return fromPreferred

  const fromMeta = cleanUrl((officersMeta as { liveUrl?: string }).liveUrl)
  if (fromMeta) return fromMeta

  if (fromRuntime) return fromRuntime

  return "https://localhost:3000"
}

export function liveSiteDisplayHost(url: string): string {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}
