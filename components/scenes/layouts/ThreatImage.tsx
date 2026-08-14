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

type Tab = "utility" | "trump"

export function ThreatImage({ scene }: { scene: z.infer<typeof SceneSchema> }) {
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
    <div className="flex flex-col h-full w-full max-w-7xl pt-6">
      <div className="flex items-center gap-3 mb-2">
        <SceneIconBadge sceneId={scene.id} />
        <h2 className="text-3xl md:text-4xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-lg text-ink-muted mb-4 max-w-4xl">{scene.content.body}</p>

      <div className="flex gap-2 mb-4">
        <Button variant={tab === "utility" ? "primary" : "secondary"} onClick={() => setTab("utility")}>
          <ImagePlus size={16} /> {lab.utility.tabLabel}
        </Button>
        <Button variant={tab === "trump" ? "primary" : "secondary"} onClick={() => setTab("trump")}>
          {lab.trumpStill.tabLabel}
        </Button>
      </div>

      <PresenterCue className="mb-4" title={tab === "utility" ? "Field scene" : "Training still"}>
        {tab === "utility" ? (
          <span>Show the image on the right. Optional: copy prompt and regenerate live.</span>
        ) : (
          <span>Show the podium still on the right. Next slide plays the Trump talking video.</span>
        )}
      </PresenterCue>

      <div className="grid md:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Left — prompt only */}
        <div className="bg-surface border border-line rounded-2xl p-6 flex flex-col shadow-sm accent-border-left min-h-0">
          <h3 className="text-xl font-bold text-navy mb-1">{demo.title}</h3>
          <p className="text-sm text-ink-muted mb-4">{demo.subtitle}</p>
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">Prompt</p>
          <p className="font-mono text-sm bg-surface-muted p-4 rounded-xl flex-1 text-ink border border-line mb-4 leading-relaxed overflow-y-auto whitespace-pre-wrap min-h-[10rem]">
            {demo.prompt}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={copyPrompt}>
              <Copy size={14} />
              {copied ? "Copied" : "Copy prompt"}
            </Button>
            <Button variant="secondary" onClick={() => openInTool(demo.prompt, "gemini", tools)}>
              Open Gemini
            </Button>
            <Button variant="secondary" onClick={() => openInTool(demo.prompt, "chatgpt", tools)}>
              Open ChatGPT
            </Button>
          </div>
        </div>

        {/* Right — image */}
        <div className="bg-surface rounded-2xl p-6 border border-line flex flex-col shadow-sm min-h-0">
          <div className="relative w-full flex-1 min-h-[220px] aspect-[16/10] rounded-xl overflow-hidden border border-line bg-surface-muted mb-4">
            <Image
              src={demo.imagePath}
              alt={demo.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
              priority
            />
          </div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="rounded-lg border border-line bg-surface-muted/70 px-3 py-2 text-sm font-semibold text-navy text-center">
              Looks real
            </div>
            <div className="rounded-lg border border-accent/40 bg-accent/5 px-3 py-2 text-sm font-semibold text-navy text-center">
              Made with AI
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ArrowRight size={18} className="text-accent shrink-0 mt-0.5" />
            <p className="text-base text-ink leading-relaxed">{demo.teach}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
