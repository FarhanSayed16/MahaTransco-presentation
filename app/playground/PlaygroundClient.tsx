"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { PlaygroundCard } from "./PlaygroundCard"
import { z } from "zod"
import { PromptSchema, ToolSchema } from "@/lib/content/schemas"

type Prompt = z.infer<typeof PromptSchema>
type Tool = z.infer<typeof ToolSchema>

export function PlaygroundClient({
  officerPrompts,
  traineePrompts,
  tools,
}: {
  officerPrompts: Prompt[]
  traineePrompts: Prompt[]
  tools: Tool[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const urlDeck = searchParams?.get("deck") === "trainees" ? "trainees" : "officers"
  const [deckOverride, setDeckOverride] = React.useState<"officers" | "trainees" | null>(null)
  const deck = deckOverride ?? urlDeck

  const prompts = deck === "trainees" ? traineePrompts : officerPrompts

  const categories = React.useMemo(() => {
    const set = new Set(prompts.map((p) => p.category))
    return ["All", ...Array.from(set)]
  }, [prompts])

  const [cat, setCat] = React.useState("All")

  const filtered = cat === "All" ? prompts : prompts.filter((p) => p.category === cat)

  const exportMd = () => {
    const title =
      deck === "trainees"
        ? "# MahaTransco Graduate Engineers (Civil & Electrical) — Prompt Pack"
        : "# The AI Masterclass — Prompt Pack"
    const md = [
      title,
      "",
      ...filtered.map(
        (p) =>
          `## ${p.title}\n\n**Category:** ${p.category} · **Tool:** ${p.toolId}\n\n\`\`\`\n${p.promptText}\n\`\`\`\n`
      ),
    ].join("\n")
    const blob = new Blob([md], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download =
      deck === "trainees" ? "mahatransco-engineer-prompt-pack.md" : "ai-masterclass-prompt-pack.md"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-bg p-8 md:p-12">
      <div className="max-w-7xl mx-auto flex flex-col">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors mb-6 w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Presentation
        </button>

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-navy">
              {deck === "trainees" ? "Engineering Prompt Library" : "Prompt Playground"}
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              {deck === "trainees"
                ? "Civil, Electrical, Excel/Python, Tender RAG & Verification templates for MahaTransco projects"
                : "Administrative officer prompt kit — copy and launch in your approved tool"}
            </p>
          </div>
          <button
            onClick={exportMd}
            className="px-6 py-3 bg-navy text-white rounded-lg font-bold hover:bg-navy/90"
          >
            Export Pack (MD)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => {
              setDeckOverride("trainees")
              setCat("All")
            }}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${
              deck === "trainees"
                ? "bg-navy text-white border-navy"
                : "bg-surface text-ink-muted border-line hover:text-navy"
            }`}
          >
            Young Engineers ({traineePrompts.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setDeckOverride("officers")
              setCat("All")
            }}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${
              deck === "officers"
                ? "bg-navy text-white border-navy"
                : "bg-surface text-ink-muted border-line hover:text-navy"
            }`}
          >
            Senior Officers ({officerPrompts.length})
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-bold ${
                cat === c ? "bg-accent text-white" : "bg-surface-muted text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
          {filtered.map((p) => (
            <PlaygroundCard key={p.id} prompt={p} tools={tools} />
          ))}
        </div>
      </div>
    </div>
  )
}
