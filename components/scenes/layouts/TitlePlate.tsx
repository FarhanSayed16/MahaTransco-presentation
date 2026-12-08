"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Sparkles, CheckCircle2 } from "lucide-react"
import { LogoLockup } from "./LogoLockup"
import QRCode from "react-qr-code"
import { useLiveSiteUrl } from "@/lib/site/useLiveSiteUrl"
import { liveSiteDisplayHost } from "@/lib/site/liveUrl"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

export function TitlePlate({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck, joinPath } = useDeck()
  const liveUrl = useLiveSiteUrl(joinPath === "/" ? "" : joinPath)
  const host = liveSiteDisplayHost(liveUrl)

  return (
    <div className="relative mx-auto flex max-w-6xl w-full flex-col md:flex-row items-center justify-between gap-6 px-2">
      <div className="flex-1 text-left flex flex-col items-start min-w-0">
        <LogoLockup
          align="left"
          subtitle={deck === "trainees" ? "Civil & Electrical Graduate Cohort" : "Administrative Leadership"}
        />
        <h1 className="mb-3 font-display text-3xl font-bold leading-[1.15] text-navy md:text-4xl lg:text-5xl max-w-3xl">
          {scene.content.headline}
        </h1>
        <p className="mb-4 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
          {scene.content.body}
        </p>

        {scene.content.bullets && scene.content.bullets.length > 0 && (
          <ul className="space-y-2 mb-4">
            {scene.content.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm md:text-base text-ink font-medium leading-snug">{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {scene.content.speaker && (
          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-line w-full max-w-sm">
            <Sparkles size={16} className="text-accent" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mr-1">
              Speaker
            </span>
            <p className="text-base font-bold text-navy">{scene.content.speaker}</p>
          </div>
        )}
      </div>

      <div className="shrink-0 w-full md:w-[280px] bg-surface rounded-2xl border border-line p-5 shadow-sm accent-border-left flex flex-col items-center text-center">
        <PresenterCue className="mb-2 w-full text-left" title="Opening">
          Point phones at the QR. Wi‑Fi needed for demos. Press N for tips.
        </PresenterCue>
        <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">
          Join on your phone
        </p>
        <p className="text-xs text-ink-muted mb-3">Scan to open this workshop.</p>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-white p-2 shadow-sm border border-line/50 mb-3 block hover:border-accent/40 transition-colors"
          title={liveUrl}
        >
          <QRCode value={liveUrl} size={140} />
        </a>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] font-semibold text-accent break-all hover:underline"
        >
          {host}
        </a>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-ink-muted">
          No app needed
        </p>
      </div>
    </div>
  )
}
