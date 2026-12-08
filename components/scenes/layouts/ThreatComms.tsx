"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import officerLabs from "@/content/labs/threat-comms.json"
import traineeLabs from "@/content/decks/trainees/labs/threat-comms.json"
import { AlertTriangle, Mail, MessageCircle, ShieldAlert, Mic, Paperclip } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { Button } from "@/components/ui/Button"
import { PresenterCue } from "@/components/presenter/PresenterCue"
import { useDeck } from "@/lib/deck/DeckContext"

type Channel = "whatsapp" | "email"

export function ThreatComms({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const { deck } = useDeck()
  const labs = deck === "trainees" ? traineeLabs : officerLabs
  const [channel, setChannel] = React.useState<Channel>("whatsapp")
  const [revealed, setRevealed] = React.useState(false)

  const data = channel === "whatsapp" ? labs.whatsapp : labs.email

  React.useEffect(() => {
    setRevealed(false)
  }, [channel])

  return (
    <div className="flex flex-col w-full max-w-6xl">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <SceneIconBadge sceneId={scene.id} size={18} />
        <h2 className="text-2xl md:text-3xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-sm text-ink-muted mb-2 max-w-3xl">{scene.content.body}</p>

      <PresenterCue className="mb-2 max-w-3xl" title="Demo">
        Switch WhatsApp / Email. Then show why it looks fake.
      </PresenterCue>

      <div className="flex flex-wrap gap-2 mb-2">
        <Button
          variant={channel === "whatsapp" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setChannel("whatsapp")}
        >
          <MessageCircle size={14} /> WhatsApp
        </Button>
        <Button
          variant={channel === "email" ? "primary" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setChannel("email")}
        >
          <Mail size={14} /> Email
        </Button>
        <Button
          variant={revealed ? "warn" : "secondary"}
          className="!py-1.5 !text-xs"
          onClick={() => setRevealed((v) => !v)}
        >
          <ShieldAlert size={14} />
          {revealed ? "Hide clues" : "Show why suspicious"}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="relative bg-surface border border-line rounded-xl p-3 shadow-sm overflow-hidden">
          {revealed && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-navy/45">
              <div className="rounded-lg border border-warn/80 bg-surface px-4 py-3 text-center shadow-lg max-w-xs">
                <p className="text-sm font-display font-bold text-navy">Training only — not real</p>
                <p className="text-xs text-ink-muted mt-0.5">Nothing was sent.</p>
              </div>
            </div>
          )}

          {channel === "whatsapp" ? (
            <div className="space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                {labs.whatsapp.title}
              </p>
              <div className="rounded-xl bg-[#E7F8EF] border border-line p-3">
                <div className="flex justify-between text-[10px] text-ink-muted mb-1">
                  <span>{labs.whatsapp.from}</span>
                  <span>{labs.whatsapp.time}</span>
                </div>
                <p className="text-xs font-bold text-warn mb-1">{labs.whatsapp.preview}</p>
                <p className="text-sm text-ink leading-snug whitespace-pre-wrap line-clamp-5">
                  {labs.whatsapp.body}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] text-ink-muted border border-line">
                  <Mic size={10} /> Voice note · Forwarded
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2 font-mono text-xs">
              <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-ink-muted">
                {labs.email.title}
              </p>
              <div className="rounded-xl border border-line bg-surface-muted p-3 space-y-1">
                <p>
                  <span className="text-ink-muted">From:</span> {labs.email.fromDisplay}
                </p>
                <p>
                  <span className="text-ink-muted">To:</span> {labs.email.toDisplay}
                </p>
                <p className="font-sans font-bold text-navy text-sm pt-1">{labs.email.subject}</p>
                <p className="font-sans text-sm text-ink whitespace-pre-wrap pt-1 leading-snug line-clamp-4">
                  {labs.email.body}
                </p>
                <p className="pt-1 text-accent font-sans text-xs inline-flex items-center gap-1.5">
                  <Paperclip size={12} /> {labs.email.attachment}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-surface border border-line rounded-xl p-3 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-warn" />
            <h3 className="text-base font-bold text-navy">Red flags</h3>
          </div>
          <ul className="space-y-1.5 flex-1">
            {data.redFlags.map((flag) => (
              <li key={flag} className="flex items-start gap-2 text-sm text-ink leading-snug">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warn shrink-0" />
                {flag}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-ink-muted border-t border-line pt-2">
            Next: IT labelling rules, then the defence drill.
          </p>
        </div>
      </div>
    </div>
  )
}
