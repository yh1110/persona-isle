import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei'
import { useGameStore } from '../store/gameStore'
import { CharacterModel } from './CharacterModel'
import type {
  Appearance,
  Character,
  Gender,
  HairStyle,
  Personality,
  SpeechStyle,
} from '../types'

const SKIN_PALETTE = [
  '#ffe5d0', '#ffd9b6', '#f8d6b8', '#f0c39a',
  '#e0a578', '#c08458', '#9a663e', '#6e4729',
]
const HAIR_PALETTE = [
  '#1a1a1a', '#3a2a1a', '#5b3a1f', '#7a4a25',
  '#a06430', '#c0a060', '#e6d2a0', '#a0c8e8',
  '#d56a98', '#7a4a8a', '#3a5fa8', '#6a8a4a',
]
const EYE_PALETTE = [
  '#1a1a1a', '#3a2a1a', '#4a3a2a', '#2a5a8a',
  '#3a7a4a', '#7a4a3a', '#5a3a8a',
]
const OUTFIT_PALETTE = [
  '#ff8fb1', '#f06b6b', '#f9c74f', '#90be6d',
  '#5fbf9b', '#3a7ab8', '#6a4ab8', '#4a4a4a',
  '#f3ecdc', '#222831',
]
const PANTS_PALETTE = [
  '#2a2a2a', '#4a4a4a', '#3a5fa8', '#6a4a25',
  '#7a4a8a', '#a87454', '#5fbf9b', '#222831',
]

const HAIR_STYLES: { id: HairStyle; label: string }[] = [
  { id: 'short', label: 'ショート' },
  { id: 'long', label: 'ロング' },
  { id: 'bob', label: 'ボブ' },
  { id: 'spiky', label: 'ツンツン' },
  { id: 'ponytail', label: 'ポニテ' },
  { id: 'bald', label: 'スキン' },
]

const STYLES: { id: SpeechStyle; label: string }[] = [
  { id: 'casual', label: 'ふつう' },
  { id: 'polite', label: 'ていねい' },
  { id: 'gal', label: 'ギャル' },
  { id: 'kansai', label: '関西弁' },
  { id: 'cool', label: 'クール' },
  { id: 'cute', label: 'かわいい' },
]

const GENDERS: { id: Gender; label: string }[] = [
  { id: 'female', label: '女性' },
  { id: 'male', label: '男性' },
  { id: 'nb', label: 'その他' },
]

const RANDOM_NAMES = [
  'カイ', 'ハル', 'ナギ', 'リコ', 'ノエ', 'ユキ', 'タオ', 'シン',
  'マナ', 'ライ', 'アオ', 'コハ', 'ヒナ', 'ジン', 'ミナ',
]

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomAppearance(): Appearance {
  return {
    skinColor: rand(SKIN_PALETTE),
    hairColor: rand(HAIR_PALETTE),
    hairStyle: rand(HAIR_STYLES).id,
    eyeColor: rand(EYE_PALETTE),
    outfitColor: rand(OUTFIT_PALETTE),
    pantsColor: rand(PANTS_PALETTE),
    bodyHeight: 0.85 + Math.random() * 0.35,
    bodyWidth: 0.85 + Math.random() * 0.3,
    headSize: 0.95 + Math.random() * 0.2,
  }
}

function randomPersonality(): Personality {
  return {
    extraversion: Math.random(),
    agreeableness: Math.random(),
    conscientiousness: Math.random(),
    neuroticism: Math.random(),
    openness: Math.random(),
  }
}

