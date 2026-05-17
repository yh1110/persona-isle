import type { Character, SpeechBubble } from '../types'
import {
  SPEECH_BY_ACTIVITY,
  SPEECH_BY_MOOD,
  STYLE_DECORATORS,
  pickLine,
} from '../data/speechBank'

const SPEECH_DURATION_MS = 3800

export function autoSpeechFor(c: Character, now: number): SpeechBubble | null {
  const baseChance = 0.012 + c.personality.extraversion * 0.018
  if (Math.random() > baseChance) return null

  const moodLines = SPEECH_BY_MOOD[c.mood]
  const activityLines = SPEECH_BY_ACTIVITY[c.activity]
  const pool = Math.random() < 0.55 ? moodLines : activityLines
  const raw = pickLine(pool)
  const text = STYLE_DECORATORS[c.voice.speechStyle](raw)

  return {
    text,
    until: now + SPEECH_DURATION_MS,
    emotion: c.mood,
  }
}

export function relationshipSpeech(
  c: Character,
  other: Character,
  now: number,
  kind: 'friend' | 'love' | 'fight',
): SpeechBubble {
  let text = ''
  switch (kind) {
    case 'friend':
      text = `${other.name}と仲良くなった気がする`
      break
    case 'love':
      text = `…${other.name}のこと、好きかも`
      break
    case 'fight':
      text = `${other.name}とちょっと険悪…`
      break
  }
  text = STYLE_DECORATORS[c.voice.speechStyle](text)
  return { text, until: now + 4500, emotion: kind === 'fight' ? 'angry' : 'happy' }
}
