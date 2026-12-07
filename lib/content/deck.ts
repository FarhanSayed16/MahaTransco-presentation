export const DECK_IDS = ["officers", "trainees"] as const
export type DeckId = (typeof DECK_IDS)[number]

export function isDeckId(value: string): value is DeckId {
  return (DECK_IDS as readonly string[]).includes(value)
}