export function CharacterCreator() {
  const addCharacter = useGameStore((s) => s.addCharacter)
  const setScreen = useGameStore((s) => s.setScreen)

  const [name, setName] = useState('')
  const [gender, setGender] = useState<Gender>('female')
  const [age, setAge] = useState(24)
  const [appearance, setAppearance] = useState<Appearance>(randomAppearance)
  const [personality, setPersonality] = useState<Personality>(randomPersonality)
  const [speechStyle, setSpeechStyle] = useState<SpeechStyle>('casual')
  const [job, setJob] = useState('')
  const [hobby, setHobby] = useState('')
  const [favoriteFood, setFavoriteFood] = useState('')
  const [hometown, setHometown] = useState('')
  const [catchphrase, setCatchphrase] = useState('')

  const previewCharacter: Character = useMemo(
    () => ({
      id: 'preview',
      name: name || 'なまえ',
      age,
      gender,
      appearance,
      personality,
      voice: { pitch: 0.5, speed: 0.5, speechStyle },
      needs: { hunger: 80, energy: 80, social: 80, fun: 80 },
      persona: { job, hobby, favoriteFood, hometown, catchphrase },
      mood: 'happy',
      activity: 'idle',
      position: { x: 0, z: 0 },
      facing: 0,
      relationships: {},
      affinityToPlayer: 50,
      createdAt: Date.now(),
    }),
    [name, age, gender, appearance, personality, speechStyle, job, hobby, favoriteFood, hometown, catchphrase],
  )

  const onRandomize = () => {
    setAppearance(randomAppearance())
    setPersonality(randomPersonality())
    if (!name) setName(rand(RANDOM_NAMES))
  }

  const onSubmit = () => {
    const id = (name || rand(RANDOM_NAMES)).toLowerCase().replace(/\s+/g, '') + '-' + Math.random().toString(36).slice(2, 6)
    const finalName = name || rand(RANDOM_NAMES)
    addCharacter({
      id,
      name: finalName,
      age,
      gender,
      appearance,
      personality,
      voice: { pitch: 0.5, speed: 0.5, speechStyle },
      needs: { hunger: 80, energy: 80, social: 70, fun: 75 },
      persona: { job, hobby, favoriteFood, hometown, catchphrase },
      mood: 'excited',
      activity: 'idle',
      position: { x: (Math.random() - 0.5) * 4, z: (Math.random() - 0.5) * 3 },
      facing: 0,
      relationships: {},
      affinityToPlayer: 30,
      createdAt: Date.now(),
    })
    setScreen('island')
  }

  return (
    <div className="creator">
      <div className="creator-preview">
        <Canvas shadows camera={{ position: [0, 1.2, 3.4], fov: 35 }}>
          <ambientLight intensity={0.7} />
          <directionalLight
            position={[3, 6, 4]}
            intensity={1.1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <Environment preset="apartment" />
          <ContactShadows position={[0, 0, 0]} opacity={0.5} blur={2} scale={4} />
          <CharacterModel character={previewCharacter} />
          <OrbitControls
            enablePan={false}
            minDistance={2}
            maxDistance={5}
            target={[0, 1, 0]}
            autoRotate
            autoRotateSpeed={1.2}
          />
        </Canvas>

        <div className="preview-overlay">
          <button className="title-btn" onClick={onRandomize}>
            🎲 ランダム
          </button>
        </div>
      </div>

      <div className="creator-form">
        <div className="form-head">
          <h2>住人を作る</h2>
          <button className="link-btn" onClick={() => setScreen('title')}>← タイトルへ</button>
        </div>

        <Section title="基本">
          <Field label="名前">
            <input
              type="text"
              value={name}
              maxLength={12}
              placeholder="例: ナギ"
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field label="性別">
            <div className="seg">
              {GENDERS.map((g) => (
                <button
                  key={g.id}
                  className={'seg-btn' + (gender === g.id ? ' active' : '')}
                  onClick={() => setGender(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </Field>
          <Field label={`年齢 (${age})`}>
            <input
              type="range"
              min={10}
              max={80}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
            />
          </Field>
          <Field label="口調">
            <div className="seg seg-wrap">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  className={'seg-btn' + (speechStyle === s.id ? ' active' : '')}
                  onClick={() => setSpeechStyle(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Field>
        </Section>

        <Section title="顔と髪">
          <Field label="肌">
            <Palette
              palette={SKIN_PALETTE}
              value={appearance.skinColor}
              onPick={(c) => setAppearance({ ...appearance, skinColor: c })}
            />
          </Field>
          <Field label="髪型">
            <div className="seg seg-wrap">
              {HAIR_STYLES.map((h) => (
                <button
                  key={h.id}
                  className={'seg-btn' + (appearance.hairStyle === h.id ? ' active' : '')}
                  onClick={() => setAppearance({ ...appearance, hairStyle: h.id })}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </Field>
          <Field label="髪色">
            <Palette
              palette={HAIR_PALETTE}
              value={appearance.hairColor}
              onPick={(c) => setAppearance({ ...appearance, hairColor: c })}
            />
          </Field>
          <Field label="目の色">
            <Palette
              palette={EYE_PALETTE}
              value={appearance.eyeColor}
              onPick={(c) => setAppearance({ ...appearance, eyeColor: c })}
            />
          </Field>
          <Field label={`頭の大きさ (${appearance.headSize.toFixed(2)})`}>
            <input
              type="range"
              min={0.9}
              max={1.25}
              step={0.01}
              value={appearance.headSize}
              onChange={(e) => setAppearance({ ...appearance, headSize: Number(e.target.value) })}
            />
          </Field>
        </Section>

        <Section title="体と服">
          <Field label="服">
            <Palette
              palette={OUTFIT_PALETTE}
              value={appearance.outfitColor}
              onPick={(c) => setAppearance({ ...appearance, outfitColor: c })}
            />
          </Field>
          <Field label="ズボン">
            <Palette
              palette={PANTS_PALETTE}
              value={appearance.pantsColor}
              onPick={(c) => setAppearance({ ...appearance, pantsColor: c })}
            />
          </Field>
          <Field label={`身長 (${appearance.bodyHeight.toFixed(2)})`}>
            <input
              type="range"
              min={0.8}
              max={1.25}
              step={0.01}
              value={appearance.bodyHeight}
              onChange={(e) => setAppearance({ ...appearance, bodyHeight: Number(e.target.value) })}
            />
          </Field>
          <Field label={`横幅 (${appearance.bodyWidth.toFixed(2)})`}>
            <input
              type="range"
              min={0.8}
              max={1.25}
              step={0.01}
              value={appearance.bodyWidth}
              onChange={(e) => setAppearance({ ...appearance, bodyWidth: Number(e.target.value) })}
            />
          </Field>
        </Section>

        <Section title="性格 (ビッグ5)">
          <PersonalitySlider
            label="外向性 (内 ⇄ 外)"
            value={personality.extraversion}
            onChange={(v) => setPersonality({ ...personality, extraversion: v })}
          />
          <PersonalitySlider
            label="協調性 (競 ⇄ 協)"
            value={personality.agreeableness}
            onChange={(v) => setPersonality({ ...personality, agreeableness: v })}
          />
          <PersonalitySlider
            label="勤勉性 (自由 ⇄ 真面目)"
            value={personality.conscientiousness}
            onChange={(v) => setPersonality({ ...personality, conscientiousness: v })}
          />
          <PersonalitySlider
            label="情緒安定 (繊細 ⇄ 安定)"
            value={1 - personality.neuroticism}
            onChange={(v) => setPersonality({ ...personality, neuroticism: 1 - v })}
          />
          <PersonalitySlider
            label="開放性 (保守 ⇄ 開放)"
            value={personality.openness}
            onChange={(v) => setPersonality({ ...personality, openness: v })}
          />
        </Section>

        <Section title="ペルソナ (任意)">
          <Field label="職業">
            <input value={job} onChange={(e) => setJob(e.target.value)} placeholder="例: カフェ店員" />
          </Field>
          <Field label="趣味">
            <input value={hobby} onChange={(e) => setHobby(e.target.value)} placeholder="例: 映画" />
          </Field>
          <Field label="好物">
            <input value={favoriteFood} onChange={(e) => setFavoriteFood(e.target.value)} />
          </Field>
          <Field label="出身">
            <input value={hometown} onChange={(e) => setHometown(e.target.value)} />
          </Field>
          <Field label="口ぐせ">
            <input value={catchphrase} onChange={(e) => setCatchphrase(e.target.value)} placeholder="例: ま、なんとかなるでしょ" />
          </Field>
        </Section>

        <div className="creator-footer">
          <button className="title-btn primary" onClick={onSubmit}>
            🌱 島に住まわせる
          </button>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="section">
      <div className="section-title">{title}</div>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
    </label>
  )
}

function Palette({
  palette,
  value,
  onPick,
}: {
  palette: string[]
  value: string
  onPick: (c: string) => void
}) {
  return (
    <div className="palette">
      {palette.map((c) => (
        <button
          key={c}
          className={'swatch' + (value === c ? ' active' : '')}
          style={{ background: c }}
          onClick={() => onPick(c)}
        />
      ))}
    </div>
  )
}

function PersonalitySlider({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <Field label={label}>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </Field>
  )
}
