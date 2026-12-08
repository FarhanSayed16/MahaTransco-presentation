"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import lab from "@/content/labs/video-shock.json"
import { Button } from "@/components/ui/Button"
import { Video, Copy, User, Landmark, Play } from "lucide-react"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

type DemoKey = "presenter" | "trump"

export function VideoShock({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const [active, setActive] = React.useState<DemoKey>("presenter")
  const [copied, setCopied] = React.useState(false)
  const [backupOk, setBackupOk] = React.useState(false)
  const tools = toolsData as Array<{ id: string; name: string; url: string; category: string }>
  const demo = active === "presenter" ? lab.presenter : lab.trump

  React.useEffect(() => {
    let cancelled = false
    fetch(demo.backupPath, { method: "HEAD" })
      .then((r) => {
        if (!cancelled) setBackupOk(r.ok)
      })
      .catch(() => {
        if (!cancelled) setBackupOk(false)
      })
    return () => {
      cancelled = true
    }
  }, [demo.backupPath])

  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(demo.spokenScript)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Video size={20} className="text-accent" />
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-accent">
            Live demo
          </p>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy leading-tight">
            {scene.content.headline}
          </h2>
        </div>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <div className="flex gap-2 mb-2">
        <Button
          variant={active === "presenter" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setActive("presenter")}
        >
          <User size={14} /> {lab.presenter.tabLabel}
        </Button>
        <Button
          variant={active === "trump" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setActive("trump")}
        >
          <Landmark size={14} /> {lab.trump.tabLabel}
        </Button>
      </div>

      <PresenterCue className="mb-2" title={active === "presenter" ? "You" : "Public figure"}>
        {active === "presenter"
          ? "Copy short script → HeyGen → your photo."
          : "Play the ready video on the right."}
      </PresenterCue>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm accent-border-left flex flex-col">
          <h3 className="text-lg font-bold text-navy mb-0.5">{demo.title}</h3>
          <p className="text-xs text-ink-muted mb-2">{demo.subtitle}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mb-1">
            Script · {demo.durationLabel}
          </p>
          <p className="text-sm text-ink leading-snug flex-1 bg-surface-muted rounded-lg p-3 border border-line mb-3">
            {demo.spokenScript}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={copyScript} className="!py-1.5 !text-xs">
              <Copy size={12} />
              {copied ? "Copied" : "Copy script"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(demo.spokenScript, "heygen", tools)}
            >
              Open HeyGen
            </Button>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm flex flex-col">
          {backupOk ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <Play size={16} className="text-accent" />
                <h3 className="text-sm font-bold text-navy">Play for the room</h3>
              </div>
              <video
                key={demo.backupPath}
                controls
                className="w-full rounded-lg border border-line bg-navy/90 max-h-[220px] object-contain"
                src={demo.backupPath}
              >
                <track kind="captions" />
              </video>
            </>
          ) : (
            <div className="flex flex-1 flex-col justify-center gap-2">
              <h3 className="text-sm font-bold text-navy">What to do</h3>
              <ol className="space-y-1.5 text-sm text-ink">
                <li>1. Upload the photo in HeyGen</li>
                <li>2. Paste the short script</li>
                <li>3. Play full-screen for the room</li>
              </ol>
              <p className="text-xs text-ink-muted border-t border-line pt-2 mt-1">
                {deck === "trainees"
                  ? "Never bypass PTW, switching, or vendor ERP controls based on a video or voice clip — verify out-of-band."
                  : lab.closingLine}
              </p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
        {lab.disclosure}
      </p>
    </div>
  )
}
