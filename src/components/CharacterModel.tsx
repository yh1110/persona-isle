import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import type { Character } from '../types'

type Props = {
  character: Character
  onClick?: () => void
  isSelected?: boolean
}

export function CharacterModel({ character, onClick, isSelected }: Props) {
  const groupRef = useRef<Group>(null)
  const armLRef = useRef<Group>(null)
  const armRRef = useRef<Group>(null)
  const legLRef = useRef<Group>(null)
  const legRRef = useRef<Group>(null)
  const bodyRef = useRef<Group>(null)
  const headRef = useRef<Group>(null)

  const { appearance: app } = character
  const heightScale = app.bodyHeight
  const widthScale = app.bodyWidth
  const headScale = app.headSize

  const mouthShape = useMemo(() => {
    switch (character.mood) {
      case 'happy':
      case 'excited':
        return { y: -0.04, scaleY: 0.6, scaleX: 1.0, rotation: 0 }
      case 'sad':
      case 'lonely':
        return { y: -0.06, scaleY: 0.6, scaleX: 0.7, rotation: Math.PI }
      case 'angry':
        return { y: -0.05, scaleY: 0.3, scaleX: 0.9, rotation: 0 }
      case 'tired':
      case 'hungry':
        return { y: -0.05, scaleY: 0.3, scaleX: 0.6, rotation: 0 }
      default:
        return { y: -0.05, scaleY: 0.25, scaleX: 0.8, rotation: 0 }
    }
  }, [character.mood])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (!groupRef.current) return

    groupRef.current.position.x = character.position.x
    groupRef.current.position.z = character.position.z
    groupRef.current.rotation.y = character.facing

    const walking = character.activity === 'walking'
    const sleeping = character.activity === 'sleeping'

    if (sleeping) {
      groupRef.current.rotation.x = -Math.PI / 2.4
      groupRef.current.position.y = 0.35
      groupRef.current.position.z = character.position.z - 0.3
      if (bodyRef.current) bodyRef.current.rotation.x = 0
      if (armLRef.current) armLRef.current.rotation.x = 0
      if (armRRef.current) armRRef.current.rotation.x = 0
      if (legLRef.current) legLRef.current.rotation.x = 0
      if (legRRef.current) legRRef.current.rotation.x = 0
      if (headRef.current) headRef.current.position.y = (0.95 + 0.55 / 2) * heightScale + 0.04
      return
    }

    groupRef.current.rotation.x = 0
    if (walking) {
      const swing = Math.sin(t * 8) * 0.5
      if (armLRef.current) armLRef.current.rotation.x = swing
      if (armRRef.current) armRRef.current.rotation.x = -swing
      if (legLRef.current) legLRef.current.rotation.x = -swing
      if (legRRef.current) legRRef.current.rotation.x = swing
      groupRef.current.position.y = Math.abs(Math.sin(t * 8)) * 0.06
    } else {
      const idle = Math.sin(t * 1.4) * 0.04
      groupRef.current.position.y = idle * 0.3
      if (armLRef.current) armLRef.current.rotation.x *= 0.85
      if (armRRef.current) armRRef.current.rotation.x *= 0.85
      if (legLRef.current) legLRef.current.rotation.x *= 0.85
      if (legRRef.current) legRRef.current.rotation.x *= 0.85
      if (character.activity === 'eating' && headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 3) * 0.18
      } else if (character.activity === 'reading' && headRef.current) {
        headRef.current.rotation.x = -0.4
      } else if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 1.4) * 0.04
      }
    }
  })

  const bodyHeight = 0.55 * heightScale
  const bodyRadius = 0.28 * widthScale
  const legHeight = 0.4 * heightScale
  const headRadius = 0.32 * headScale
  const headY = 0.95 * heightScale + bodyHeight / 2 + 0.04
  const bodyY = legHeight + bodyHeight / 2

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        e.stopPropagation()
        onClick?.()
      }}
    >
      {/* legs */}
      <group ref={legLRef} position={[-0.11 * widthScale, legHeight, 0]}>
        <mesh position={[0, -legHeight / 2, 0]} castShadow>
          <capsuleGeometry args={[0.08 * widthScale, legHeight * 0.65, 4, 8]} />
          <meshStandardMaterial color={app.pantsColor} />
        </mesh>
      </group>
      <group ref={legRRef} position={[0.11 * widthScale, legHeight, 0]}>
        <mesh position={[0, -legHeight / 2, 0]} castShadow>
          <capsuleGeometry args={[0.08 * widthScale, legHeight * 0.65, 4, 8]} />
          <meshStandardMaterial color={app.pantsColor} />
        </mesh>
      </group>

      {/* body */}
      <group ref={bodyRef} position={[0, bodyY, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[bodyRadius, bodyHeight * 0.55, 6, 12]} />
          <meshStandardMaterial color={app.outfitColor} />
        </mesh>
      </group>

      {/* arms */}
      <group
        ref={armLRef}
        position={[-bodyRadius - 0.04, bodyY + bodyHeight * 0.25, 0]}
      >
        <mesh position={[0, -0.18 * heightScale, 0]} castShadow>
          <capsuleGeometry args={[0.07 * widthScale, 0.34 * heightScale, 4, 8]} />
          <meshStandardMaterial color={app.outfitColor} />
        </mesh>
        <mesh position={[0, -0.38 * heightScale, 0]} castShadow>
          <sphereGeometry args={[0.075 * widthScale, 12, 12]} />
          <meshStandardMaterial color={app.skinColor} />
        </mesh>
      </group>
      <group
        ref={armRRef}
        position={[bodyRadius + 0.04, bodyY + bodyHeight * 0.25, 0]}
      >
        <mesh position={[0, -0.18 * heightScale, 0]} castShadow>
          <capsuleGeometry args={[0.07 * widthScale, 0.34 * heightScale, 4, 8]} />
          <meshStandardMaterial color={app.outfitColor} />
        </mesh>
        <mesh position={[0, -0.38 * heightScale, 0]} castShadow>
          <sphereGeometry args={[0.075 * widthScale, 12, 12]} />
          <meshStandardMaterial color={app.skinColor} />
        </mesh>
      </group>

      {/* head */}
      <group ref={headRef} position={[0, headY, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[headRadius, 32, 32]} />
          <meshStandardMaterial color={app.skinColor} />
        </mesh>

        {/* eyes (white) */}
        <mesh position={[-0.11 * headScale, 0.03, headRadius * 0.86]}>
          <sphereGeometry args={[0.055 * headScale, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.11 * headScale, 0.03, headRadius * 0.86]}>
          <sphereGeometry args={[0.055 * headScale, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        {/* eyes (iris) */}
        <mesh position={[-0.11 * headScale, 0.03, headRadius * 0.92]}>
          <sphereGeometry args={[0.028 * headScale, 12, 12]} />
          <meshStandardMaterial color={app.eyeColor} />
        </mesh>
        <mesh position={[0.11 * headScale, 0.03, headRadius * 0.92]}>
          <sphereGeometry args={[0.028 * headScale, 12, 12]} />
          <meshStandardMaterial color={app.eyeColor} />
        </mesh>

        {/* eyelids when tired/sleep */}
        {(character.activity === 'sleeping' ||
          character.mood === 'tired') && (
          <>
            <mesh position={[-0.11 * headScale, 0.04, headRadius * 0.94]}>
              <boxGeometry
                args={[0.11 * headScale, 0.02 * headScale, 0.005]}
              />
              <meshStandardMaterial color={app.skinColor} />
            </mesh>
            <mesh position={[0.11 * headScale, 0.04, headRadius * 0.94]}>
              <boxGeometry
                args={[0.11 * headScale, 0.02 * headScale, 0.005]}
              />
              <meshStandardMaterial color={app.skinColor} />
            </mesh>
          </>
        )}

        {/* mouth */}
        <mesh
          position={[0, mouthShape.y, headRadius * 0.92]}
          rotation={[0, 0, mouthShape.rotation]}
          scale={[mouthShape.scaleX, mouthShape.scaleY, 1]}
        >
          <torusGeometry args={[0.07 * headScale, 0.012 * headScale, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#a64550" />
        </mesh>

        {/* hair */}
        <HairMesh
          style={app.hairStyle}
          color={app.hairColor}
          headRadius={headRadius}
        />
      </group>

      {/* selection ring */}
      {isSelected && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.5, 32]} />
          <meshBasicMaterial color="#ffd24a" transparent opacity={0.85} />
        </mesh>
      )}
    </group>
  )
}

function HairMesh({
  style,
  color,
  headRadius,
}: {
  style: Character['appearance']['hairStyle']
  color: string
  headRadius: number
}) {
  switch (style) {
    case 'bald':
      return null
    case 'short':
      return (
        <mesh position={[0, headRadius * 0.35, 0]} castShadow>
          <sphereGeometry
            args={[headRadius * 1.02, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]}
          />
          <meshStandardMaterial color={color} />
        </mesh>
      )
    case 'long':
      return (
        <group>
          <mesh position={[0, headRadius * 0.3, 0]} castShadow>
            <sphereGeometry
              args={[headRadius * 1.05, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.65]}
            />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[0, -headRadius * 0.2, -headRadius * 0.5]} castShadow>
            <boxGeometry
              args={[headRadius * 1.7, headRadius * 1.4, headRadius * 0.35]}
            />
            <meshStandardMaterial color={color} />
          </mesh>
        </group>
      )
    case 'bob':
      return (
        <group>
          <mesh position={[0, headRadius * 0.3, 0]} castShadow>
            <sphereGeometry
              args={[headRadius * 1.07, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.75]}
            />
            <meshStandardMaterial color={color} />
          </mesh>
        </group>
      )
    case 'spiky':
      return (
        <group position={[0, headRadius * 0.55, 0]}>
          {[-0.18, -0.06, 0.06, 0.18].map((x, i) => (
            <mesh
              key={i}
              position={[x * headRadius * 2, 0.06, 0]}
              rotation={[0, 0, (Math.random() - 0.5) * 0.4]}
              castShadow
            >
              <coneGeometry args={[headRadius * 0.18, headRadius * 0.55, 6]} />
              <meshStandardMaterial color={color} />
            </mesh>
          ))}
          <mesh position={[0, -headRadius * 0.15, 0]}>
            <sphereGeometry
              args={[headRadius * 1.02, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.4]}
            />
            <meshStandardMaterial color={color} />
          </mesh>
        </group>
      )
    case 'ponytail':
      return (
        <group>
          <mesh position={[0, headRadius * 0.3, 0]} castShadow>
            <sphereGeometry
              args={[headRadius * 1.04, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]}
            />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh
            position={[0, -headRadius * 0.05, -headRadius * 0.85]}
            rotation={[0.4, 0, 0]}
            castShadow
          >
            <capsuleGeometry args={[headRadius * 0.18, headRadius * 0.85, 6, 12]} />
            <meshStandardMaterial color={color} />
          </mesh>
        </group>
      )
  }
}
