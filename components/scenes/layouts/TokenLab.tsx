"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { approxTokenize } from "@/lib/navigation/filterScenes"
import tokenSamples from "@/content/labs/token-samples.json"
import { Button } from "@/components/ui/Button"

type Sample = { id: string; label: string; text: string }

export function TokenLab({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const samples = tokenSamples as Sample[]
  const [text, setText] = React.useState(samples[0]?.text ?? "")
  const [lostMiddle, setLostMiddle] = React.useState(false)
  const tokens = React.useMemo(() => approxTokenize(text), [text])
  const wordApprox = Math.max(1, text.trim().split(/\s+/).filter(Boolean).length)
  const indicHeavy = /[\u0900-\u097F]/.test(text)
  const multiplier = indicHeavy ? "~2–3× vs English" : "~1× English-like"

  const displayTokens = lostMiddle
    ? [...tokens.slice(0, 3), "…", ...tokens.slice(-4)]
    : tokens

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-navy mb-1">
        {scene.content.headline || "Token Lab"}
      </h2>
      <p className="text-sm text-ink-muted mb-2 max-w-3xl">
        {scene.content.body ||
          "Models read small chunks (tokens), not whole documents. Indian scripts often need more tokens."}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-2">
        {samples.map((s) => (
          <Button
            key={s.id}
            variant={text === s.text ? "primary" : "secondary"}
            className="!py-1.5 !text-xs"
            onClick={() => {
              setText(s.text)
              setLostMiddle(false)
            }}
          >
            {s.label}
          </Button>
        ))}
      </div>

      <textarea
        className="w-full p-3 rounded-xl border border-line bg-surface text-sm font-mono focus:outline-none focus:border-accent min-h-[72px] max-h-[96px]"
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setLostMiddle(false)
        }}
      />

      <div className="flex flex-wrap gap-4 mt-2 text-xs font-semibold">
        <span className="text-accent">Tokens: {tokens.length}</span>
        <span className="text-ink-muted">~Words: {wordApprox}</span>
        <span className="text-navy">Indic cost: {multiplier}</span>
      </div>

      <div className="border border-line rounded-xl bg-surface mt-2 p-3 flex flex-wrap gap-1.5 content-start max-h-[140px] overflow-hidden">
        {displayTokens.slice(0, 48).map((t, i) => (
          <span
            key={`${t}-${i}`}
            className={`px-1.5 py-0.5 font-mono text-xs rounded-md ${
              t === "…" ? "bg-warn-soft text-warn" : "bg-accent-soft text-accent"
            }`}
          >
            {t}
          </span>
        ))}
        {displayTokens.length > 48 && (
          <span className="text-xs text-ink-muted self-center">+{displayTokens.length - 48} more</span>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-2 items-center">
        <Button
          variant="secondary"
          className="!py-1.5 !text-xs"
          onClick={() => setLostMiddle((v) => !v)}
        >
          {lostMiddle ? "Show all tokens" : "Show “lost middle”"}
        </Button>
        <p className="text-xs text-ink-muted">
          For long PDFs: use NotebookLM / RAG — do not paste the whole file into chat.
        </p>
      </div>
    </div>
  )
}
