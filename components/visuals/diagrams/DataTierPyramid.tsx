"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Globe, Lock, Server, ShieldAlert } from "lucide-react"
import { useDeck } from "@/lib/deck/DeckContext"

const OFFICER_TIERS = [
  { tier: 4, name: "Classified", env: "Air-gapped only", icon: ShieldAlert, tone: "border-bad bg-bad/5 text-bad" },
  { tier: 3, name: "Confidential", env: "Local / on-prem SLM", icon: Server, tone: "border-warn bg-warn-soft text-warn" },
  { tier: 2, name: "Internal", env: "Enterprise + no-training", icon: Lock, tone: "border-accent bg-accent-soft text-accent" },
  { tier: 1, name: "Public", env: "Consumer AI OK", icon: Globe, tone: "border-good bg-good/5 text-good" },
]

const TRAINEE_TIERS = [
  { tier: 4, name: "Critical Infra", env: "Air-gapped — NEVER paste", icon: ShieldAlert, tone: "border-bad bg-bad/5 text-bad" },
  { tier: 3, name: "Confidential", env: "Redacted / On-prem only", icon: Server, tone: "border-warn bg-warn-soft text-warn" },
  { tier: 2, name: "Internal", env: "M365 Copilot tenant", icon: Lock, tone: "border-accent bg-accent-soft text-accent" },
  { tier: 1, name: "Public", env: "Cloud AI / NotebookLM OK", icon: Globe, tone: "border-good bg-good/5 text-good" },
]

/** Visual severity pyramid for data classification */
export function DataTierPyramid({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion()
  const { deck } = useDeck()
  const tiers = deck === "trainees" ? TRAINEE_TIERS : OFFICER_TIERS

  return (
    <div className={compact ? "w-full" : "w-full max-w-xl mx-auto mb-6"}>
      <p
        className={`text-[10px] font-bold uppercase tracking-widest text-accent ${
          compact ? "mb-2.5 text-left" : "mb-4 text-center"
        }`}
      >
        Sensitivity pyramid
      </p>
      <div className="flex flex-col items-center gap-1.5">
        {tiers.map((t, i) => (
          <motion.div
            key={t.tier}
            className={`border-2 ${t.tone} rounded-xl flex items-center justify-between gap-2 ${
              compact ? "py-2 px-3" : "py-3 px-4"
            } shadow-sm`}
            style={{ width: compact ? `${72 + i * 9}%` : `${58 + i * 14}%` }}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.06 }}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <t.icon size={compact ? 15 : 18} className="shrink-0" />
              <span className="font-bold text-navy text-xs md:text-sm truncate">
                T{t.tier} {t.name}
              </span>
            </div>
            <span className="hidden sm:inline text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/90 border border-black/10 text-navy shrink-0">
              {t.env}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
