import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Sky,
} from '@react-three/drei'
import { useEffect, useRef } from 'react'
import { useGameStore, timeOfDay } from '../store/gameStore'
import { Room } from './Room'
import { CharacterModel } from './CharacterModel'
import { SpeechBubble, Nameplate } from './SpeechBubble'
import { tickCharacter, maybeRelationshipTick } from '../sim/tick'
import { autoSpeechFor, relationshipSpeech } from '../sim/speech'

const TICK_INTERVAL_MS = 100

export function Scene() {
  const characters = useGameStore((s) => s.characters)
  const speechBubbles = useGameStore((s) => s.speechBubbles)
  const selected = useGameStore((s) => s.selectedCharacterId)
  const select = useGameStore((s) => s.selectCharacter)
  const updateCharacter = useGameStore((s) => s.updateCharacter)
  const tickMinute = useGameStore((s) => s.tickMinute)
  const showSpeech = useGameStore((s) => s.showSpeech)
  const clearOldSpeech = useGameStore((s) => s.clearOldSpeech)
  const pushEvent = useGameStore((s) => s.pushEvent)
  const speedScale = useGameStore((s) => s.speedScale)
  const minute = useGameStore((s) => s.gameMinute)
  const tod = timeOfDay(minute)

  // run simulation outside the canvas (decoupled from frame rate)
  const lastTickRef = useRef(performance.now())
  useEffect(() => {
    const interval = setInterval(() => {
      const now = performance.now()
      const dtSec = ((now - lastTickRef.current) / 1000) * speedScale
      lastTickRef.current = now

      const state = useGameStore.getState()
      const minute = state.gameMinute
      const isNight = minute < 6 * 60 || minute >= 22 * 60

      const cs = state.characters
      const newList = cs.map((c) =>
        tickCharacter(c, { dt: dtSec, now, isNight }, cs),
      )

      // relationships
      for (let i = 0; i < newList.length; i++) {
        for (let j = i + 1; j < newList.length; j++) {
          const r = maybeRelationshipTick(newList[i], newList[j])
          if (!r.meet) continue
          const aId = newList[i].id
          const bId = newList[j].id
          const aRel = (newList[i].relationships[bId] ?? 0) + r.aDelta * dtSec
          const bRel = (newList[j].relationships[aId] ?? 0) + r.bDelta * dtSec
          newList[i] = {
            ...newList[i],
            relationships: { ...newList[i].relationships, [bId]: aRel },
          }
          newList[j] = {
            ...newList[j],
            relationships: { ...newList[j].relationships, [aId]: bRel },
          }
          // threshold events
          const wasA = cs[i].relationships[bId] ?? 0
          if (wasA < 50 && aRel >= 50) {
            pushEvent({
              characterIds: [aId, bId],
              kind: 'friend',
              text: `${newList[i].name}と${newList[j].name}が仲良くなった！`,
            })
            showSpeech(aId, relationshipSpeech(newList[i], newList[j], now, 'friend'))
          }
          if (wasA < 80 && aRel >= 80) {
            pushEvent({
              characterIds: [aId, bId],
              kind: 'love',
              text: `${newList[i].name}は${newList[j].name}に恋しているみたい…`,
            })
            showSpeech(aId, relationshipSpeech(newList[i], newList[j], now, 'love'))
          }
          if (wasA > -30 && aRel <= -30) {
            pushEvent({
              characterIds: [aId, bId],
              kind: 'fight',
              text: `${newList[i].name}と${newList[j].name}が険悪なムード…`,
            })
            showSpeech(aId, relationshipSpeech(newList[i], newList[j], now, 'fight'))
          }
        }
      }

      // auto speech
      for (const c of newList) {
        const bubble = autoSpeechFor(c, now)
        if (bubble) {
          showSpeech(c.id, bubble)
          pushEvent({
            characterIds: [c.id],
            kind: 'speak',
            text: `${c.name}: 「${bubble.text}」`,
          })
        }
      }

      // sync
      newList.forEach((c, idx) => {
        const prev = cs[idx]
        if (prev !== c) updateCharacter(c.id, () => c)
      })

      // advance game time
      tickMinute(dtSec * 6 * speedScale)
      clearOldSpeech(now)
    }, TICK_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [speedScale, updateCharacter, tickMinute, showSpeech, clearOldSpeech, pushEvent])

  const ambient = tod === 'night' ? 0.2 : tod === 'evening' ? 0.45 : 0.65
  const dirIntensity =
    tod === 'night' ? 0.2 : tod === 'evening' ? 0.7 : tod === 'morning' ? 1.0 : 1.2
  const skySunPosition: [number, number, number] =
    tod === 'night'
      ? [0, -1, 0]
      : tod === 'morning'
      ? [10, 4, -10]
      : tod === 'evening'
      ? [-10, 2, -10]
      : [0, 10, 0]

  return (
    <Canvas
      shadows
      camera={{ position: [0, 6.5, 8.5], fov: 45 }}
      onPointerMissed={() => select(null)}
      style={{ background: tod === 'night' ? '#101830' : '#cfe4ef' }}
    >
      <ambientLight intensity={ambient} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={dirIntensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <hemisphereLight
        args={[
          tod === 'night' ? '#5560aa' : '#ffd9aa',
          tod === 'night' ? '#101020' : '#a0a070',
          0.5,
        ]}
      />
      <Sky sunPosition={skySunPosition} />
      <Environment preset="apartment" />
      <Room />
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.4}
        scale={14}
        blur={2.4}
        far={5}
      />
      {characters.map((c) => (
        <group key={c.id}>
          <CharacterModel
            character={c}
            onClick={() => select(c.id)}
            isSelected={selected === c.id}
          />
          <Nameplate character={c} />
          {speechBubbles[c.id] && (
            <SpeechBubble character={c} bubble={speechBubbles[c.id]!} />
          )}
        </group>
      ))}
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 1, 0]}
      />
    </Canvas>
  )
}
