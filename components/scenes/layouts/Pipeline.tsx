"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Wrench, SlidersHorizontal, ShieldCheck } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"

const PILLAR_ICONS = [Wrench, SlidersHorizontal, ShieldCheck]

export function Pipeline({ scene }: { scene: z.infer<typeof SceneSchema> }) {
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
      <p className="text-sm md:text-base text-ink-muted mb-5 text-center">{scene.content.body}</p>
      <div
        className={`grid gap-6 ${
          steps.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
        }`}
      >
        {steps.map((s, i) => {
          const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length] || Wrench
          return (
            <div
              key={s}
              className="bg-surface border-2 border-accent rounded-xl p-4 text-center shadow-sm"
            >
              <div className="flex justify-center mb-2">
                <div className="w-11 h-11 rounded-full bg-accent-soft flex items-center justify-center">
                  <Icon size={22} className="text-accent" />
                </div>
              </div>
              <div className="text-accent font-bold text-[10px] mb-1 uppercase tracking-wider">
                Step {i + 1}
              </div>
              <div className="text-sm md:text-base font-bold text-navy leading-snug">{s}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
