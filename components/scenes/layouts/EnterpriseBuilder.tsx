"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { PromptBuilder } from "@/components/labs/PromptBuilder"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { useDeck } from "@/lib/deck/DeckContext"

export function EnterpriseBuilder({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-left">
          {scene.content.headline}
        </h2>
      </div>
      {scene.content.body ? (
        <p className="text-sm text-ink-muted mb-2.5 max-w-4xl">{scene.content.body}</p>
      ) : null}
      <PromptBuilder key={deck} />
    </div>
  )
}
