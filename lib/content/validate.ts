import { getAllScenes, getWorkshopMeta, getChapters, getAllPrompts, getTools, getDeckResources } from "./loaders"
import { DECK_IDS } from "./deck"

console.log("Starting content validation...")

try {
  for (const deck of DECK_IDS) {
    const meta = getWorkshopMeta(deck)
    console.log(`✅ [${deck}] Meta validated:`, meta.title)

    const chapters = getChapters(deck)
    console.log(`✅ [${deck}] Chapters validated:`, Object.keys(chapters).length)

    const scenes = getAllScenes(deck)
    console.log(`✅ [${deck}] Scenes validated: ${scenes.length}`)
    if (scenes.length < 1) throw new Error(`No scenes for deck ${deck}`)

    const resources = getDeckResources(deck)
    console.log(`✅ [${deck}] Resources: ${resources.items.length} items`)
  }

  const officerPrompts = getAllPrompts("officers")
  const traineePrompts = getAllPrompts("trainees")
  const prompts = [...officerPrompts, ...traineePrompts]
  console.log(`✅ Prompts validated: ${officerPrompts.length} officers, ${traineePrompts.length} trainees`)
  const truncated = prompts.filter((p) => p.promptText.trim().endsWith("..."))
  if (truncated.length) {
    throw new Error(`Truncated prompts: ${truncated.map((p) => p.id).join(", ")}`)
  }

  const tools = getTools()
  console.log(`✅ Tools validated: ${tools.length}`)
  for (const p of prompts) {
    if (!tools.find((t) => t.id === p.toolId)) {
      console.warn(`⚠️ Prompt ${p.id} references unknown toolId: ${p.toolId}`)
    }
  }

  console.log("All content validated successfully!")
  process.exit(0)
} catch (error) {
  console.error("❌ Content validation failed:")
  console.error(error)
  process.exit(1)
}
