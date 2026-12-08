"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Wrench, SlidersHorizontal, ShieldCheck } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { useDeck } from "@/lib/deck/DeckContext"

const PILLAR_ICONS = [Wrench, SlidersHorizontal, ShieldCheck]

function splitStep(text: string): { title: string; detail?: string } {
  for (const sep of [" — ", " - "]) {
    const idx = text.indexOf(sep)
    if (idx > 0) {
      return {
        title: text.slice(0, idx).trim(),
        detail: text.slice(idx + sep.length).trim(),
      }
    }
  }
  return { title: text }
}

export function Pipeline({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const labelPrefix = deck === "trainees" && scene.id === "03-pillars" ? "Gate" : "Step"
  const steps = scene.content.bullets?.length
    ? scene.content.bullets
    : ["The Right Tool", "Full Control", "Governance First"]

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-2 mb-2">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm md:text-base text-ink-muted mb-5 text-center max-w-4xl mx-auto">
        {scene.content.body}
      </p>
      <div
        className={`grid gap-4 md:gap-5 items-stretch ${
          steps.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
        }`}
      >
        {steps.map((s, i) => {
          const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length] || Wrench
          const { title, detail } = splitStep(s)
          return (
            <div
              key={s}
              className="bg-surface border-2 border-accent/80 rounded-2xl p-5 text-center shadow-sm flex flex-col items-center"
            >
              <div className="flex justify-center mb-2.5">
                <div className="w-11 h-11 rounded-full bg-accent-soft flex items-center justify-center">
                  <Icon size={22} className="text-accent" />
                </div>
              </div>
              <div className="text-accent font-bold text-[10px] mb-1 uppercase tracking-widest">
                {labelPrefix} {i + 1}
              </div>
              <div className="text-base md:text-lg font-bold text-navy leading-snug mb-1.5">
                {title}
              </div>
              {detail ? (
                <p className="text-xs md:text-sm text-ink-muted leading-relaxed">{detail}</p>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
