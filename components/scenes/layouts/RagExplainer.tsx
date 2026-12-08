"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { ArrowRight, Copy, Check } from "lucide-react"
import { RagPipelineDiagram } from "@/components/visuals/diagrams/RagPipelineDiagram"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import officerPrompts from "@/content/labs/notebooklm-prompts.json"
import traineePrompts from "@/content/decks/trainees/labs/notebooklm-prompts.json"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { useDeck } from "@/lib/deck/DeckContext"

type PackPrompt = { id: string; label: string; prompt: string }

export function RagExplainer({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const prompts = (deck === "trainees" ? traineePrompts : officerPrompts) as PackPrompt[]
  const [active, setActive] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const current = prompts[active] ?? prompts[0]

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(current.prompt)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex flex-col w-full max-w-6xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-3 max-w-4xl">{scene.content.body}</p>

      <RagPipelineDiagram compact />

      <div className="grid md:grid-cols-[1.35fr_0.65fr] gap-3 w-full mt-3 items-stretch">
        <div className="bg-surface border border-line rounded-xl p-3.5 shadow-sm flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
            {deck === "trainees"
              ? "NotebookLM — public Indian Standards (IS), IEC, CEA & Tender (NIT) PDFs only"
              : "NotebookLM — public PDFs only"}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {prompts.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(i)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                  i === active
                    ? "bg-accent text-white border-accent"
                    : "bg-surface-muted border-line text-ink hover:border-accent/40"
                }`}
              >
                {i + 1}. {p.label}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs bg-surface-muted p-3 rounded-lg border border-line mb-3 leading-snug flex-1">
            {current.prompt}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            <Button className="!py-1.5 !text-xs" onClick={copyPrompt}>
              {copied ? <Check size={12} className="mr-1 inline" /> : <Copy size={12} className="mr-1 inline" />}
              {copied ? "Copied" : "Copy prompt"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() =>
                openInTool(
                  current.prompt,
                  "notebooklm",
                  toolsData as Array<{ id: string; name: string; url: string; category?: string }>
                )
              }
            >
              Open NotebookLM
            </Button>
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-line p-4 shadow-sm accent-border-left flex flex-col justify-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-navy mb-2.5">
            {deck === "trainees" ? "Engineering RAG Rules" : "Key Habits"}
          </p>
          <ul className="space-y-2.5 text-sm text-ink">
            {(scene.content.bullets ?? []).slice(0, 3).map((b) => (
              <li key={b} className="flex items-start gap-2 leading-snug">
                <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
