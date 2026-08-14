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

type DemoKey = "presenter" | "trump"

export function VideoShock({ scene }: { scene: z.infer<typeof SceneSchema> }) {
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
    <div className="flex flex-col h-full w-full max-w-7xl pt-6 pb-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
          <Video size={24} className="text-accent" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Live demonstration</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-navy leading-tight">
            {scene.content.headline || "From a photograph to a talking video"}
          </h2>
        </div>
      </div>

      <p className="text-lg text-ink-muted max-w-4xl mb-5">
        {scene.content.body ||
          "Watch how a single photograph and a short script become a convincing talking video."}
      </p>

      <div className="flex gap-2 mb-4">
        <Button
          variant={active === "presenter" ? "primary" : "secondary"}
          onClick={() => setActive("presenter")}
        >
          <User size={16} /> {lab.presenter.tabLabel}
        </Button>
        <Button
          variant={active === "trump" ? "primary" : "secondary"}
          onClick={() => setActive("trump")}
        >
          <Landmark size={16} /> {lab.trump.tabLabel}
        </Button>
      </div>

      <PresenterCue className="mb-4" title={active === "presenter" ? "Demo A — live" : "Demo B — public figure"}>
        {active === "presenter" ? (
          <span>
            Copy short script → Open HeyGen → upload <strong>your</strong> photo → generate → fullscreen. If
            tools fail and an MP4 is saved, play it on the right.
          </span>
        ) : (
          <span>
            Trump talking video is ready on the right — play full-screen for the room. Live HeyGen only if needed.
          </span>
        )}
      </PresenterCue>

      <div className="grid md:grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="bg-surface border border-line rounded-2xl p-6 flex flex-col shadow-sm accent-border-left">
          <h3 className="text-xl font-bold text-navy mb-1">{demo.title}</h3>
          <p className="text-sm text-ink-muted mb-4">{demo.subtitle}</p>

          <PresenterCue className="mb-3" title="Script box">
            Copy this exact short script (under 15s). Do not add lines — HeyGen free plans reject longer audio.
          </PresenterCue>

          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">
            Script · {demo.durationLabel}
          </p>
          <p className="text-base text-ink leading-relaxed flex-1 whitespace-pre-wrap bg-surface-muted rounded-xl p-4 border border-line mb-4">
            {demo.spokenScript}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button onClick={copyScript} aria-label="Copy script">
              <Copy size={14} />
              {copied ? "Copied" : "Copy script"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => openInTool(demo.spokenScript, "heygen", tools)}
            >
              Open HeyGen
            </Button>
            <Button
              variant="secondary"
              onClick={() => openInTool(demo.spokenScript, "runway", tools)}
            >
              Open Runway
            </Button>
          </div>
          <PresenterCue className="mt-3" title="Buttons">
            HeyGen first (Photo / Instant Avatar). Runway as backup. Script is copied to clipboard when you open a tool.
          </PresenterCue>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-6 flex flex-col shadow-sm min-h-[280px]">
          {backupOk ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <Play size={18} className="text-accent" />
                <h3 className="text-lg font-bold text-navy">Play for the room</h3>
              </div>
              <PresenterCue className="mb-3" title="Backup ready">
                File found — play this full-screen for the room. Fastest reliable path when live generation fails.
              </PresenterCue>
              <video
                key={demo.backupPath}
                controls
                className="w-full flex-1 rounded-xl border border-line bg-navy/90 object-contain min-h-[200px]"
                src={demo.backupPath}
              >
                <track kind="captions" />
              </video>
            </>
          ) : (
            <div className="flex flex-1 flex-col justify-center gap-4">
              <h3 className="text-lg font-bold text-navy">What the room should see</h3>
              <PresenterCue title="No MP4 on this laptop yet">
                Day before: export HeyGen clip to{" "}
                <span className="font-mono text-xs">{demo.backupPath}</span> then refresh. Until then,
                generate live and mirror the tool window.
              </PresenterCue>
              <ol className="space-y-3 text-base text-ink">
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/15 text-accent text-sm font-bold flex items-center justify-center">
                    1
                  </span>
                  <span>Open the avatar tool and upload the photograph.</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/15 text-accent text-sm font-bold flex items-center justify-center">
                    2
                  </span>
                  <span>Paste the script. Generate the short talking clip.</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/15 text-accent text-sm font-bold flex items-center justify-center">
                    3
                  </span>
                  <span>Play it full-screen. Then ask: would you have trusted this?</span>
                </li>
              </ol>
              <p className="text-sm text-ink-muted border-t border-line pt-4 mt-2">
                {lab.closingLine}
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs font-semibold uppercase tracking-widest text-ink-muted">
        {lab.disclosure}
      </p>
    </div>
  )
}
