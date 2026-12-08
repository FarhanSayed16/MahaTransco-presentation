"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerDrills from "@/content/labs/deepfake-drills.json"
import traineeDrills from "@/content/decks/trainees/labs/deepfake-drills.json"
import { Pause, Radio, ScanEye, Search, ShieldCheck, Megaphone } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import type { LucideIcon } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

type Drill = { step: string; desc: string }

const ICONS: Record<string, LucideIcon> = {
  PAUSE: Pause,
  SOURCE: Radio,
  INSPECT: ScanEye,
  SEARCH: Search,
  VERIFY: ShieldCheck,
  ESCALATE: Megaphone,
}

const COLORS = [
  "bg-red-100 text-red-600 border-red-300",
  "bg-orange-100 text-orange-600 border-orange-300",
  "bg-amber-100 text-amber-600 border-amber-300",
  "bg-blue-100 text-blue-600 border-blue-300",
  "bg-green-100 text-green-600 border-green-300",
  "bg-teal-100 text-teal-700 border-teal-300",
]

export function DeepfakeDrill({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const drills = (deck === "trainees" ? traineeDrills : officerDrills) as Drill[]
  const [activeStep, setActiveStep] = React.useState(0)
  const active = drills[activeStep]
  const ActiveIcon = ICONS[active.step] || ShieldCheck

  return (
    <div className="flex flex-col w-full max-w-6xl items-center">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2 text-center max-w-3xl">{scene.content.body}</p>

      <PresenterCue className="mb-3 max-w-3xl w-full" title="Drill">
        Click each step. ~20 seconds each.
      </PresenterCue>

      <div className="flex items-center justify-center gap-0 mb-3 w-full max-w-5xl flex-wrap">
        {drills.map((step, i) => {
          const Icon = ICONS[step.step] || ShieldCheck
          const color = COLORS[i] || COLORS[0]
          return (
            <React.Fragment key={step.step}>
              <button
                type="button"
                onClick={() => setActiveStep(i)}
                className={`flex flex-col items-center gap-1 cursor-pointer transition-transform px-1 ${
                  activeStep === i ? "scale-105" : "opacity-55 hover:opacity-100"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full border-2 ${color} flex items-center justify-center shadow-sm ${
                    activeStep === i ? "ring-2 ring-offset-1 ring-accent/30" : ""
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span className="text-[10px] font-bold text-navy">{step.step}</span>
              </button>
              {i < drills.length - 1 && (
                <div
                  className={`hidden sm:block w-5 md:w-8 h-0.5 mx-0.5 ${
                    i < activeStep ? "bg-accent" : "bg-line"
                  }`}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>

      <div className="bg-surface rounded-xl border border-line p-4 w-full max-w-2xl shadow-sm accent-border-left">
        <div className="flex items-center gap-2 mb-2">
          <ActiveIcon size={22} className="text-accent" />
          <h3 className="text-lg font-bold text-navy">{active.step}</h3>
          <span className="ml-auto text-[10px] text-ink-muted font-semibold">
            {activeStep + 1}/{drills.length}
          </span>
        </div>
        <div className="text-sm text-ink space-y-1">
          <ReactMarkdown
            components={{
              ul: ({ children }) => <ul className="list-disc space-y-0.5 pl-4">{children}</ul>,
              li: ({ children }) => <li className="leading-snug">{children}</li>,
              p: ({ children }) => <p className="leading-snug">{children}</p>,
            }}
          >
            {active.desc}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
