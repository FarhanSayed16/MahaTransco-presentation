"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import lab from "@/content/labs/data-analytics-sample.json"
import { Button } from "@/components/ui/Button"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import { Copy, Table2 } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { PresenterCue } from "@/components/presenter/PresenterCue"

/** March-only rows — keeps the table short on the projector */
const MARCH_ROWS = lab.rows.filter((r) => r.Month === "Mar")

export function DataAnalyticsLab({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const [qId, setQId] = React.useState(lab.questions[0]?.id ?? "q1")
  const [copied, setCopied] = React.useState(false)
  const tools = toolsData as Array<{ id: string; name: string; url: string; category: string }>

  const question = lab.questions.find((q) => q.id === qId) ?? lab.questions[0]
  const chart = lab.charts[question.chart as keyof typeof lab.charts]
  const maxBar = Math.max(...chart.bars.map((b) => b.value), 1)

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(lab.excelPrompt)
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
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy leading-tight">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <PresenterCue className="mb-2" title="Lab">
        Click a question. Show the chart. Copy the Excel prompt only if you will demo live.
      </PresenterCue>

      <div className="grid lg:grid-cols-2 gap-3">
        <div className="bg-surface border border-line rounded-xl p-3 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mb-2 flex items-center gap-1.5">
            <Table2 size={12} /> Sample — March only (training data)
          </p>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-line">
                {["Circle", "OutageHours", "Incidents", "RestoredSameDayPct"].map((c) => (
                  <th key={c} className="py-1.5 pr-2 font-bold text-navy text-[10px] uppercase">
                    {c === "RestoredSameDayPct" ? "Restored %" : c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MARCH_ROWS.map((row) => (
                <tr key={row.Circle} className="border-b border-line/50">
                  <td className="py-1.5 pr-2 text-sm font-semibold text-navy">{row.Circle}</td>
                  <td className="py-1.5 pr-2 text-sm font-mono text-ink">{row.OutageHours}</td>
                  <td className="py-1.5 pr-2 text-sm font-mono text-ink">{row.Incidents}</td>
                  <td className="py-1.5 pr-2 text-sm font-mono text-ink">{row.RestoredSameDayPct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {lab.questions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setQId(q.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border ${
                  q.id === qId
                    ? "bg-accent text-white border-accent"
                    : "bg-surface border-line text-ink hover:border-accent/40"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          <div className="bg-surface border border-line rounded-xl p-3 shadow-sm flex-1">
            <p className="text-xs font-bold text-navy mb-2">{chart.title}</p>
            <div className="space-y-2">
              {chart.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="font-semibold text-navy">{bar.label}</span>
                    <span className="font-mono text-ink-muted">{bar.value}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-surface-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-500"
                      style={{ width: `${(bar.value / maxBar) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-sm text-ink leading-snug border-t border-line pt-2">
              {question.answer}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={copyPrompt} className="!py-1.5 !text-xs">
              <Copy size={12} />
              {copied ? "Copied" : "Copy Excel prompt"}
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(lab.excelPrompt, "excel", tools)}
            >
              Open Excel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
