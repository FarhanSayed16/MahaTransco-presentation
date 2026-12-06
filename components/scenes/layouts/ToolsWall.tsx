"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import toolsData from "@/content/tools.json"
import { BrandIcon } from "@/components/ui/BrandIcon"

type Tool = { id: string; name: string; url: string; category?: string }

const PRIMARY_IDS = [
  "chatgpt",
  "claude",
  "gemini",
  "copilot",
  "perplexity",
  "notebooklm",
  "excel",
  "powerbi",
  "fabric",
]

const HINTS: Record<string, { use: string; avoid: string }> = {
  chatgpt: { use: "Drafts, rewrites, brainstorming", avoid: "Secret or citizen personal data" },
  claude: { use: "Long careful documents", avoid: "Classified data" },
  gemini: { use: "Draft + image in one place", avoid: "Confidential uploads" },
  copilot: { use: "Work drafts inside Microsoft 365", avoid: "Unapproved tools for sensitive data" },
  perplexity: { use: "Research with source links", avoid: "Treating web answers as final law" },
  notebooklm: { use: "Summarise public PDFs with page cites", avoid: "Confidential PDFs" },
  excel: { use: "Tables, charts, plain-language questions", avoid: "Restricted live grid data in demos" },
  powerbi: { use: "KPI dashboards for leaders", avoid: "Unverified numbers as official truth" },
  fabric: { use: "Trusted shared data platform", avoid: "Skipping IT permissions" },
  heygen: { use: "Training talking videos (labelled)", avoid: "Fake real officers" },
  midjourney: { use: "Concept images", avoid: "Real faces / fake official logos" },
  runway: { use: "Short training clips", avoid: "Misuse of real persons" },
  gamma: { use: "Slide outlines", avoid: "Unreviewed official decks" },
}

export function ToolsWall({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const all = toolsData as Tool[]
  const tools = all.filter((t) => PRIMARY_IDS.includes(t.id))
  const [selected, setSelected] = React.useState<Tool | null>(tools[0] ?? null)
  const hint = selected
    ? HINTS[selected.id] ?? { use: selected.category ?? "General", avoid: "Sensitive data in public tools" }
    : null

  return (
    <div className="flex w-full max-w-7xl gap-4">
      <div className="flex-1 min-w-0">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
          {scene.content.headline}
        </h2>
        <p className="text-sm text-ink-muted mb-3">{scene.content.body}</p>
        <div className="grid grid-cols-3 gap-2">
          {tools.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t)}
              className={`text-left rounded-xl border-2 p-3 transition-all ${
                selected?.id === t.id
                  ? "border-accent bg-accent-soft shadow-sm"
                  : "border-line bg-surface hover:border-accent/50"
              }`}
            >
              <div className="flex items-center gap-2">
                <BrandIcon name={t.name} category={t.category} size={18} />
                <div className="font-bold text-navy text-sm">{t.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && hint && (
        <div className="w-full max-w-sm bg-surface border border-line rounded-xl p-4 shadow-sm accent-border-left self-start">
          <p className="text-lg font-bold text-navy mb-3">{selected.name}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">Use for</p>
          <p className="text-sm text-ink mb-3">{hint.use}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-warn mb-1">Avoid</p>
          <p className="text-sm text-ink-muted">{hint.avoid}</p>
        </div>
      )}
    </div>
  )
}
