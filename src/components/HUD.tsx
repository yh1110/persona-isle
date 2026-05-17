import { useGameStore, formatClock, timeOfDay } from '../store/gameStore'
import type { Character } from '../types'

export function HUD() {
  const characters = useGameStore((s) => s.characters)
  const events = useGameStore((s) => s.events)
  const selected = useGameStore((s) => s.selectedCharacterId)
  const select = useGameStore((s) => s.selectCharacter)
  const minute = useGameStore((s) => s.gameMinute)
  const speed = useGameStore((s) => s.speedScale)
  const setSpeed = useGameStore((s) => s.setSpeed)
  const setScreen = useGameStore((s) => s.setScreen)
  const tod = timeOfDay(minute)

  return (
    <>
      <div className="hud-top">
        <div className="hud-clock">
          <div className="hud-clock-time">{formatClock(minute)}</div>
          <div className="hud-clock-tod">{todLabel(tod)}</div>
        </div>
        <div className="hud-speed">
          <span>スピード</span>
          {[1, 3, 8].map((s) => (
            <button
              key={s}
              className={'speed-btn' + (speed === s ? ' active' : '')}
              onClick={() => setSpeed(s)}
            >
              x{s}
            </button>
          ))}
        </div>
        <button className="title-btn" onClick={() => setScreen('creator')}>
          ＋ 住人を作る
        </button>
      </div>

      <div className="hud-left">
        <div className="hud-section-title">住人 ({characters.length})</div>
        {characters.map((c) => (
          <CharacterRow
            key={c.id}
            character={c}
            active={selected === c.id}
            onSelect={() => select(c.id)}
          />
        ))}
      </div>

      <div className="hud-bottom">
        <div className="hud-section-title">島の記録</div>
        <div className="event-log">
          {events.length === 0 && <div className="event-empty">まだ何も起きてないよ…</div>}
          {events.slice(0, 12).map((e) => (
            <div className={'event-line event-' + e.kind} key={e.id}>
              {eventEmoji(e.kind)} {e.text}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function CharacterRow({
  character,
  active,
  onSelect,
}: {
  character: Character
  active: boolean
  onSelect: () => void
}) {
  return (
    <button
      className={'char-row' + (active ? ' active' : '')}
      onClick={onSelect}
    >
      <div
        className="char-row-avatar"
        style={{ background: character.appearance.skinColor }}
      >
        <div
          className="char-row-hair"
          style={{ background: character.appearance.hairColor }}
        />
      </div>
      <div className="char-row-meta">
        <div className="char-row-name">
          {character.name}{' '}
          <span className="char-row-job">{character.persona.job ?? ''}</span>
        </div>
        <div className="needs">
          <NeedBar label="食" value={character.needs.hunger} color="#e6a060" />
          <NeedBar label="眠" value={character.needs.energy} color="#9a7ed6" />
          <NeedBar label="楽" value={character.needs.fun} color="#e57396" />
          <NeedBar label="話" value={character.needs.social} color="#5fb5a4" />
        </div>
      </div>
    </button>
  )
}

function NeedBar({
  label,
  value,
  color,
}: {
  label: string
  value: number
  color: string
}) {
  return (
    <div className="need-bar" title={`${label} ${Math.round(value)}`}>
      <div className="need-bar-label">{label}</div>
      <div className="need-bar-track">
        <div
          className="need-bar-fill"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  )
}

function todLabel(tod: 'morning' | 'noon' | 'evening' | 'night') {
  switch (tod) {
    case 'morning':
      return '☀️ あさ'
    case 'noon':
      return '🌤 ひる'
    case 'evening':
      return '🌇 ゆうがた'
    case 'night':
      return '🌙 よる'
  }
}

function eventEmoji(kind: string) {
  switch (kind) {
    case 'friend':
      return '🤝'
    case 'love':
      return '💞'
    case 'fight':
      return '⚡'
    case 'speak':
      return '💬'
    case 'gift':
      return '🎁'
    default:
      return '·'
  }
}
