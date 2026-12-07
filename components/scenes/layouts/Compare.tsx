"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { ThumbsDown, ThumbsUp } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { LlmSlmSplit } from "@/components/visuals/diagrams/LlmSlmSplit"
import { useDeck } from "@/lib/deck/DeckContext"

const WEAK_OFFICER = "Write a letter about land records."
const WEAK_TRAINEE = "Write a letter about the outage."

const STRONG_OFFICER = `[ROLE]
You help a District Magistrate with clear official notes.

[CONTEXT]
A new digital land-records scheme starts in 3 blocks.

[TASK]
Draft a short guidance note for SDMs on rollout phases.

[RULES]
- Max 350 words
- Formal, clear, action-focused
- Do not invent numbers — mark unknowns as [VERIFY]

[FORMAT]
Bulleted actions, most important first.`

const STRONG_TRAINEE = `[ROLE]
You help a junior MAHATRANSCO engineer draft clear desk notes.

[CONTEXT]
Planned maintenance on a 220 kV bay may affect supply in selected areas tonight 22:00–02:00.

[TASK]
Draft a short readiness note for the shift engineer plus a 2-line citizen advisory (SE approval required).

[RULES]
- Max 180 words
- Calm, clear
- Do not invent feeder names or phone numbers — mark unknowns as [VERIFY]

[FORMAT]
Internal note headings + 2-sentence citizen line.`

export function Compare({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isLlmSlm = scene.id === "07-llm-vs-slm"
  const isWeakStrong = scene.id === "12-weak-vs-enterprise"
  const [showStrong, setShowStrong] = React.useState(false)
  const WEAK = deck === "trainees" ? WEAK_TRAINEE : WEAK_OFFICER
  const STRONG = deck === "trainees" ? STRONG_TRAINEE : STRONG_OFFICER

  if (isLlmSlm) {
    return (
      <div className="flex flex-col items-center w-full max-w-6xl">
        <div className="flex items-center gap-2 mb-1">
          <SceneIconBadge sceneId={scene.id} size={18} />
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
            {scene.content.headline}
          </h2>
        </div>
        <p className="text-sm text-ink-muted mb-4 text-center max-w-3xl">{scene.content.body}</p>
        <LlmSlmSplit />
        <p className="mt-4 text-center text-navy font-semibold text-sm">
          First classify the data. Then choose the tool.
        </p>
      </div>
    )
  }

  if (isWeakStrong) {
    return (
      <div className="flex flex-col w-full max-w-6xl">
        <div className="flex items-center gap-2 mb-1">
          <SceneIconBadge sceneId={scene.id} size={18} />
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
            {scene.content.headline}
          </h2>
        </div>
        <p className="text-sm text-ink-muted mb-3">{scene.content.body}</p>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="bg-bad/5 border-2 border-bad/30 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <ThumbsDown size={16} className="text-bad" />
              <h3 className="text-base font-bold text-bad">Weak prompt</h3>
            </div>
            <p className="font-mono text-xs mb-2 bg-surface-muted p-2.5 rounded-lg">
              &ldquo;{WEAK}&rdquo;
            </p>
            <p className="text-sm text-ink-muted">Result: vague essay — nobody would sign it.</p>
          </div>
          <div className="bg-good/5 border-2 border-good/30 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <ThumbsUp size={16} className="text-good" />
              <h3 className="text-base font-bold text-good">Strong prompt</h3>
            </div>
            <pre className="font-mono text-[11px] whitespace-pre-wrap mb-2 bg-surface-muted p-2.5 rounded-lg leading-snug line-clamp-8">
              {showStrong ? STRONG : STRONG.slice(0, 160) + "…"}
            </pre>
            <p className="text-sm text-ink-muted mb-2">Result: clear actions you can edit and sign.</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                className="!py-1.5 !text-xs"
                onClick={() => setShowStrong(true)}
              >
                Show full
              </Button>
              <Button
                className="!py-1.5 !text-xs"
                onClick={() => openInTool(STRONG, "chatgpt", toolsData as any)}
              >
                Copy + Open ChatGPT
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full max-w-6xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-2">
        {scene.content.headline}
      </h2>
      <p className="text-sm text-ink-muted">{scene.content.body}</p>
      {scene.content.bullets && (
        <ul className="mt-3 space-y-1.5 text-left w-full max-w-2xl list-disc pl-5 text-sm">
          {scene.content.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
