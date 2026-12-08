"use client"

import { useState } from "react"
import { openInTool } from "@/lib/tools/openInTool"
import toolsData from "@/content/tools.json"
import officerScenarios from "@/content/decks/officers/labs/enterprise-scenarios.json"
import traineeScenarios from "@/content/decks/trainees/labs/enterprise-scenarios.json"
import { Button } from "@/components/ui/Button"
import { useDeck } from "@/lib/deck/DeckContext"
import { Check, Copy, ExternalLink } from "lucide-react"

type Scenario = {
  id: string
  title: string
  role: string
  context: string
  task: string
  constraints: string
  format: string
}

type Tool = { id: string; name: string; url: string; category?: string }

export function PromptBuilder() {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const scenarios = (isTrainees ? traineeScenarios : officerScenarios) as Scenario[]
  const tools = toolsData as Tool[]
  const initial = scenarios[0]

  const [activeId, setActiveId] = useState(initial?.id ?? "")
  const [role, setRole] = useState(initial?.role ?? "")
  const [context, setContext] = useState(initial?.context ?? "")
  const [task, setTask] = useState(initial?.task ?? "")
  const [constraints, setConstraints] = useState(initial?.constraints ?? "")
  const [format, setFormat] = useState(initial?.format ?? "")
  const [copied, setCopied] = useState(false)

  const loadScenario = (s: Scenario) => {
    setActiveId(s.id)
    setRole(s.role)
    setContext(s.context)
    setTask(s.task)
    setConstraints(s.constraints)
    setFormat(s.format)
  }

  const sections = [
    { tag: "ROLE", value: role },
    { tag: "CONTEXT", value: context },
    { tag: "TASK", value: task },
    { tag: "RULES", value: constraints },
    { tag: "FORMAT", value: format },
  ].filter((sec) => sec.value.trim().length > 0)

  const assembledPrompt = sections.map((s) => `[${s.tag}]\n${s.value}`).join("\n\n")
  const wordCount = assembledPrompt.trim() ? assembledPrompt.trim().split(/\s+/).length : 0

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const fields = [
    { label: "1. Role", value: role, setter: setRole, height: "h-10" },
    { label: "2. Context", value: context, setter: setContext, height: "h-[74px]" },
    { label: "3. Task", value: task, setter: setTask, height: "h-[52px]" },
    { label: "4. Rules & Guardrails", value: constraints, setter: setConstraints, height: "h-[52px]" },
    { label: "5. Output Format", value: format, setter: setFormat, height: "h-10" },
  ] as const

  return (
    <div className="flex flex-col gap-2.5 w-full max-w-7xl text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {scenarios.map((s) => {
            const active = s.id === activeId
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => loadScenario(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  active
                    ? "bg-navy text-white border-navy shadow-sm"
                    : "bg-surface border-line text-ink hover:border-accent/50"
                }`}
              >
                {s.title}
              </button>
            )
          })}
        </div>
        <span className="text-[11px] font-semibold text-ink-muted bg-surface-muted border border-line px-2.5 py-1 rounded-full">
          5-Block Pattern: <strong className="text-navy">Role · Context · Task · Rules · Format</strong>
        </span>
      </div>

      <div className="grid md:grid-cols-[1.05fr_0.95fr] gap-3.5 w-full items-stretch">
        <div className="flex flex-col gap-1.5">
          {fields.map(({ label, value, setter, height }) => (
            <div key={label} className="flex flex-col">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-accent mb-0.5">
                {label}
              </label>
              <textarea
                className={`w-full px-3 py-1.5 rounded-lg border border-line bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 resize-none ${height} shadow-sm text-xs text-ink leading-snug`}
                value={value}
                onChange={(e) => setter(e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-xl border border-line p-3.5 shadow-sm accent-border-left flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="font-bold text-navy text-sm">Assembled Prompt Preview</h3>
            <span className="text-[10px] font-mono font-semibold text-ink-muted bg-surface-muted border border-line px-2 py-0.5 rounded">
              {wordCount} words
            </span>
          </div>

          <div className="flex-1 bg-surface-muted/70 p-3 rounded-lg border border-line overflow-y-auto max-h-[295px] space-y-2.5 mb-3">
            {sections.length > 0 ? (
              sections.map((s) => (
                <div key={s.tag} className="text-xs leading-snug">
                  <span className="inline-block font-mono text-[10px] font-bold text-accent bg-accent-soft px-1.5 py-0.5 rounded mb-0.5">
                    [{s.tag}]
                  </span>
                  <p className="font-mono text-[11px] text-ink whitespace-pre-wrap">{s.value}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-ink-muted">Your prompt will appear here.</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-auto">
            <Button className="!py-1.5 !text-xs" onClick={handleCopy}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy prompt"}
            </Button>
            {isTrainees && (
              <Button
                variant="secondary"
                className="!py-1.5 !text-xs !bg-white border border-line hover:!border-accent/50"
                onClick={() => openInTool(assembledPrompt, "copilot", tools)}
              >
                Open Copilot <ExternalLink size={12} />
              </Button>
            )}
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs !bg-white border border-line hover:!border-accent/50"
              onClick={() => openInTool(assembledPrompt, "chatgpt", tools)}
            >
              Open ChatGPT <ExternalLink size={12} />
            </Button>
            <Button
              variant="secondary"
              className="!py-1.5 !text-xs !bg-white border border-line hover:!border-accent/50"
              onClick={() => openInTool(assembledPrompt, "claude", tools)}
            >
              Open Claude <ExternalLink size={12} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
