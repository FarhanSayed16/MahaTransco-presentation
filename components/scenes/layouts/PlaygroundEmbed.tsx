"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import Link from "next/link"
import { useDeck } from "@/lib/deck/DeckContext"

export function PlaygroundEmbed({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"

  return (
    <div className="flex flex-col h-full w-full max-w-7xl pt-8">
      <h2 className="text-4xl font-display font-bold text-navy mb-2">{scene.content.headline}</h2>
      <p className="text-lg text-ink-muted mb-8">{scene.content.body}</p>
      <div className="flex-1 bg-surface rounded-2xl border border-line flex flex-col items-center justify-center p-12 shadow-sm text-center">
        <h3 className="text-2xl font-bold mb-3 text-navy">
          {isTrainees ? "Civil & Electrical Prompt Library" : "Prompt Playground"}
        </h3>
        <p className="text-ink-muted mb-8 max-w-xl">
          {isTrainees
            ? "Production-grade templates for DPRs, M25 NCRs, 220 kV tripping briefs, GTP diffs, Excel formulas, and RAG queries — copy straight into Copilot, ChatGPT, or Claude."
            : "Ready-to-use administrative prompts — copy and open in ChatGPT, Claude, Gemini, and more."}
        </p>
        <Link
          href={isTrainees ? "/playground?deck=trainees" : "/playground"}
          className="px-6 py-3 bg-accent text-white font-bold rounded-lg hover:bg-accent/90"
        >
          {isTrainees ? "Open Engineering Playground" : "Open Playground"}
        </Link>
      </div>
    </div>
  )
}
