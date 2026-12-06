"use client"

import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import { usePresentation } from "@/lib/navigation/PresentationContext"
import { useEffect } from "react"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"

export function Checklist({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { currentStep, setTotalSteps } = usePresentation()
  const bullets = scene.content.bullets || []

  useEffect(() => {
    setTotalSteps(bullets.length)
  }, [bullets.length, setTotalSteps])

  return (
    <div className="flex flex-col items-start w-full">
      <div className="flex items-center gap-2 mb-4">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">{scene.content.headline}</h2>
      </div>
      {scene.content.body ? (
        <p className="text-sm text-ink-muted mb-3 max-w-3xl">{scene.content.body}</p>
      ) : null}
      <ul className="space-y-2 w-full">
        {bullets.map((bullet, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -12 }}
            animate={{
              opacity: currentStep >= idx + 1 ? 1 : 0.4,
              x: currentStep >= idx + 1 ? 0 : -6,
            }}
            className="flex items-start gap-3 text-base md:text-lg text-ink bg-surface/80 border border-line rounded-xl px-4 py-2.5"
          >
            <CheckCircle2
              size={22}
              className={`shrink-0 mt-0.5 ${currentStep >= idx + 1 ? "text-accent" : "text-line"}`}
            />
            <span>{bullet}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
