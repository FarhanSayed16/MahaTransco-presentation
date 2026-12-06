"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { ArrowRight, Copy, Check } from "lucide-react"
import { RagPipelineDiagram } from "@/components/visuals/diagrams/RagPipelineDiagram"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import notebookPrompts from "@/content/labs/notebooklm-prompts.json"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"

type PackPrompt = { id: string; label: string; prompt: string }

export function RagExplainer({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const prompts = notebookPrompts as PackPrompt[]
  const [active, setActive] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const current = prompts[active]

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(current.prompt)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex flex-col w-full max-w-6xl items-center">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-3 text-center max-w-3xl">{scene.content.body}</p>

      <RagPipelineDiagram
        onOpenTool={() => window.open("https://notebooklm.google.com/", "_blank")}
      />

      <div className="w-full max-w-4xl mt-3 bg-surface border border-line rounded-xl p-3 shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
          NotebookLM — public PDFs only
        </p>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {prompts.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                i === active ? "bg-accent text-white border-accent" : "bg-surface-muted border-line text-ink"
              }`}
            >
              {i + 1}. {p.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs bg-surface-muted p-2.5 rounded-lg border border-line mb-2 leading-snug line-clamp-3">
          {current.prompt}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button className="!py-1.5 !text-xs" onClick={copyPrompt}>
            {copied ? <Check size={12} className="mr-1 inline" /> : <Copy size={12} className="mr-1 inline" />}
            {copied ? "Copied" : "Copy prompt"}
          </Button>
          <Button
            variant="secondary"
            className="!py-1.5 !text-xs"
            onClick={() => openInTool(current.prompt, "notebooklm", toolsData as any)}
          >
            Open NotebookLM
          </Button>
        </div>
      </div>

      {scene.content.bullets && (
        <div className="bg-surface rounded-xl border border-line p-3 w-full max-w-3xl shadow-sm accent-border-left mt-2">
          <ul className="space-y-1 text-sm text-ink">
            {scene.content.bullets.slice(0, 3).map((b) => (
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
