"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import {
  Database,
  Warehouse,
  Workflow,
  BarChart3,
  Sparkles,
  ChevronRight,
} from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_STEPS = [
  {
    id: "onelake",
    title: "OneLake",
    body: "One place for trusted organisation data.",
    icon: Database,
  },
  {
    id: "store",
    title: "Lakehouse / Warehouse",
    body: "Organise data so reports can trust it.",
    icon: Warehouse,
  },
  {
    id: "pipelines",
    title: "Pipelines",
    body: "Move and refresh data on a schedule.",
    icon: Workflow,
  },
  {
    id: "powerbi",
    title: "Power BI",
    body: "Show KPIs and trends for leaders.",
    icon: BarChart3,
  },
  {
    id: "copilot",
    title: "Copilot",
    body: "Ask plain questions of trusted data — when enabled.",
    icon: Sparkles,
  },
]

const TRAINEE_STEPS = [
  {
    id: "onelake",
    title: "OneLake",
    body: "Single enterprise data lake connecting SAP, package logs, and asset registers.",
    icon: Database,
  },
  {
    id: "store",
    title: "Lakehouse / Warehouse",
    body: "Cleansed, schema-enforced Civil, Electrical & Testing tables — zero VLOOKUP chaos.",
    icon: Warehouse,
  },
  {
    id: "pipelines",
    title: "Dataflows / Pipelines",
    body: "Automated scheduled refresh from site sheets and enterprise feeds.",
    icon: Workflow,
  },
  {
    id: "powerbi",
    title: "Power BI Semantic Model",
    body: "Certified KPI dashboards tracking circle delays, snags, and tripping metrics.",
    icon: BarChart3,
  },
  {
    id: "copilot",
    title: "Copilot in Fabric",
    body: "Query certified models in natural language or generate DAX/SQL — respecting workspace ACLs.",
    icon: Sparkles,
  },
]

export function FabricArchitecture({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const STEPS = isTrainees ? TRAINEE_STEPS : OFFICER_STEPS
  const [step, setStep] = React.useState(0)
  const tools = toolsData as Array<{ id: string; name: string; url: string; category: string }>
  const active = STEPS[step]
  const Icon = active.icon

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Fabric">
        Click each layer left to right.
      </PresenterCue>

      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <button
              type="button"
              onClick={() => setStep(i)}
              className={`rounded-full px-2.5 py-1.5 text-[11px] font-bold border ${
                i === step
                  ? "bg-accent text-white border-accent"
                  : i < step
                    ? "bg-accent/15 text-navy border-accent/40"
                    : "bg-surface text-ink-muted border-line"
              }`}
            >
              {s.title}
            </button>
            {i < STEPS.length - 1 && (
              <ChevronRight size={14} className="text-ink-muted hidden sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm accent-border-left">
          <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-2">
            <Icon size={22} className="text-accent" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-0.5">
            Step {step + 1} of {STEPS.length}
          </p>
          <h3 className="text-xl font-bold text-navy mb-1">{active.title}</h3>
          <p className="text-sm text-ink">{active.body}</p>
        </div>

        <div className="bg-surface border border-line rounded-xl p-4 shadow-sm flex flex-col justify-center gap-2">
          <p className="text-base font-semibold text-navy">
            {isTrainees
              ? "Standardised site inputs -> Lakehouse -> Power BI -> Copilot queries."
              : "Trusted data → clean tables → dashboards → ask in plain words."}
          </p>
          <p className="text-xs text-ink-muted">
            {isTrainees
              ? "Excel handles single-package checks; your MahaTransco Fabric workspace scales governed analytics across circles."
              : "Excel is for quick samples. Fabric is for shared, governed organisation data."}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool("", "fabric", tools)}
            >
              Open Fabric
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool("", "powerbi", tools)}
            >
              Open Power BI
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
