"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { AlertOctagon, CheckCircle, ArrowRight } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { VerifyLoop } from "@/components/visuals/diagrams/VerifyLoop"
import { useDeck } from "@/lib/deck/DeckContext"

export function HallucinationClinic({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"

  return (
    <div className="flex flex-col w-full max-w-5xl items-center">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <AlertOctagon size={18} className="text-bad" />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-3 text-center max-w-3xl">{scene.content.body}</p>

      <VerifyLoop />

      <div className="grid md:grid-cols-2 gap-3 w-full max-w-4xl mt-3 mb-3">
        <div className="bg-bad/5 border border-bad/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <AlertOctagon size={16} className="text-bad" />
            <h3 className="font-bold text-bad text-sm">
              {isTrainees ? "Ungrounded engineering claim" : "Ungrounded answer"}
            </h3>
          </div>
          <p className="text-sm text-ink leading-snug">
            {isTrainees
              ? "Fluent prose inventing Indian Standard (IS-456) cover thickness, 220 kV Current Transformer (CT) burden, or relay pickup limits with zero source."
              : "Sounds sure. May invent sections or budget numbers. No real source."}
          </p>
        </div>
        <div className="bg-good/5 border border-good/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle size={16} className="text-good" />
            <h3 className="font-bold text-good text-sm">
              {isTrainees ? "Clause-cited verification" : "Answer with sources"}
            </h3>
          </div>
          <p className="text-sm text-ink leading-snug">
            {isTrainees
              ? "Grounded in uploaded OEM/IS PDF with page citations, plus direct calculation check before Assistant Engineer (AE) sign-off."
              : "Uses your document. Shows page numbers. Still check — safer start."}
          </p>
        </div>
      </div>

      {scene.content.bullets && (
        <div className="bg-surface rounded-xl border border-line p-3 w-full max-w-3xl shadow-sm accent-border-left">
          <ul className="space-y-1.5 text-sm text-ink">
            {scene.content.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
