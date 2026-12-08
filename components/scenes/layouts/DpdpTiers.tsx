"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerCards from "@/content/labs/dpdp-cards.json"
import traineeCards from "@/content/decks/trainees/labs/dpdp-cards.json"
import { Button } from "@/components/ui/Button"
import { Globe, Lock, Server, ShieldAlert, GripVertical } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { DataTierPyramid } from "@/components/visuals/diagrams/DataTierPyramid"
import { useDeck } from "@/lib/deck/DeckContext"

type Card = { id: string; label: string; tier: number }

const OFFICER_TIERS = [
  { tier: 1, name: "Public", env: "Consumer AI OK", color: "border-good bg-good/5", icon: Globe, iconClass: "text-good" },
  { tier: 2, name: "Internal", env: "Enterprise AI", color: "border-accent bg-accent-soft", icon: Lock, iconClass: "text-accent" },
  { tier: 3, name: "Confidential", env: "Local SLM only", color: "border-warn bg-warn-soft", icon: Server, iconClass: "text-warn" },
  { tier: 4, name: "Classified", env: "Air-gapped", color: "border-bad bg-bad/5", icon: ShieldAlert, iconClass: "text-bad" },
]

const TRAINEE_TIERS = [
  { tier: 1, name: "Public", env: "Cloud AI / NotebookLM OK", color: "border-good bg-good/5", icon: Globe, iconClass: "text-good" },
  { tier: 2, name: "Internal", env: "M365 Copilot Tenant Only", color: "border-accent bg-accent-soft", icon: Lock, iconClass: "text-accent" },
  { tier: 3, name: "Confidential", env: "Redacted / On-Prem Only", color: "border-warn bg-warn-soft", icon: Server, iconClass: "text-warn" },
  { tier: 4, name: "Critical Infra", env: "Air-gapped — NEVER Paste", color: "border-bad bg-bad/5", icon: ShieldAlert, iconClass: "text-bad" },
]

