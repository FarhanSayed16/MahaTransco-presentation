"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { useDeck } from "@/lib/deck/DeckContext"

const RULES_OFFICER =
  "You help a District Magistrate. Use clear formal Indian government tone. Turn jargon into action points. Mark unsure facts as [VERIFY]. Never invent numbers."

const RULES_TRAINEE =
  "Act as a senior technical assistant to a MahaTransco Graduate Engineer (Civil/Electrical). Use crisp engineering English and SI units (kV, MPa, mm, MT). Never invent feeder IDs, IS/IEC clause numbers, or BOQ quantities. Separate verified inputs from [VERIFY] gaps, and present deliverables in tables ready for AE/EE review."

export function PersonaLab({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const RULES = deck === "trainees" ? RULES_TRAINEE : RULES_OFFICER
  const [copied, setCopied] = React.useState(false)
  const steps =
    deck === "trainees"
      ? [
          "Open ChatGPT Custom Instructions, Claude Project, or Google AI Studio",
          "Paste the MahaTransco Engineering System Rules on the right",
          "Keep Temperature <= 0.2 for specs/tables -> Save as 'Project Desk'",
        ]
      : [
          "Open Google AI Studio → New Prompt → System Instructions",
          "Paste the Base Rules on the right",
          "Set Temperature to 0.15 → Save as “DM Desk”",
        ]

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
        {scene.content.headline}
      </h2>
      <p className="text-sm text-ink-muted mb-3">{scene.content.body}</p>
      <div className="grid md:grid-cols-2 gap-3">
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li
              key={s}
              className="bg-surface border border-line rounded-xl px-3 py-2.5 flex gap-3 items-start"
            >
              <span className="w-8 h-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="text-sm text-ink pt-1 leading-snug">{s}</span>
            </li>
          ))}
        </ol>
        <div className="bg-surface border border-line rounded-xl p-3 flex flex-col">
          <h3 className="font-bold text-navy text-sm mb-2">Base Rules</h3>
          <p className="font-mono text-xs bg-surface-muted p-3 rounded-lg flex-1 border border-line leading-snug">
            {RULES}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Button
              className="!py-1.5 !text-xs"
              onClick={async () => {
                await navigator.clipboard.writeText(RULES)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
              }}
            >
              {copied ? "Copied" : "Copy rules"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => window.open("https://aistudio.google.com/", "_blank")}
            >
              Open AI Studio
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(RULES, "chatgpt", toolsData as any)}
            >
              Try in ChatGPT
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
