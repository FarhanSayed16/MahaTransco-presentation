"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { Bot, Sparkles, AlertTriangle } from "lucide-react"

const SAMPLES: Record<string, { label: string; text: string; icon: any; color: string; speed: number }> = {
  "0.1": {
    label: "Strict & factual — official notice",
    icon: Bot,
    color: "text-navy",
    speed: 12,
    text: "NOTICE: Planned maintenance on 15 August, 10:00 AM–2:00 PM. Areas: Substation A and nearby sectors. Helpline: 1800-XXX-XXXX. No change expected.",
  },
  "0.7": {
    label: "Friendly — public campaign",
    icon: Sparkles,
    color: "text-accent",
    speed: 22,
    text: "Dear citizens — our engineers will upgrade the network on 15 August so power stays safer in monsoon. A short outage may occur from 10 AM to 2 PM. Thank you for your patience.",
  },
  "1.0": {
    label: "Too wild — do not use",
    icon: AlertTriangle,
    color: "text-warn",
    speed: 40,
    text: "Attention! Voltage warriors dive into the quantum matrix of Substation A to harvest pure lightning on August 15th. Bring candles — the sun itself shall weep from ten to two!",
  },
}

export function TemperatureDial({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const [t, setT] = React.useState<"0.1" | "0.7" | "1.0">("0.1")
  const [displayedText, setDisplayedText] = React.useState("")
  const [isTyping, setIsTyping] = React.useState(false)

  React.useEffect(() => {
    setIsTyping(true)
    setDisplayedText("")
    const fullText = SAMPLES[t].text
    const speed = SAMPLES[t].speed
    let i = 0
    let timeoutId: NodeJS.Timeout

    const typeNext = () => {
      if (i < fullText.length) {
        setDisplayedText(fullText.substring(0, i + 1))
        i++
        const jitter = t === "1.0" ? Math.random() * 60 : 0
        timeoutId = setTimeout(typeNext, speed + jitter)
      } else {
        setIsTyping(false)
      }
    }

    const startDelay = setTimeout(typeNext, 200)
    return () => {
      clearTimeout(startDelay)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [t])

  const ActiveIcon = SAMPLES[t].icon

  return (
    <div className="flex flex-col w-full max-w-5xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
        {scene.content.headline}
      </h2>
      <p className="text-sm text-ink-muted mb-3">{scene.content.body}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {(["0.1", "0.7", "1.0"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setT(v)}
            disabled={isTyping && t === v}
            className={`px-4 py-2 rounded-xl font-bold text-sm border-2 transition-all ${
              t === v
                ? "border-accent bg-accent text-white shadow-sm"
                : "border-line bg-surface text-ink hover:border-accent/50"
            }`}
          >
            T = {v}
          </button>
        ))}
      </div>

      <div className="w-full bg-surface border border-line rounded-xl shadow-sm overflow-hidden">
        <div className="bg-surface-muted border-b border-line px-4 py-2.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">Prompt</p>
            <p className="text-sm font-semibold text-navy">
              Write a notice about a planned power outage.
            </p>
          </div>
          <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded">
            Temp {t}
          </span>
        </div>

        <div className="p-4 min-h-[140px]">
          <div className="flex items-center gap-2 mb-2">
            <ActiveIcon size={18} className={SAMPLES[t].color} />
            <h3 className={`font-bold text-sm ${SAMPLES[t].color}`}>{SAMPLES[t].label}</h3>
          </div>
          <p className="text-base text-ink leading-snug">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-1.5 h-4 bg-accent ml-1 animate-pulse align-middle" />
            )}
          </p>
        </div>
      </div>

      <p className="mt-2 text-[11px] font-bold text-ink-muted uppercase tracking-widest">
        For official drafts, keep temperature low (0.1–0.2).
      </p>
    </div>
  )
}
