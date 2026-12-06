"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import lab from "@/content/labs/copilot-office-map.json"
import {
  FileText,
  Mail,
  MessagesSquare,
  Table2,
  Presentation,
  BarChart3,
  type LucideIcon,
} from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"

const ICONS: Record<string, LucideIcon> = {
  word: FileText,
  outlook: Mail,
  teams: MessagesSquare,
  excel: Table2,
  powerpoint: Presentation,
  powerbi: BarChart3,
}

export function CopilotOfficeMap({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const [activeId, setActiveId] = React.useState(lab.apps[0]?.id ?? "word")
  const active = lab.apps.find((a) => a.id === activeId) ?? lab.apps[0]
  const ActiveIcon = ICONS[active.id] || FileText

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Map">
        Click each app. Pause on Excel and Power BI.
      </PresenterCue>

      <div className="grid md:grid-cols-[0.95fr_1.05fr] gap-3">
        <div className="grid grid-cols-3 gap-2">
          {lab.apps.map((app) => {
            const Icon = ICONS[app.id] || FileText
            const on = app.id === activeId
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveId(app.id)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  on
                    ? "border-accent bg-accent/10 shadow-sm"
                    : "border-line bg-surface hover:border-accent/40"
                }`}
              >
                <Icon size={18} className={on ? "text-accent" : "text-ink-muted"} />
                <p className="mt-1.5 text-sm font-bold text-navy">{app.name}</p>
              </button>
            )
          })}
        </div>

        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm accent-border-left">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <ActiveIcon size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy">{active.name}</h3>
              <p className="text-xs text-ink-muted">{active.example}</p>
            </div>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">Helps with</p>
          <ul className="space-y-1 mb-3">
            {active.helps.slice(0, 3).map((h) => (
              <li key={h} className="text-xs text-ink leading-snug">
                · {h}
              </li>
            ))}
          </ul>

          <p className="text-[10px] font-bold uppercase tracking-widest text-warn mb-1">Avoid</p>
          <ul className="space-y-1">
            {active.avoid.slice(0, 2).map((h) => (
              <li key={h} className="text-xs text-ink-muted leading-snug">
                · {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
