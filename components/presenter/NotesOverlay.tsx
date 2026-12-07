"use client"

import * as React from "react"
import { usePresentation } from "@/lib/navigation/PresentationContext"
import { useDeck } from "@/lib/deck/DeckContext"
import Markdown from "react-markdown"
import { Keyboard, StickyNote, X } from "lucide-react"

const SHORTCUTS: { key: string; action: string }[] = [
  { key: "→ / Space", action: "Next scene" },
  { key: "←", action: "Previous scene" },
  { key: "N or M", action: "Toggle notes + on-slide tips" },
  { key: "P", action: "Full presenter panel" },
  { key: "G", action: "Scene grid" },
  { key: "D", action: "Demo tray" },
  { key: "F", action: "Fullscreen" },
  { key: "Esc", action: "Close overlays" },
]

/** Opens fully on N/M — notes card + on-slide tips together. No tag to click first. */
export function NotesOverlay() {
  const { showNotes, showPresenter, currentSceneData, toggleNotes } = usePresentation()
  const { deck } = useDeck()
  const [notes, setNotes] = React.useState("")
  const [showKeys, setShowKeys] = React.useState(false)

  React.useEffect(() => {
    if (currentSceneData && showNotes && !showPresenter) {
      const id = currentSceneData.id
      const primary =
        deck === "trainees" ? `/notes/trainees/${id}.md` : `/notes/${id}.md`
      const fallback = `/notes/${id}.md`

      const load = async () => {
        const tryFetch = async (url: string) => {
          const res = await fetch(url)
          const text = await res.text()
          if (!res.ok || text.startsWith("<!DOCTYPE") || text.includes("<html")) {
            throw new Error("nf")
          }
          return text
        }
        try {
          setNotes(await tryFetch(primary))
        } catch {
          try {
            setNotes(await tryFetch(fallback))
          } catch {
            setNotes("*No notes for this scene.*")
          }
        }
      }
      void load()
    }
  }, [currentSceneData, showNotes, showPresenter, deck])

  if (!showNotes || showPresenter || !currentSceneData) return null

  return (
    <aside
      className="fixed bottom-[6.5rem] right-4 z-40 w-[min(100%-2rem,20rem)] max-h-[min(48vh,28rem)] bg-zinc-950/97 text-zinc-100 rounded-2xl shadow-2xl border border-zinc-600/70 flex flex-col overflow-hidden backdrop-blur-md"
      aria-label="Presenter notes"
    >
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-zinc-700/80 shrink-0">
        <StickyNote size={14} className="text-amber-400 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-widest text-amber-500/90">Notes</p>
          <p className="text-xs font-semibold truncate leading-tight">{currentSceneData.title}</p>
        </div>
        <button
          type="button"
          onClick={toggleNotes}
          className="text-zinc-400 hover:text-white p-1 rounded"
          aria-label="Close"
          title="Close (N / M)"
        >
          <X size={16} />
        </button>
      </div>

      <p className="px-3 py-1.5 text-[10px] text-zinc-500 border-b border-zinc-800 shrink-0">
        On-slide tips are on the deck while this is open.
      </p>

      <div className="flex-1 min-h-0 overflow-y-auto px-3 py-2.5 text-[12px] leading-relaxed prose prose-invert prose-sm max-w-none prose-headings:text-amber-200 prose-headings:text-sm prose-p:my-1.5 prose-li:my-0.5">
        <Markdown>{notes}</Markdown>
      </div>

      <div className="shrink-0 border-t border-zinc-700/80">
        <button
          type="button"
          onClick={() => setShowKeys((v) => !v)}
          className="w-full flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
        >
          <Keyboard size={12} />
          {showKeys ? "Hide keys" : "Shortcuts"}
        </button>
        {showKeys && (
          <ul className="px-3 pb-2.5 space-y-1 font-mono text-[10px]">
            {SHORTCUTS.map((s) => (
              <li key={s.key} className="flex justify-between gap-2 text-zinc-400">
                <span className="text-amber-500/90 bg-zinc-800 px-1 py-0.5 rounded shrink-0">
                  {s.key}
                </span>
                <span className="text-right">{s.action}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
