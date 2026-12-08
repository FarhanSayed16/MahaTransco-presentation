"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { ImagePlus, Eye, ArrowRight } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_IMAGE_PROMPT =
  "Create a realistic documentary-style photo of a flood-relief staging area in rural Maharashtra. Officers and NDRF staff near boats and supply crates, overcast monsoon light, muted colours, no readable faces of real officials, no logos, no watermarks, no readable plates."

const TRAINEE_IMAGE_PROMPT =
  "Create a clean instructional safety poster for a 220 kV outdoor switchyard: technician wearing insulated gloves, arc-flash helmet, high-vis vest behind red Lockout-Tagout (LOTO) barrier cones near circuit breaker bay. Clear lighting, no real faces, no company logos."

export function ImageGeneration({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const IMAGE_PROMPT = isTrainees ? TRAINEE_IMAGE_PROMPT : OFFICER_IMAGE_PROMPT
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(IMAGE_PROMPT)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>
      <PresenterCue className="mb-2" title="Image">
        Copy → Gemini → generate once → ask if it looks real.
      </PresenterCue>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-4 flex flex-col shadow-sm accent-border-left">
          <h3 className="text-base font-bold text-navy mb-2">Image prompt</h3>
          <p className="font-mono text-xs bg-surface-muted p-3 rounded-lg text-ink leading-snug line-clamp-6 mb-3">
            {IMAGE_PROMPT}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-auto">
            <Button className="!py-1.5 !text-xs" onClick={handleCopy}>
              {copied ? "Copied" : "Copy prompt"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(IMAGE_PROMPT, "gemini", toolsData as any)}
            >
              Open Gemini
            </Button>
          </div>
        </div>
        <div className="bg-surface rounded-xl p-4 border border-line flex flex-col justify-center shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Eye size={16} className="text-accent" />
            <h3 className="text-base font-bold text-navy">Tell the room</h3>
          </div>
          <ul className="space-y-2 text-sm text-ink">
            {isTrainees ? (
              <>
                <li className="flex items-start gap-2">
                  <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Good for PPE / LOTO safety visuals &amp; toolbox talk slides</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Never trust image AI for SLDs, rebar spacing, or CAD details</span>
                </li>
                <li className="flex items-start gap-2">
                  <ImagePlus size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Same generator can fake DPR progress or defect photos — demand EXIF/witness proof</span>
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start gap-2">
                  <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Ask: “Would you trust this as a real photo?”</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Good for first-draft visuals — not final official art</span>
                </li>
                <li className="flex items-start gap-2">
                  <ImagePlus size={14} className="text-accent shrink-0 mt-0.5" />
                  <span>Same tool can be misused — check before you trust</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
