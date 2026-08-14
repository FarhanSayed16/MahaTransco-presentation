"use client"

import * as React from "react"
import { z } from "zod"
import { SceneSchema } from "@/lib/content/schemas"
import labs from "@/content/labs/threat-comms.json"
import { AlertTriangle, Mail, MessageCircle, ShieldAlert, Mic, Paperclip } from "lucide-react"
import { SceneIconBadge } from "@/components/visuals/SceneIcon"
import { Button } from "@/components/ui/Button"
import { PresenterCue } from "@/components/presenter/PresenterCue"

type Channel = "whatsapp" | "email"

export function ThreatComms({ scene }: { scene: z.infer<typeof SceneSchema> }) {
  const [channel, setChannel] = React.useState<Channel>("whatsapp")
  const [revealed, setRevealed] = React.useState(false)

  const data = channel === "whatsapp" ? labs.whatsapp : labs.email

  React.useEffect(() => {
    setRevealed(false)
  }, [channel])

  return (
    <div className="flex flex-col h-full w-full max-w-6xl pt-6">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <SceneIconBadge sceneId={scene.id} />
        <h2 className="text-3xl md:text-4xl font-display font-bold text-navy">
          {scene.content.headline}
        </h2>
      </div>
      <p className="text-lg text-ink-muted mb-4 max-w-3xl">{scene.content.body}</p>

      <PresenterCue className="mb-4 max-w-3xl" title="On this slide">
        Toggle WhatsApp / Email. Click “Show why this is suspicious” after the room reacts. These are
        stage props — nothing is sent.
      </PresenterCue>

      <div className="flex flex-wrap gap-2 mb-4">
        <Button
          variant={channel === "whatsapp" ? "primary" : "secondary"}
          onClick={() => setChannel("whatsapp")}
        >
          <MessageCircle size={16} /> WhatsApp forward
        </Button>
        <Button
          variant={channel === "email" ? "primary" : "secondary"}
          onClick={() => setChannel("email")}
        >
          <Mail size={16} /> Spoofed email
        </Button>
        <Button variant={revealed ? "warn" : "secondary"} onClick={() => setRevealed((v) => !v)}>
          <ShieldAlert size={16} />
          {revealed ? "Hide analysis" : "Show why this is suspicious"}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="relative bg-surface border border-line rounded-2xl p-5 shadow-sm overflow-hidden">
          {revealed && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-navy/50 backdrop-blur-[1px]">
              <div className="rounded-lg border border-warn/80 bg-surface px-6 py-4 text-center shadow-lg max-w-sm">
                <p className="text-lg font-display font-bold text-navy">
                  Training example — not a real message
                </p>
                <p className="text-sm text-ink-muted mt-1">Nothing was sent. Study the red flags.</p>
              </div>
            </div>
          )}

          {channel === "whatsapp" ? (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">
                {labs.whatsapp.title}
              </p>
              <div className="rounded-xl bg-[#E7F8EF] border border-line p-4">
                <div className="flex justify-between text-xs text-ink-muted mb-2">
                  <span>{labs.whatsapp.from}</span>
                  <span>{labs.whatsapp.time}</span>
                </div>
                <p className="text-sm font-bold text-warn mb-2">{labs.whatsapp.preview}</p>
                <p className="text-base text-ink leading-relaxed whitespace-pre-wrap">
                  {labs.whatsapp.body}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs text-ink-muted border border-line">
                  <Mic size={12} /> Voice note · 0:18 · Forwarded
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 font-mono text-sm">
              <p className="text-xs font-sans font-bold uppercase tracking-widest text-ink-muted">
                {labs.email.title}
              </p>
              <div className="rounded-xl border border-line bg-surface-muted p-4 space-y-2">
                <p>
                  <span className="text-ink-muted">From:</span> {labs.email.fromDisplay}
                </p>
                <p>
                  <span className="text-ink-muted">To:</span> {labs.email.toDisplay}
                </p>
                <p className="font-sans font-bold text-navy text-base pt-1">{labs.email.subject}</p>
                <pre className="font-sans text-base text-ink whitespace-pre-wrap pt-2 leading-relaxed">
                  {labs.email.body}
                </pre>
                <p className="pt-2 text-accent font-sans text-sm inline-flex items-center gap-2">
                  <Paperclip size={14} /> {labs.email.attachment}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-surface border border-line rounded-2xl p-5 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-warn" />
            <h3 className="text-lg font-bold text-navy">Red flags</h3>
          </div>
          <ul className="space-y-3 flex-1">
            {data.redFlags.map((flag) => (
              <li key={flag} className="flex items-start gap-2 text-base text-ink">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-warn shrink-0" />
                {flag}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-muted border-t border-line pt-3">
            Next: IT Rules labelling duties, then the six-step defence drill.
          </p>
        </div>
      </div>
    </div>
  )
}
