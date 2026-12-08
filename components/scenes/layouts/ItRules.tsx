"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Scale, AlertTriangle, Clock, Tag, Shield } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import ReactMarkdown from "react-markdown"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_HIGHLIGHTS = [
  { icon: Tag, title: "Keep the label", text: "Synthetic / AI media must stay labelled" },
  { icon: Clock, title: "Act fast", text: "Harmful deepfakes need quick takedown steps" },
  { icon: Shield, title: "Human check", text: "Sensitive work always needs officer judgment" },
]

const TRAINEE_HIGHLIGHTS = [
  { icon: Shield, title: "CEA Cyber Security", text: "Central Electricity Authority rules: SLDs & SCADA are Critical Information Infrastructure (CII)" },
  { icon: Scale, title: "DPDP Act 2023", text: "Digital Personal Data Protection Act: strict care for contractor, worker & citizen PII" },
  { icon: Tag, title: "IT Rules (SGI)", text: "Synthetically Generated Information: keep AI labels persistent & escalate fakes fast" },
]

export function ItRules({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const HIGHLIGHTS = deck === "trainees" ? TRAINEE_HIGHLIGHTS : OFFICER_HIGHLIGHTS

  return (
    <div className="flex flex-col w-full max-w-5xl items-center">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <Scale size={18} className="text-warn" />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy text-center">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2 text-center max-w-3xl">{scene.content.body}</p>

      <PresenterCue className="mb-2 max-w-3xl w-full" title="Bridge">
        Link back to the demo clips. Then name labelling duties.
      </PresenterCue>

      <div className="grid md:grid-cols-3 gap-2 w-full mb-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.title} className="bg-surface border border-line rounded-xl p-3 text-center shadow-sm">
            <h.icon size={18} className="text-warn mx-auto mb-1" />
            <div className="font-bold text-navy text-sm mb-0.5">{h.title}</div>
            <div className="text-xs text-ink-muted leading-snug">{h.text}</div>
          </div>
        ))}
      </div>

      {scene.content.bullets && (
        <div className="bg-surface rounded-xl border border-line p-3 w-full max-w-3xl shadow-sm accent-border-left">
          <ul className="space-y-2 text-sm text-ink">
            {scene.content.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <AlertTriangle size={14} className="text-warn shrink-0 mt-0.5" />
                <span className="flex-1">
                  <ReactMarkdown components={{ p: ({ children }) => <>{children}</> }}>{b}</ReactMarkdown>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
