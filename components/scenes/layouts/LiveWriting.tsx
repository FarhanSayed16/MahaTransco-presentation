"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import officerCascade from "@/content/demos/writing/cascade.json"
import traineeCascade from "@/content/decks/trainees/demos/writing-cascade.json"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

type Step = { id: string; label: string; prompt: string }

export function LiveWriting({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const cascade = deck === "trainees" ? traineeCascade : officerCascade
  const steps = cascade.steps as Step[]
  const [idx, setIdx] = React.useState(0)
  const current = steps[idx]

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Writing">
        {deck === "trainees"
          ? "Copy Step 1 -> paste in Copilot/ChatGPT -> run Steps 2-4 in the same thread."
          : "Copy → open ChatGPT → paste. Keep the same chat open."}
      </PresenterCue>

      <div className="flex flex-wrap gap-1.5 mb-2">
        {steps.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
              i === idx
                ? "bg-accent text-white border-accent"
                : i < idx
                  ? "bg-accent-soft border-accent/30 text-navy"
                  : "bg-surface border-line text-ink-muted"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-3 flex flex-col shadow-sm accent-border-left">
          <h3 className="font-bold text-navy text-sm mb-2">{current.label}</h3>
          <pre className="text-[11px] font-mono whitespace-pre-wrap bg-surface-muted p-3 rounded-lg border border-line leading-snug line-clamp-12 mb-3">
            {current.prompt}
          </pre>
          <div className="flex flex-wrap gap-2 mt-auto">
            <Button
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(current.prompt, "chatgpt", toolsData as any)}
            >
              Copy + Open ChatGPT
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(current.prompt, "claude", toolsData as any)}
            >
              Open Claude
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => setIdx((i) => Math.min(i + 1, steps.length - 1))}
              disabled={idx >= steps.length - 1}
            >
              Next
            </Button>
          </div>
        </div>
        <div className="bg-surface border border-line rounded-xl p-3 flex flex-col justify-center shadow-sm">
          <h3 className="font-bold text-navy text-sm mb-2">
            {deck === "trainees" ? "Engineering workflow rule" : "What to say"}
          </h3>
          {deck === "trainees" ? (
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-ink">
              <li>Paste messy field notes once — verify zero invented ratings</li>
              <li>Same thread: DPR table → AE RFI mail → Marathi toolbox brief → CSV</li>
              <li>One log feeds 4 deliverables without manual retyping</li>
              <li>Engineer verifies every quantity &amp; PTW gate before sign-off</li>
            </ol>
          ) : (
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-ink">
              <li>Paste step 1 — let the room watch the draft</li>
              <li>Same chat: Marathi → Hindi → WhatsApp → social</li>
              <li>One notice, many audiences — officer still decides</li>
              <li>Ask: “Would you sign a cleaned English version?”</li>
            </ol>
          )}
        </div>
      </div>
    </div>
  )
}