export function DpdpTiers({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const isTrainees = deck === "trainees"
  const cards = (isTrainees ? traineeCards : officerCards) as Card[]
  const TIERS = isTrainees ? TRAINEE_TIERS : OFFICER_TIERS
  const [pool, setPool] = React.useState(cards)
  const [placed, setPlaced] = React.useState<Record<number, Card[]>>({ 1: [], 2: [], 3: [], 4: [] })
  const [selected, setSelected] = React.useState<string | null>(null)
  const [draggedCardId, setDraggedCardId] = React.useState<string | null>(null)
  const [dragOverTier, setDragOverTier] = React.useState<number | null>(null)

  const assignCardToTier = (cardId: string, targetTier: number) => {
    const card = pool.find((c) => c.id === cardId) || Object.values(placed).flat().find((c) => c.id === cardId)
    if (!card) return

    setPool((p) => p.filter((c) => c.id !== cardId))
    setPlaced((prev) => {
      const next = { ...prev }
      for (const t of [1, 2, 3, 4]) next[t] = next[t].filter((c) => c.id !== cardId)
      next[targetTier] = [...next[targetTier], card]
      return next
    })
  }

  const assignClick = (tier: number) => {
    if (!selected) return
    assignCardToTier(selected, tier)
    setSelected(null)
  }

  const reset = () => {
    setPool(cards)
    setPlaced({ 1: [], 2: [], 3: [], 4: [] })
    setSelected(null)
    setDraggedCardId(null)
    setDragOverTier(null)
  }

  const totalPlaced = Object.values(placed).flat().length
  const correctPlaced = Object.entries(placed).flatMap(([t, list]) =>
    list.filter((c) => c.tier === Number(t))
  ).length
  const showScore = totalPlaced > 0

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData("text/plain", cardId)
    e.dataTransfer.effectAllowed = "move"
    setDraggedCardId(cardId)
    setSelected(null)
  }

  const handleDragEnd = () => {
    setDraggedCardId(null)
    setDragOverTier(null)
  }

  const handleDragOver = (e: React.DragEvent, tier: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    if (dragOverTier !== tier) setDragOverTier(tier)
  }

  const handleDragLeave = (e: React.DragEvent, tier: number) => {
    e.preventDefault()
    if (dragOverTier === tier) setDragOverTier(null)
  }

  const handleDrop = (e: React.DragEvent, tier: number) => {
    e.preventDefault()
    const cardId = e.dataTransfer.getData("text/plain")
    if (cardId) assignCardToTier(cardId, tier)
    setDragOverTier(null)
    setDraggedCardId(null)
  }

  return (
    <div className="flex flex-col w-full max-w-7xl">
      <div className="flex items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">{scene.content.headline}</h2>
      </div>
      <p className="text-sm text-ink-muted mb-2">{scene.content.body}</p>

      <div className="w-full mb-2.5 rounded-xl border border-bad/30 bg-bad/5 px-3 py-1.5 text-xs text-ink">
        <span className="font-bold text-bad">Never paste in free AI (CII &amp; Confidential): </span>
        {isTrainees
          ? "Single Line Diagrams (SLD) & relay settings · Live SCADA (Supervisory Control & Data Acquisition) / SLDC logs · Unpublished Bill of Quantities (BOQ) rates · Labour Aadhaar/bank rolls · Substation coordinates"
          : "Aadhaar · FIR / evidence · Cabinet drafts · medical records · tender scores · unpublished money data"}
      </div>

      <div className="grid lg:grid-cols-[0.78fr_1.22fr] gap-3 items-stretch">
        <div className="bg-surface border border-line rounded-xl p-3.5 shadow-sm flex flex-col justify-center">
          <DataTierPyramid compact />
          <p className="mt-3 text-[11px] text-ink-muted border-t border-line pt-2 leading-snug">
            {isTrainees
              ? "Rule: Classify first — Critical Information Infrastructure (CII) grid data stays inside air-gapped or approved utility boundaries."
              : "Rule: Sort sensitivity first — free consumer AI is an open phone line."}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-ink-muted">
              Drag each document into a tier — or click a chip, then click a tier.
            </p>
            <div className="flex items-center gap-2">
              {showScore && (
                <span
                  className={`px-2.5 py-0.5 rounded-lg font-bold text-xs ${
                    correctPlaced === cards.length
                      ? "bg-good/10 text-good border border-good/30"
                      : "bg-warn/10 text-warn border border-warn/30"
                  }`}
                >
                  {correctPlaced}/{cards.length} correct
                </span>
              )}
              <Button variant="secondary" className="!py-1 !px-2.5 !text-xs" onClick={reset}>
                Reset
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 min-h-[38px] p-2 bg-surface/60 rounded-xl border border-line border-dashed">
            {pool.map((c) => (
              <div
                key={c.id}
                draggable
                onDragStart={(e) => handleDragStart(e, c.id)}
                onDragEnd={handleDragEnd}
                onClick={() => setSelected(c.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-bold cursor-grab active:cursor-grabbing ${
                  draggedCardId === c.id ? "opacity-40" : ""
                } ${
                  selected === c.id ? "border-accent bg-accent text-white" : "border-line bg-white hover:border-accent/40"
                }`}
              >
                <GripVertical size={11} className={selected === c.id ? "text-white/70" : "text-ink-muted/50"} />
                {c.label}
              </div>
            ))}
            {pool.length === 0 && (
              <span className="text-ink-muted text-xs font-medium w-full text-center py-0.5">
                All documents placed — check score above
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 flex-1">
            {TIERS.map((t) => (
              <div
                key={t.tier}
                onClick={() => assignClick(t.tier)}
                onDragOver={(e) => handleDragOver(e, t.tier)}
                onDragLeave={(e) => handleDragLeave(e, t.tier)}
                onDrop={(e) => handleDrop(e, t.tier)}
                className={`rounded-xl border-2 p-2.5 text-left flex flex-col min-h-[104px] transition-all cursor-pointer ${t.color} ${
                  dragOverTier === t.tier ? "ring-2 ring-accent scale-[1.01]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <t.icon size={14} className={`${t.iconClass} shrink-0`} />
                    <h3 className="font-bold text-navy text-xs md:text-sm truncate">
                      {t.tier}. {t.name}
                    </h3>
                  </div>
                  <span className="text-[9px] font-semibold text-ink-muted truncate">{t.env}</span>
                </div>

                <div className="flex flex-wrap gap-1 mt-auto">
                  {placed[t.tier].map((c) => (
                    <div
                      key={c.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, c.id)}
                      onDragEnd={handleDragEnd}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelected(c.id)
                      }}
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border cursor-grab ${
                        c.tier === t.tier ? "border-good text-good" : "border-bad text-bad"
                      } ${selected === c.id ? "ring-1 ring-accent" : ""}`}
                    >
                      <GripVertical size={9} className="text-black/25 shrink-0" />
                      {c.label}
                    </div>
                  ))}

                  {placed[t.tier].length === 0 && (
                    <div className="w-full h-7 rounded-md border border-dashed border-black/15 flex items-center justify-center">
                      <span className="text-[9px] text-black/35 font-bold uppercase tracking-wider">Drop here</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
