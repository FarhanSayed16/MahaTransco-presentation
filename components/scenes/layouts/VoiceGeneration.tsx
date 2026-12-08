"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_SCRIPT =
  "Namaskar. Planned maintenance may affect electricity supply in selected areas tonight. Please rely only on official channels for updates. Thank you."

const TRAINEE_SCRIPT =
  "Safety briefing for all site teams: No entry into 220 kV Bay-3 without a signed Permit-to-Work and verified earth switch closure. This audio reminder was generated with AI."

export function VoiceGeneration({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const SCRIPT = isTrainees ? TRAINEE_SCRIPT : OFFICER_SCRIPT

  return (
    <div className="flex flex-col w-full max-w-5xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
        {scene.content.headline}
      </h2>
      <p className="text-sm text-ink-muted mb-3">{scene.content.body}</p>
      <div className="bg-surface border border-line rounded-xl p-4 flex flex-col gap-3 shadow-sm accent-border-left">
        <p className="font-mono text-sm bg-surface-muted p-3 rounded-lg border border-line leading-snug">
          {SCRIPT}
        </p>
        <div className="flex flex-wrap gap-2 items-center">
          <Button
            className="!py-1.5 !text-xs"
            onClick={() => openInTool(SCRIPT, "elevenlabs", toolsData as Array<{ id: string; name: string; url: string; category?: string }>)}
          >
            Open ElevenLabs
          </Button>
          <span className="text-[11px] font-bold uppercase tracking-widest text-warn px-2.5 py-1 border border-warn rounded-md bg-warn/10">
            {isTrainees
              ? "Label AI audio — never execute PTW/switching from voice notes"
              : "Always say if the voice is AI-made"}
          </span>
        </div>
      </div>
    </div>
  )
}
