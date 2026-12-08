"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerLab from "@/content/decks/officers/labs/copilot-prompt.json"
import traineeLab from "@/content/decks/trainees/labs/copilot-prompt.json"
import traineeLab25e from "@/content/decks/trainees/labs/copilot-lab-25e.json"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { Copy, Sparkles } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

export function CopilotPromptLab({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const lab =
    deck === "trainees"
      ? scene.id === "25e-copilot-lab"
        ? traineeLab25e
        : traineeLab
      : officerLab
  const [copied, setCopied] = React.useState(false)
  const tools = toolsData as Array<{ id: string; name: string; url: string; category: string }>
  const assembled = lab.fields.map((f) => `${f.label}: ${f.value}`).join("\n\n")

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(assembled)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <Sparkles size={18} className="text-accent" />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Prompt">
        Walk the six boxes. Copy → Open Copilot.
      </PresenterCue>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mb-3">
        {lab.fields.map((field) => (
          <div
            key={field.key}
            className="bg-surface border border-line rounded-xl px-3 py-2.5 shadow-sm accent-border-left"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-accent mb-0.5">
              {field.label}
            </p>
            <p className="text-xs text-ink leading-snug line-clamp-3">{field.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={copyAll} className="!py-1.5 !text-xs">
          <Copy size={12} />
          {copied ? "Copied" : "Copy full prompt"}
        </Button>
        <Button
          variant="secondary"
          className="!py-1.5 !text-xs"
          onClick={() => openInTool(assembled, "copilot", tools)}
        >
          Open Copilot
        </Button>
        <Button
          variant="secondary"
          className="!py-1.5 !text-xs"
          onClick={() => openInTool(assembled, "chatgpt", tools)}
        >
          Open ChatGPT
        </Button>
        <span className="text-[10px] text-ink-muted">
          {deck === "trainees" ? lab.disclaimer : "Needs licence / IT access"}
        </span>
      </div>
    </div>
  )
}
