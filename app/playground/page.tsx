import { getAllPrompts, getTools } from "@/lib/content/loaders"
import { PlaygroundClient } from "./PlaygroundClient"
import * as React from "react"

export default function Playground() {
  const officerPrompts = getAllPrompts("officers")
  const traineePrompts = getAllPrompts("trainees")
  const tools = getTools()

  return (
    <React.Suspense fallback={<div className="p-12 text-center text-ink-muted">Loading playground...</div>}>
      <PlaygroundClient
        officerPrompts={officerPrompts}
        traineePrompts={traineePrompts}
        tools={tools}
      />
    </React.Suspense>
  )
}
