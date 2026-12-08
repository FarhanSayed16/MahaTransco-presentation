"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Download, BookOpen, ShieldAlert, ListChecks, UserCog, FileText } from "lucide-react"
import QRCode from "react-qr-code"
import type { LucideIcon } from "lucide-react"
import { useLiveSiteUrl } from "@/lib/site/useLiveSiteUrl"
import { liveSiteDisplayHost } from "@/lib/site/liveUrl"
import { useDeck } from "@/lib/deck/DeckContext"

const ICONS: Record<string, LucideIcon> = {
  "Officer Handout (takeaways + prompts)": FileText,
  "Trainee Handout (takeaways + prompts)": FileText,
  "Civil & Electrical Field AI Handout": FileText,
  "Prompt Playground": BookOpen,
  "Engineering Prompt Library": BookOpen,
  "Never-Upload Checklist": ShieldAlert,
  "CII & Utility Never-Upload Matrix": ShieldAlert,
  "Officer OS Playbook": ListChecks,
  "DM Persona Rules": UserCog,
  "Verification Checklist": ShieldAlert,
  "Drawing & Spec Verification Gate": ShieldAlert,
  "One-page Cheat Sheet": FileText,
  "Participant Notes": FileText,
  "All Prompts (one file)": FileText,
}

export function ResourcePack({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck, resources } = useDeck()
  const items = resources.items
  const playgroundPath = deck === "trainees" ? "/playground?deck=trainees" : "/playground"
  const liveUrl = useLiveSiteUrl(playgroundPath)
  const host = liveSiteDisplayHost(liveUrl)

  return (
    <div className="flex flex-col w-full max-w-5xl items-center">
      <div className="flex items-center gap-2 mb-1">
        <Download size={18} className="text-accent" />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-3 text-center max-w-3xl">{scene.content.body}</p>

      <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-3 w-full max-w-4xl items-start">
        <div className="grid sm:grid-cols-2 gap-2">
          {items.map((r) => {
            const Icon = ICONS[r.name] || BookOpen
            return (
              <a
                key={r.name}
                href={r.url}
                className="bg-surface border border-line rounded-xl px-3 py-2.5 flex items-center gap-2.5 accent-border-left no-underline text-ink hover:text-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-accent-soft flex items-center justify-center shrink-0">
                  <Icon size={14} className="text-accent" />
                </div>
                <span className="text-sm font-semibold leading-snug">{r.name}</span>
              </a>
            )
          })}
        </div>

        <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-xl shadow-sm border border-line">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" title={liveUrl}>
            <QRCode value={liveUrl} size={100} />
          </a>
          <span className="text-[10px] font-bold text-navy uppercase tracking-widest">
            {deck === "trainees" ? "Engineer Playground" : "Playground"}
          </span>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent text-xs font-mono hover:underline break-all text-center"
          >
            {host}
            {playgroundPath}
          </a>
        </div>
      </div>
    </div>
  )
}
