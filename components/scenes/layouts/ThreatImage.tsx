"use client"

import * as React from "react"
import Image from "next/image"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import lab from "@/content/labs/threat-image.json"
import { Copy, ImagePlus, ArrowRight } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

type Tab = "utility" | "trump"

export function ThreatImage({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const [tab, setTab] = React.useState<Tab>("utility")
  const [copied, setCopied] = React.useState(false)
  const tools = toolsData as Array<{ id: string; name: string; url: string; category: string }>
  const demo = tab === "utility" ? lab.utility : lab.trumpStill

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(demo.prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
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

      <div className="flex gap-2 mb-2">
        <Button
          variant={tab === "utility" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setTab("utility")}
        >
          <ImagePlus size={14} /> {lab.utility.tabLabel}
        </Button>
        <Button
          variant={tab === "trump" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setTab("trump")}
        >
          {lab.trumpStill.tabLabel}
        </Button>
      </div>

      <PresenterCue className="mb-2" title="Image">
        Prompt on the left. Picture on the right.
      </PresenterCue>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm accent-border-left flex flex-col">
          <h3 className="text-lg font-bold text-navy mb-0.5">{demo.title}</h3>
          <p className="text-xs text-ink-muted mb-2">{demo.subtitle}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mb-1">
            Prompt
          </p>
          <p className="font-mono text-[11px] bg-surface-muted p-3 rounded-lg text-ink border border-line mb-3 leading-snug line-clamp-6">
            {demo.prompt}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            <Button onClick={copyPrompt} className="!py-1.5 !text-xs">
              <Copy size={12} />
              {copied ? "Copied" : "Copy prompt"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(demo.prompt, "gemini", tools)}
            >
              Open Gemini
            </Button>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-4 border border-line flex flex-col shadow-sm">
          <div className="relative w-full aspect-[16/10] max-h-[240px] rounded-lg overflow-hidden border border-line bg-surface-muted mb-3">
            <Image
              src={demo.imagePath}
              alt={demo.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div className="rounded-lg border border-line bg-surface-muted/70 px-2 py-1.5 text-xs font-semibold text-navy text-center">
              Looks real
            </div>
            <div className="rounded-lg border border-accent/40 bg-accent/5 px-2 py-1.5 text-xs font-semibold text-navy text-center">
              Made with AI
            </div>
          </div>
          <p className="text-sm text-ink flex items-start gap-2">
            <ArrowRight size={14} className="text-accent shrink-0 mt-0.5" />
            {isTrainees && tab === "utility"
              ? "Would you certify a JMR billing milestone from a forwarded photo without GPS/EXIF metadata and physical witness logs?"
              : demo.teach}
          </p>
        </div>
      </div>
    </div>
  )
}
