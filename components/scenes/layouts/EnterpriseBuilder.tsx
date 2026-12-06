"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { PromptBuilder } from "@/components/labs/PromptBuilder"

export function EnterpriseBuilder({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  return (
    <div className="flex flex-col w-full max-w-7xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-2 w-full text-left">
        {scene.content.headline}
      </h2>
      {scene.content.body ? (
        <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>
      ) : null}
      <PromptBuilder />
    </div>
  )
}
