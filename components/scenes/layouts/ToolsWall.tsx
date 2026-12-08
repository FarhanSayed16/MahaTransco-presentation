"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import toolsData from "@/content/tools.json"
import { BrandIcon } from "@/components/ui/BrandIcon"
import { useDeck } from "@/lib/deck/DeckContext"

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

const OFFICER_HINTS: Record<string, { use: string; avoid: string }> = {
  chatgpt: { use: "Drafts, rewrites, brainstorming", avoid: "Secret or personal data" },
  claude: { use: "Long careful documents", avoid: "Classified or secret files" },
  gemini: { use: "Draft + image in one place", avoid: "Confidential uploads" },
  copilot: { use: "Work drafts inside Microsoft 365", avoid: "Free tools for sensitive data" },
  perplexity: { use: "Research with source links", avoid: "Treating web answers as final truth" },
  notebooklm: { use: "Summarise public PDFs with page cites", avoid: "Confidential PDFs" },
  excel: { use: "Tables, charts, simple questions", avoid: "Live restricted grid data" },
  powerbi: { use: "KPI dashboards for leaders", avoid: "Unchecked numbers as official truth" },
  fabric: { use: "Trusted shared data platform", avoid: "Skipping IT permissions" },
  heygen: { use: "Training talking videos (labelled)", avoid: "Fake real people" },
  midjourney: { use: "Concept images", avoid: "Real faces / fake official logos" },
  runway: { use: "Short training clips", avoid: "Misuse of real persons" },
  gamma: { use: "Slide outlines", avoid: "Unreviewed official decks" },
}

const TRAINEE_HINTS: Record<string, { use: string; avoid: string }> = {
  chatgpt: { use: "Python/VBA scripts, Daily Progress Reports (DPR), technical rewrites", avoid: "Single Line Diagrams (SLD), relay settings, SCADA, or tender rates" },
  claude: { use: "Method statements, Non-Conformance Reports (NCR), Request for Information (RFI)", avoid: "Unpublished tender evaluations or confidential specifications" },
  gemini: { use: "Safety training posters & visual communication drafts", avoid: "CAD drawings, Single Line Diagrams (SLD), or confidential site photos" },
  copilot: { use: "M365 tenant Word, Outlook & Teams drafts via @file grounding", avoid: "Skipping manual verification against drawings & Indian Standards (IS)" },
  perplexity: { use: "Equipment standards & precedent lookups with live source links", avoid: "Treating web summaries as Indian Standards (IS) / IEC / CEA authority" },
  notebooklm: { use: "Page-cited Q&A across public Indian Standards (IS), IEC, CEA & tender NIT PDFs", avoid: "Uploading restricted grid/substation PDFs or unpublished bids" },
  excel: { use: "Copilot XLOOKUP, SUMIFS, Power Query & Bill of Quantities (BOQ) cleanup", avoid: "Certifying Joint Measurement Records (JMR) without auditing edge rows" },
  powerbi: { use: "Circle & package Key Performance Indicators (KPI) over certified Fabric models", avoid: "Publishing pilot visuals as official MIS performance" },
  fabric: { use: "OneLake, Lakehouse & Dataflows unifying package/ERP data", avoid: "Bypassing workspace Access Control Lists (ACL) or unverified inputs" },
}

export function ToolsWall({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const HINTS = deck === "trainees" ? TRAINEE_HINTS : OFFICER_HINTS
  const all = toolsData as Tool[]
  const tools = all.filter((t) => PRIMARY_IDS.includes(t.id))
  const [selected, setSelected] = React.useState<Tool | null>(tools[0] ?? null)
  const hint = selected
    ? HINTS[selected.id] ?? {
        use: selected.category ?? "General",
        avoid: "Sensitive data in public tools",
      }
    : null

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
        {scene.content.headline}
      </h2>
      <p className="text-sm text-ink-muted mb-4">
        {deck === "trainees"
          ? scene.content.body || "Click a tool to inspect its engineering fit and utility data boundary."
          : scene.content.body}
      </p>

      <div className="grid md:grid-cols-[1.35fr_0.9fr] gap-4 items-stretch">
        <div className="grid grid-cols-3 gap-2 content-start">
          {tools.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t)}
              className={`text-left rounded-xl border-2 p-3 transition-all min-h-[3.25rem] flex items-center ${
                selected?.id === t.id
                  ? "border-accent bg-accent-soft shadow-sm"
                  : "border-line bg-surface hover:border-accent/50"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <BrandIcon name={t.name} category={t.category} size={18} />
                <div className="font-bold text-navy text-sm truncate">{t.name}</div>
              </div>
            </button>
          ))}
        </div>

        {selected && hint && (
          <div className="bg-surface border border-line rounded-xl p-5 shadow-sm accent-border-left flex flex-col justify-center min-h-full">
            <div className="flex items-center gap-2 mb-4">
              <BrandIcon name={selected.name} category={selected.category} size={22} />
              <p className="text-xl font-bold text-navy">{selected.name}</p>
            </div>

            <div className="rounded-xl border border-good/25 bg-good/5 px-3 py-3 mb-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-good mb-1">
                Use for
              </p>
              <p className="text-sm font-medium text-ink leading-snug">{hint.use}</p>
            </div>

            <div className="rounded-xl border border-warn/30 bg-warn/5 px-3 py-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-warn mb-1">
                Avoid
              </p>
              <p className="text-sm font-medium text-ink-muted leading-snug">{hint.avoid}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
