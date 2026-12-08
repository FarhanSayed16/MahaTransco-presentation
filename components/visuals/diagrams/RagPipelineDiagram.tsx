"use client"

import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  FileUp,
  Scissors,
  Database,
  Search,
  Sparkles,
  BookMarked,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_PIPE = [
  { icon: FileUp, label: "Upload", hint: "Policy PDF" },
  { icon: Scissors, label: "Chunk", hint: "Split text" },
  { icon: Database, label: "Index", hint: "Searchable" },
  { icon: Search, label: "Retrieve", hint: "Relevant bits" },
  { icon: Sparkles, label: "Generate", hint: "Draft answer" },
  { icon: BookMarked, label: "Cite", hint: "Page refs" },
]

const TRAINEE_PIPE = [
  { icon: FileUp, label: "Upload", hint: "Public IS / CEA / NIT PDF" },
  { icon: Scissors, label: "Chunk", hint: "Clause-safe split" },
  { icon: Database, label: "Index", hint: "Vector store" },
  { icon: Search, label: "Retrieve", hint: "Top clauses" },
  { icon: Sparkles, label: "Synthesize", hint: "Bounded answer" },
  { icon: BookMarked, label: "Cite", hint: "Clause + page" },
]

export function RagPipelineDiagram({
  onOpenTool,
  compact = false,
}: {
  onOpenTool?: () => void
  compact?: boolean
}) {
  const reduce = useReducedMotion()
  const { deck } = useDeck()
  const PIPE = deck === "trainees" ? TRAINEE_PIPE : OFFICER_PIPE
  const [step, setStep] = React.useState(0)

  React.useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setStep((s) => (s + 1) % PIPE.length), 1800)
    return () => clearInterval(id)
  }, [reduce, PIPE.length])

  return (
    <div className="w-full">
      <div className={`flex flex-wrap items-center justify-center gap-1.5 ${compact ? "mb-2.5" : "mb-6"}`}>
        {PIPE.map((p, i) => (
          <React.Fragment key={p.label}>
            <motion.button
              type="button"
              onClick={() => setStep(i)}
              className={`flex flex-col items-center gap-1 min-w-[68px] ${compact ? "p-1.5" : "p-2"} rounded-xl transition-colors ${
                i === step ? "bg-accent-soft" : "hover:bg-surface-muted"
              }`}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : i * 0.05 }}
            >
              <div
                className={`${compact ? "w-10 h-10 rounded-xl" : "w-12 h-12 rounded-2xl"} flex items-center justify-center border shadow-sm ${
                  i === step
                    ? "bg-accent text-white border-accent"
                    : i < step
                      ? "bg-good/10 text-good border-good/30"
                      : "bg-surface text-navy border-line"
                }`}
              >
                <p.icon size={compact ? 18 : 22} />
              </div>
              <span className="text-[11px] font-bold text-navy leading-tight">{p.label}</span>
              <span className="text-[10px] text-ink-muted leading-tight">{p.hint}</span>
            </motion.button>
            {i < PIPE.length - 1 && (
              <ArrowRight size={14} className="text-ink-muted hidden md:block shrink-0 -mt-5" />
            )}
          </React.Fragment>
        ))}
      </div>
      <div
        className={`bg-surface border border-line rounded-xl accent-border-left ${
          compact
            ? "px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-left"
            : "p-5 text-center"
        }`}
      >
        <p className={compact ? "text-xs md:text-sm text-ink" : "text-base text-ink mb-3"}>
          <strong className="text-navy">
            Step {step + 1} — {PIPE[step].label}:
          </strong>{" "}
          {PIPE[step].hint}. Ground answers strictly in <em>your</em> uploaded PDFs.
        </p>
        {!compact && onOpenTool && (
          <div className="mb-2">
            <Button onClick={onOpenTool}>Open NotebookLM</Button>
          </div>
        )}
        <p className={`text-xs text-warn font-semibold ${compact ? "shrink-0" : ""}`}>
          {deck === "trainees"
            ? "Public / approved PDFs only — never Single Line Diagrams (SLDs), relay settings, or unpublished bids."
            : "Public / sample PDFs only — never confidential files."}
        </p>
      </div>
    </div>
  )
}
