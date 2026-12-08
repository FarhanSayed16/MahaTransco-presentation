"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerMethods from "@/content/labs/prompt-methods.json"
import traineeMethods from "@/content/decks/trainees/labs/prompt-methods.json"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { Button } from "@/components/ui/Button"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PromptLadder } from "@/components/visuals/diagrams/PromptLadder"
import { useDeck } from "@/lib/deck/DeckContext"

type Method = { step: string; prompt: string }

export function PromptMethods({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const methods = (deck === "trainees" ? traineeMethods : officerMethods) as Method[]
  const [idx, setIdx] = React.useState(0)
  const display = methods[idx]

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline || "Better prompts, step by step"}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-3">
        {scene.content.body || "Each step adds structure. Quality goes up."}
      </p>
      <div className="flex gap-4 flex-col md:flex-row">
        <div className="w-full md:w-1/3 shrink-0">
          <PromptLadder
            steps={methods.map((m) => m.step)}
            activeIndex={idx}
            onSelect={setIdx}
          />
        </div>
        <div className="flex-1 flex flex-col gap-2 min-h-0">
          <div className="bg-surface rounded-xl border border-line p-4 font-mono text-xs md:text-sm whitespace-pre-wrap shadow-sm accent-border-left leading-snug line-clamp-10">
            {display?.prompt}
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <Button
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(display?.prompt ?? "", "chatgpt", toolsData as any)}
            >
              Copy + Open ChatGPT
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => setIdx((i) => Math.min(i + 1, methods.length - 1))}
              disabled={idx >= methods.length - 1}
            >
              Next method
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
