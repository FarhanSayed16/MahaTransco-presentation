"use client"

import { usePresentation } from "@/lib/navigation/PresentationContext"

/** On-slide tips while N/M presenter assist is open. */
export function usePresenterAssist(): boolean {
  const { showNotes, showPresenter } = usePresentation()
  return showNotes && !showPresenter
}
