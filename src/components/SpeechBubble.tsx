import { Html } from '@react-three/drei'
import type { Character, SpeechBubble as SpeechBubbleData } from '../types'

type Props = {
  character: Character
  bubble: SpeechBubbleData
}

export function SpeechBubble({ character, bubble }: Props) {
  const headY = 0.95 * character.appearance.bodyHeight + 0.55 * character.appearance.bodyHeight + 0.7
  return (
    <Html
      position={[character.position.x, headY, character.position.z]}
      center
      distanceFactor={6}
      zIndexRange={[10, 0]}
      style={{ pointerEvents: 'none' }}
    >
      <div className="speech-bubble">{bubble.text}</div>
    </Html>
  )
}

export function Nameplate({ character }: { character: Character }) {
  const headY =
    0.95 * character.appearance.bodyHeight + 0.55 * character.appearance.bodyHeight + 0.45
  return (
    <Html
      position={[character.position.x, headY, character.position.z]}
      center
      distanceFactor={9}
      style={{ pointerEvents: 'none' }}
    >
      <div className="nameplate">
        <span className="nameplate-name">{character.name}</span>
        <span className="nameplate-mood">{moodEmoji(character.mood)}</span>
      </div>
    </Html>
  )
}

function moodEmoji(mood: Character['mood']) {
  switch (mood) {
    case 'happy':
      return '😊'
    case 'excited':
      return '✨'
    case 'sad':
      return '🥺'
    case 'angry':
      return '😠'
    case 'tired':
      return '😪'
    case 'hungry':
      return '🍽️'
    case 'lonely':
      return '💭'
    default:
      return '🙂'
  }
}
