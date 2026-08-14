"use client"

import { usePresentation } from "@/lib/navigation/PresentationContext"

/**
 * On-slide presenter tips — only while N/M assist is on AND the notes card is expanded.
 * State lives in PresentationContext so tips survive next/prev scene changes.
 */
export function usePresenterAssist(): boolean {
  const { showNotes, notesExpanded, showPresenter } = usePresentation()
  return showNotes && notesExpanded && !showPresenter
}
