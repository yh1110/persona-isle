import { useGameStore } from '../store/gameStore'
import { REPLIES, STYLE_DECORATORS, pickLine } from '../data/speechBank'
import type { ReplyTopic } from '../data/speechBank'

const SPEECH_DURATION_MS = 4500

const TOPICS: { id: ReplyTopic; label: string; emoji: string }[] = [
  { id: 'small_talk', label: '雑談する', emoji: '💬' },
  { id: 'ask_feeling', label: '調子を聞く', emoji: '❓' },
  { id: 'compliment', label: 'ほめる', emoji: '✨' },
  { id: 'gift', label: 'プレゼント', emoji: '🎁' },
  { id: 'invite', label: '遊びに誘う', emoji: '🚶' },
]

export function ActionPanel() {
  const characters = useGameStore((s) => s.characters)
  const selected = useGameStore((s) => s.selectedCharacterId)
  const updateCharacter = useGameStore((s) => s.updateCharacter)
  const showSpeech = useGameStore((s) => s.showSpeech)
  const pushEvent = useGameStore((s) => s.pushEvent)
  const select = useGameStore((s) => s.selectCharacter)

  if (!selected) return null
  const character = characters.find((c) => c.id === selected)
  if (!character) return null

  const onAct = (topic: ReplyTopic) => {
    const reply = REPLIES[topic]
    const line = pickLine(reply.lines[character.voice.speechStyle])
    const text = STYLE_DECORATORS[character.voice.speechStyle](line)
    const delta = reply.affinityDelta
    updateCharacter(character.id, (c) => ({
      ...c,
      affinityToPlayer: Math.max(-100, Math.min(100, c.affinityToPlayer + delta)),
      needs: {
        ...c.needs,
        social: Math.min(100, c.needs.social + 8),
        fun: Math.min(100, c.needs.fun + 4),
      },
    }))
    showSpeech(character.id, {
      text,
      until: performance.now() + SPEECH_DURATION_MS,
      emotion: 'happy',
    })
    pushEvent({
      characterIds: [character.id],
      kind: topic === 'gift' ? 'gift' : 'speak',
      text: `${character.name}: 「${text}」`,
    })
  }

  return (
    <div className="action-panel">
      <div className="action-head">
        <div
          className="action-avatar"
          style={{ background: character.appearance.skinColor }}
        >
          <div
            className="action-hair"
            style={{ background: character.appearance.hairColor }}
          />
        </div>
        <div className="action-meta">
          <div className="action-name">{character.name}</div>
          <div className="action-sub">
            {character.persona.job ?? '住人'} ・ {character.age}歳
          </div>
          <div className="action-affinity">
            <span>あなたへの好感度</span>
            <div className="affinity-bar">
              <div
                className="affinity-fill"
                style={{
                  width: `${50 + character.affinityToPlayer / 2}%`,
                  background:
                    character.affinityToPlayer > 60
                      ? '#e76b9a'
                      : character.affinityToPlayer > 20
                      ? '#5fbf7a'
                      : character.affinityToPlayer > -20
                      ? '#b5b5b5'
                      : '#4a4a4a',
                }}
              />
            </div>
            <span className="affinity-num">{character.affinityToPlayer}</span>
          </div>
        </div>
        <button className="close-btn" onClick={() => select(null)}>
          ✕
        </button>
      </div>

      <div className="action-buttons">
        {TOPICS.map((t) => (
          <button key={t.id} className="action-btn" onClick={() => onAct(t.id)}>
            <span className="action-emoji">{t.emoji}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="action-profile">
        {character.persona.catchphrase && (
          <div className="quote">「{character.persona.catchphrase}」</div>
        )}
        <div className="profile-grid">
          <ProfileField label="出身" value={character.persona.hometown} />
          <ProfileField label="誕生日" value={character.persona.birthday} />
          <ProfileField label="趣味" value={character.persona.hobby} />
          <ProfileField label="好物" value={character.persona.favoriteFood} />
        </div>
      </div>
    </div>
  )
}

function ProfileField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="profile-field">
      <span className="profile-label">{label}</span>
      <span className="profile-value">{value ?? '—'}</span>
    </div>
  )
}
