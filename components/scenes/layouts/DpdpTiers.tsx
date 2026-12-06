"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import cardsData from "@/content/labs/dpdp-cards.json"
import { Button } from "@/components/ui/Button"
import { Globe, Lock, Server, ShieldAlert, GripVertical } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { DataTierPyramid } from "@/components/visuals/diagrams/DataTierPyramid"

type Card = { id: string; label: string; tier: number }

const TIERS = [
  { tier: 1, name: "Public", env: "Consumer AI OK", color: "border-good bg-good/5", icon: Globe, iconClass: "text-good" },
  { tier: 2, name: "Internal", env: "Enterprise AI", color: "border-accent bg-accent-soft", icon: Lock, iconClass: "text-accent" },
  { tier: 3, name: "Confidential", env: "Local SLM only", color: "border-warn bg-warn-soft", icon: Server, iconClass: "text-warn" },
  { tier: 4, name: "Classified", env: "Air-gapped", color: "border-bad bg-bad/5", icon: ShieldAlert, iconClass: "text-bad" },
]

export function DpdpTiers({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const cards = cardsData as Card[]
  const [pool, setPool] = React.useState(cards)
  const [placed, setPlaced] = React.useState<Record<number, Card[]>>({ 1: [], 2: [], 3: [], 4: [] })
  
  // State for click-to-place fallback
  const [selected, setSelected] = React.useState<string | null>(null)

  // State for drag and drop visual highlights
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

  // Fallback click handler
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

  // Auto-calculated score
  const totalPlaced = Object.values(placed).flat().length
  const correctPlaced = Object.entries(placed).flatMap(([t, list]) => list.filter(c => c.tier === Number(t))).length
  const showScore = totalPlaced > 0

  // --- Drag and Drop Handlers ---
  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    e.dataTransfer.setData("text/plain", cardId)
    e.dataTransfer.effectAllowed = "move"
    setDraggedCardId(cardId)
    setSelected(null) // clear selected if they decide to drag instead
  }

  const handleDragEnd = () => {
    setDraggedCardId(null)
    setDragOverTier(null)
  }

  const handleDragOver = (e: React.DragEvent, tier: number) => {
    e.preventDefault() // Required to allow dropping
    e.dataTransfer.dropEffect = "move"
    if (dragOverTier !== tier) {
      setDragOverTier(tier)
    }
  }

  const handleDragLeave = (e: React.DragEvent, tier: number) => {
    e.preventDefault()
    if (dragOverTier === tier) {
      setDragOverTier(null)
    }
  }

  const handleDrop = (e: React.DragEvent, tier: number) => {
    e.preventDefault()
    const cardId = e.dataTransfer.getData("text/plain")
    if (cardId) {
      assignCardToTier(cardId, tier)
    }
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

      <div className="w-full mb-2 rounded-xl border border-bad/30 bg-bad/5 px-3 py-2 text-xs text-ink">
        <span className="font-bold text-bad">Never put in free AI: </span>
        Aadhaar · FIR / evidence · Cabinet drafts · medical records · tender scores · unpublished money data
      </div>

      <div className="mb-2">
        <DataTierPyramid />
      </div>

      <p className="text-[11px] text-ink-muted mb-1.5">
        Drag each document into the right tier — or click, then click a tier.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-2 min-h-[36px] p-1.5 bg-surface/50 rounded-lg border border-line border-dashed">
        {pool.map((c) => (
          <div
            key={c.id}
            draggable
            onDragStart={(e) => handleDragStart(e, c.id)}
            onDragEnd={handleDragEnd}
            onClick={() => setSelected(c.id)}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-bold cursor-grab active:cursor-grabbing ${
              draggedCardId === c.id ? "opacity-40" : ""
            } ${
              selected === c.id ? "border-accent bg-accent text-white" : "border-line bg-white hover:border-accent/40"
            }`}
          >
            <GripVertical size={12} className={selected === c.id ? "text-white/70" : "text-ink-muted/50"} />
            {c.label}
          </div>
        ))}
        {pool.length === 0 && (
          <span className="text-ink-muted text-xs font-medium w-full text-center py-1">All placed — check score</span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {TIERS.map((t) => (
          <div
            key={t.tier}
            onClick={() => assignClick(t.tier)}
            onDragOver={(e) => handleDragOver(e, t.tier)}
            onDragLeave={(e) => handleDragLeave(e, t.tier)}
            onDrop={(e) => handleDrop(e, t.tier)}
            className={`rounded-xl border-2 p-2.5 text-left flex flex-col min-h-[120px] transition-all cursor-pointer ${t.color} ${
              dragOverTier === t.tier ? "ring-2 ring-accent scale-[1.01]" : ""
            }`}
          >
            <div className="flex items-center gap-1.5 mb-0.5">
              <t.icon size={14} className={t.iconClass} />
              <h3 className="font-bold text-navy text-sm">
                {t.tier}. {t.name}
              </h3>
            </div>
            <p className="text-[10px] font-medium text-ink-muted mb-2">{t.env}</p>

            <div className="flex flex-col gap-1 mt-auto">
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
                  className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-1 rounded-md bg-white border cursor-grab ${
                    c.tier === t.tier ? "border-good text-good" : "border-bad text-bad"
                  } ${selected === c.id ? "ring-1 ring-accent" : ""}`}
                >
                  <GripVertical size={10} className="text-black/20" />
                  {c.label}
                </div>
              ))}

              {placed[t.tier].length === 0 && (
                <div className="w-full h-8 rounded-md border border-dashed border-black/10 flex items-center justify-center">
                  <span className="text-[9px] text-black/30 font-bold uppercase tracking-wider">Drop</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-2 items-center">
        <Button variant="secondary" className="!py-1.5 !text-xs" onClick={reset}>
          Reset
        </Button>
        {showScore && (
          <span
            className={`px-3 py-1 rounded-lg font-bold text-sm ${
              correctPlaced === cards.length
                ? "bg-good/10 text-good border border-good/30"
                : "bg-warn/10 text-warn border border-warn/30"
            }`}
          >
            {correctPlaced}/{cards.length}
          </span>
        )}
      </div>
    </div>
  )
}
