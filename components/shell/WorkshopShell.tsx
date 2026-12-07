"use client"

import { PresentationProvider } from "@/lib/navigation/PresentationContext"
import { KeyboardManager } from "@/components/shell/KeyboardManager"
import { ProgressBar } from "@/components/shell/ProgressBar"
import { NavChrome } from "@/components/shell/NavChrome"
import { OverviewGrid } from "@/components/shell/OverviewGrid"
import { SceneSwitcher } from "@/components/scenes/SceneSwitcher"
import { PresenterPanel } from "@/components/presenter/PresenterPanel"
import { DemoTray } from "@/components/presenter/DemoTray"
import { NotesOverlay } from "@/components/presenter/NotesOverlay"
import { WorkshopBackground } from "@/components/visuals/WorkshopBackground"
import { MainStage } from "@/components/shell/MainStage"
import { DeckProvider } from "@/lib/deck/DeckContext"
import type { DeckId } from "@/lib/content/deck"
import type { Scene } from "@/lib/navigation/filterScenes"

type Meta = {
  title: string
  presenter: string
  profiles: number[]
  liveUrl?: string
  basePath?: string
  audience?: "officers" | "trainees"
}

type ResourceItem = { name: string; url: string; type: string }

export function WorkshopShell({
  deck,
  scenes,
  meta,
  resources,
}: {
  deck: DeckId
  scenes: Scene[]
  meta: Meta
  resources: { title: string; items: ResourceItem[] }
}) {
  return (
    <DeckProvider deck={deck} meta={meta} resources={resources}>
      <PresentationProvider scenes={scenes}>
        <div className="relative h-[100dvh] overflow-hidden">
          <WorkshopBackground />
          <KeyboardManager />
          <ProgressBar />
          <PresenterPanel />
          <DemoTray />
          <NotesOverlay />

          <MainStage>
            {scenes.length > 0 ? (
              <SceneSwitcher />
            ) : (
              <div className="text-xl text-ink-muted">No scenes found for deck: {deck}</div>
            )}
          </MainStage>

          <NavChrome />
          <OverviewGrid />
        </div>
      </PresentationProvider>
    </DeckProvider>
  )
}
