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
const WEAK_TRAINEE = "Summarise this substation fault and concrete issue for my senior."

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
Junior Project Engineer (220 kV Substation & Civil Package) briefing the AE / EE.

[CONTEXT]
Bay-2 tripped on Zone-1 R-Y flag (14:18 IST); M25 plinth cube test from Loc X-04 showed low 14-day margin.

[TASK]
Structure a preliminary technical escalation separating verified facts from field checks needed.

[RULES]
- SI units only (kV, MPa, mm) — never invent CT ratios or IS-456 clause numbers
- Tag missing test readings as [VERIFY]

[FORMAT]
Markdown table: Stream | Observation | Pending Check | Owner`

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
            <p className="text-sm text-ink-muted">
              {deck === "trainees"
                ? "Result: generic prose — hides missing ratings and mixes Civil/Electrical accountability."
                : "Result: vague essay - nobody would sign it."}
            </p>
          </div>
          <div className="bg-good/5 border-2 border-good/30 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <ThumbsUp size={16} className="text-good" />
              <h3 className="text-base font-bold text-good">Strong prompt</h3>
            </div>
            <pre className="font-mono text-[11px] whitespace-pre-wrap mb-2 bg-surface-muted p-2.5 rounded-lg leading-snug line-clamp-8">
              {showStrong ? STRONG : STRONG.slice(0, 160) + "…"}
            </pre>
            <p className="text-sm text-ink-muted mb-2">
              {deck === "trainees"
                ? "Result: structured engineering table with explicit [VERIFY] gaps ready for AE review."
                : "Result: clear actions you can edit and sign."}
            </p>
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
