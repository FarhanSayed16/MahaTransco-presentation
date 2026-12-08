"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerLab from "@/content/labs/data-analytics-sample.json"
import traineeLab from "@/content/decks/trainees/labs/data-analytics-sample.json"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { ArrowRight } from "lucide-react"
import { useDeck } from "@/lib/deck/DeckContext"

export function DataFindings({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const lab = deck === "trainees" ? traineeLab : officerLab
  const [active, setActive] = React.useState(0)
  const finding = lab.findings[active] ?? lab.findings[0]

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Findings">
        Click each finding. End on the KPI tiles.
      </PresenterCue>

      <div className="grid grid-cols-4 gap-2 mb-3">
        {lab.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-line bg-surface px-2 py-2.5 text-center shadow-sm accent-border-left"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-ink-muted leading-tight">
              {kpi.label}
            </p>
            <p className="text-xl font-display font-bold text-navy mt-0.5">{kpi.value}</p>
            <p className="text-[10px] text-accent font-semibold">{kpi.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-3 items-stretch">
        <div className="flex flex-col gap-1.5">
          {lab.findings.map((f, i) => (
            <button
              key={f.title}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-xl border px-3 py-2 text-left ${
                i === active
                  ? "border-accent bg-accent/10"
                  : "border-line bg-surface hover:border-accent/40"
              }`}
            >
              <p className="text-[9px] font-bold uppercase tracking-widest text-accent">
                Finding {i + 1}
              </p>
              <p className="text-sm font-bold text-navy">{f.title}</p>
            </button>
          ))}
        </div>

        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm flex flex-col justify-center min-h-full">
          <h3 className="text-xl font-bold text-navy mb-2">{finding.title}</h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mb-0.5">
            Evidence
          </p>
          <p className="text-sm text-ink mb-3">{finding.evidence}</p>
          <div className="flex items-start gap-2 border-t border-line pt-3">
            <ArrowRight size={16} className="text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-0.5">
                Action
              </p>
              <p className="text-sm text-ink">{finding.action}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
