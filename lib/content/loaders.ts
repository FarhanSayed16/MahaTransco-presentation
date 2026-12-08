import fs from "fs"
import path from "path"
import { SceneSchema, MetaSchema, ChaptersSchema, ToolSchema, PromptSchema } from "./schemas"
import { z } from "zod"
import { type DeckId, isDeckId } from "./deck"

const contentDir = path.join(process.cwd(), "content")

function readJsonFile(filePath: string) {
  try {
    const raw = fs.readFileSync(filePath, "utf-8")
    return JSON.parse(raw)
  } catch (error) {
    console.error(`Failed to read or parse file: ${filePath}`)
    throw error
  }
}

function resolveDeckId(deck?: string): DeckId {
  if (deck && isDeckId(deck)) return deck
  return "officers"
}

function deckDir(deck?: string) {
  return path.join(contentDir, "decks", resolveDeckId(deck))
}

export function getWorkshopMeta(deck?: string) {
  const id = resolveDeckId(deck)
  const primary = path.join(deckDir(id), "workshop.meta.json")
  const fallback = path.join(contentDir, "workshop.meta.json")
  const data = readJsonFile(fs.existsSync(primary) ? primary : fallback)
  return MetaSchema.parse(data)
}

export function getChapters(deck?: string) {
  const id = resolveDeckId(deck)
  const primary = path.join(deckDir(id), "chapters.json")
  const fallback = path.join(contentDir, "chapters.json")
  const data = readJsonFile(fs.existsSync(primary) ? primary : fallback)
  return ChaptersSchema.parse(data)
}

export function getDeckResources(deck?: string) {
  const id = resolveDeckId(deck)
  const primary = path.join(deckDir(id), "resources.json")
  const fallback = path.join(contentDir, "resources.json")
  const data = readJsonFile(fs.existsSync(primary) ? primary : fallback)
  return data as { title: string; items: Array<{ name: string; url: string; type: string }> }
}

export function getAllScenes(deck?: string) {
  const id = resolveDeckId(deck)
  const scenesDir = path.join(deckDir(id), "scenes")
  // Legacy fallback while migrating
  const legacyDir = path.join(contentDir, "scenes")
  const dir = fs.existsSync(scenesDir) ? scenesDir : legacyDir
  if (!fs.existsSync(dir)) return []

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()

  return files.map((file) => {
    const data = readJsonFile(path.join(dir, file))
    return SceneSchema.parse(data)
  })
}

export function getSceneById(id: string, deck?: string) {
  const scenes = getAllScenes(deck)
  return scenes.find((s) => s.id === id)
}

export function getTools() {
  const data = readJsonFile(path.join(contentDir, "tools.json"))
  return z.array(ToolSchema).parse(data)
}

export function getAllPrompts(deck?: string) {
  const promptsDir =
    deck === "trainees"
      ? path.join(deckDir("trainees"), "prompts")
      : path.join(contentDir, "prompts")
  const results: z.infer<typeof PromptSchema>[] = []

  if (!fs.existsSync(promptsDir)) return results

  const walkSync = (dir: string) => {
    const files = fs.readdirSync(dir)
    for (const file of files) {
      const filepath = path.join(dir, file)
      const stat = fs.statSync(filepath)
      if (stat.isDirectory()) {
        walkSync(filepath)
      } else if (file.endsWith(".json")) {
        try {
          const data = readJsonFile(filepath)
          results.push(PromptSchema.parse(data))
        } catch (e) {
          console.error(`Failed to load prompt ${filepath}`, e)
        }
      }
    }
  }

  walkSync(promptsDir)
  return results
}
