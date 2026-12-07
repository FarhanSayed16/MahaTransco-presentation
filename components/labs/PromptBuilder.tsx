"use client"

import { useState, useEffect } from "react"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import officerScenarios from "@/content/decks/officers/labs/enterprise-scenarios.json"
import traineeScenarios from "@/content/decks/trainees/labs/enterprise-scenarios.json"
import { Button } from "@/components/ui/Button"
import { useDeck } from "@/lib/deck/DeckContext"

type Scenario = {
  id: string
  title: string
  role: string
  context: string
  task: string
  constraints: string
  format: string
}

export function PromptBuilder() {
  const { deck } = useDeck()
  const scenarios = (deck === "trainees" ? traineeScenarios : officerScenarios) as Scenario[]
  const [role, setRole] = useState("")
  const [context, setContext] = useState("")
  const [task, setTask] = useState("")
  const [constraints, setConstraints] = useState("")
  const [format, setFormat] = useState("")

  const loadScenario = (s: Scenario) => {
    setRole(s.role)
    setContext(s.context)
    setTask(s.task)
    setConstraints(s.constraints)
    setFormat(s.format)
  }

  useEffect(() => {
    if (scenarios[0]) loadScenario(scenarios[0])
    // Reload when deck changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck])

  const assembledPrompt = [
    role ? `[ROLE]\n${role}` : "",
    context ? `[CONTEXT]\n${context}` : "",
    task ? `[TASK]\n${task}` : "",
    constraints ? `[RULES]\n${constraints}` : "",
    format ? `[FORMAT]\n${format}` : "",
  ]
    .filter(Boolean)
    .join("\n\n")

  return (
    <div className="flex flex-col gap-2 w-full max-w-7xl text-left">
      <p className="text-xs text-ink-muted">
        Pattern: <strong className="text-navy">Role · Context · Task · Rules · Format</strong>
      </p>
      <div className="flex flex-wrap gap-1.5">
        {scenarios.map((s) => (
          <Button
            key={s.id}
            variant="secondary"
            className="!py-1 !text-[11px]"
            onClick={() => loadScenario(s)}
          >
            {s.title}
          </Button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-3 w-full">
        <div className="flex flex-col gap-1.5">
          {(
            [
              ["ROLE", role, setRole],
              ["CONTEXT", context, setContext],
              ["TASK", task, setTask],
              ["RULES", constraints, setConstraints],
              ["FORMAT", format, setFormat],
            ] as const
          ).map(([label, value, setter]) => (
            <div key={label}>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-navy mb-0.5">
                {label}
              </label>
              <textarea
                className="w-full px-2.5 py-1.5 rounded-lg border border-line bg-surface focus:outline-none focus:border-accent resize-none h-11 shadow-sm text-xs leading-snug"
                value={value}
                onChange={(e) => setter(e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="bg-surface-muted rounded-xl border border-line p-3 flex flex-col">
          <h3 className="font-bold text-navy text-sm mb-2">Preview</h3>
          <div className="font-mono text-[11px] whitespace-pre-wrap mb-3 bg-white p-3 rounded-lg border border-line leading-snug line-clamp-[14] flex-1">
            {assembledPrompt || "Your prompt will appear here."}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className="!py-1.5 !text-xs"
              onClick={async () => {
                await navigator.clipboard.writeText(assembledPrompt)
              }}
            >
              Copy prompt
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs"
              onClick={() => openInTool(assembledPrompt, "chatgpt", toolsData as any)}
            >
              Open ChatGPT
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
