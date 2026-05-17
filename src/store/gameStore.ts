import { create } from 'zustand'
import type {
  Character,
  GameEvent,
  Screen,
  SpeechBubble,
} from '../types'
import { initialCharacters } from '../data/initialCharacters'

type GameState = {
  screen: Screen
  characters: Character[]
  events: GameEvent[]
  gameMinute: number
  speedScale: number
  selectedCharacterId: string | null
  speechBubbles: Record<string, SpeechBubble>
  dialogTarget: string | null

  setScreen: (s: Screen) => void
  addCharacter: (c: Character) => void
  updateCharacter: (id: string, updater: (c: Character) => Character) => void
  setCharacters: (cs: Character[]) => void
  selectCharacter: (id: string | null) => void
  openDialog: (id: string | null) => void
  pushEvent: (e: Omit<GameEvent, 'id' | 'timestamp'>) => void
  showSpeech: (charId: string, bubble: SpeechBubble) => void
  clearOldSpeech: (now: number) => void
  tickMinute: (mins: number) => void
  setSpeed: (n: number) => void
}

export const useGameStore = create<GameState>((set) => ({
  screen: 'title',
  characters: initialCharacters,
  events: [],
  gameMinute: 8 * 60,
  speedScale: 1,
  selectedCharacterId: null,
  speechBubbles: {},
  dialogTarget: null,

  setScreen: (s) => set({ screen: s }),

  addCharacter: (c) =>
    set((st) => ({ characters: [...st.characters, c] })),

  updateCharacter: (id, updater) =>
    set((st) => ({
      characters: st.characters.map((c) => (c.id === id ? updater(c) : c)),
    })),

  setCharacters: (cs) => set({ characters: cs }),

  selectCharacter: (id) => set({ selectedCharacterId: id }),

  openDialog: (id) => set({ dialogTarget: id }),

  pushEvent: (e) =>
    set((st) => ({
      events: [
        {
          ...e,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: st.gameMinute,
        },
        ...st.events,
      ].slice(0, 80),
    })),

  showSpeech: (charId, bubble) =>
    set((st) => ({ speechBubbles: { ...st.speechBubbles, [charId]: bubble } })),

  clearOldSpeech: (now) =>
    set((st) => {
      const next: Record<string, SpeechBubble> = {}
      let changed = false
      for (const [id, b] of Object.entries(st.speechBubbles)) {
        if (b.until > now) next[id] = b
        else changed = true
      }
      return changed ? { speechBubbles: next } : {}
    }),

  tickMinute: (mins) =>
    set((st) => ({ gameMinute: (st.gameMinute + mins) % 1440 })),

  setSpeed: (n) => set({ speedScale: n }),
}))

export function formatClock(minute: number): string {
  const h = Math.floor(minute / 60)
  const m = Math.floor(minute % 60)
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}

export function timeOfDay(
  minute: number,
): 'morning' | 'noon' | 'evening' | 'night' {
  const h = minute / 60
  if (h < 6) return 'night'
  if (h < 11) return 'morning'
  if (h < 17) return 'noon'
  if (h < 20) return 'evening'
  return 'night'
}
