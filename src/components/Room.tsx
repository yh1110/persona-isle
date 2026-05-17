import type { FurnitureSpot } from '../types'
import { FURNITURE_SPOTS } from '../data/furniture'

const ROOM_WIDTH = 10
const ROOM_DEPTH = 8
const WALL_HEIGHT = 3
const FLOOR_COLOR = '#d8b48a'
const WALL_COLOR = '#f3ecdc'
const RUG_COLOR = '#d77a7a'

export function Room() {
  return (
    <group>
      {/* floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial color={FLOOR_COLOR} />
      </mesh>

      {/* walls */}
      <mesh
        position={[0, WALL_HEIGHT / 2, -ROOM_DEPTH / 2]}
        receiveShadow
      >
        <boxGeometry args={[ROOM_WIDTH, WALL_HEIGHT, 0.2]} />
        <meshStandardMaterial color={WALL_COLOR} />
      </mesh>
      <mesh
        position={[-ROOM_WIDTH / 2, WALL_HEIGHT / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <boxGeometry args={[ROOM_DEPTH, WALL_HEIGHT, 0.2]} />
        <meshStandardMaterial color={WALL_COLOR} />
      </mesh>
      <mesh
        position={[ROOM_WIDTH / 2, WALL_HEIGHT / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <boxGeometry args={[ROOM_DEPTH, WALL_HEIGHT, 0.2]} />
        <meshStandardMaterial color={WALL_COLOR} />
      </mesh>

      {/* window on back wall */}
      <mesh position={[0, 1.5, -ROOM_DEPTH / 2 + 0.11]}>
        <boxGeometry args={[2.4, 1.4, 0.05]} />
        <meshStandardMaterial
          color="#a0d8ef"
          emissive="#a0d8ef"
          emissiveIntensity={0.25}
        />
      </mesh>
      <mesh position={[0, 1.5, -ROOM_DEPTH / 2 + 0.12]}>
        <boxGeometry args={[2.5, 0.05, 0.07]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 1.5, -ROOM_DEPTH / 2 + 0.12]}>
        <boxGeometry args={[0.05, 1.45, 0.07]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* furniture */}
      {FURNITURE_SPOTS.map((f) => (
        <FurniturePiece key={f.kind} spot={f} />
      ))}
    </group>
  )
}

function FurniturePiece({ spot }: { spot: FurnitureSpot }) {
  const { kind, position } = spot
  switch (kind) {
    case 'bed':
      return (
        <group position={[position.x, 0, position.z]}>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.3, 1.8]} />
            <meshStandardMaterial color="#bf8a6a" />
          </mesh>
          <mesh position={[0, 0.4, -0.6]} castShadow>
            <boxGeometry args={[1.1, 0.12, 0.5]} />
            <meshStandardMaterial color="#f5f3e3" />
          </mesh>
          <mesh position={[0, 0.36, 0.2]} castShadow>
            <boxGeometry args={[1.05, 0.05, 1.0]} />
            <meshStandardMaterial color="#92c4d5" />
          </mesh>
        </group>
      )
    case 'table':
      return (
        <group position={[position.x, 0, position.z]}>
          <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.08, 1.2]} />
            <meshStandardMaterial color="#a87454" />
          </mesh>
          {[
            [-0.5, 0.3, -0.5],
            [0.5, 0.3, -0.5],
            [-0.5, 0.3, 0.5],
            [0.5, 0.3, 0.5],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]} castShadow>
              <boxGeometry args={[0.08, 0.55, 0.08]} />
              <meshStandardMaterial color="#a87454" />
            </mesh>
          ))}
          <mesh position={[0.18, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.08, 24]} />
            <meshStandardMaterial color="#f9d77e" />
          </mesh>
        </group>
      )
    case 'sofa':
      return (
        <group position={[position.x, 0, position.z]}>
          <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.4, 0.9]} />
            <meshStandardMaterial color="#c47c8a" />
          </mesh>
          <mesh position={[0, 0.6, -0.35]} castShadow>
            <boxGeometry args={[1.6, 0.6, 0.2]} />
            <meshStandardMaterial color="#c47c8a" />
          </mesh>
          <mesh position={[-0.8, 0.55, 0]} castShadow>
            <boxGeometry args={[0.18, 0.55, 0.9]} />
            <meshStandardMaterial color="#b66a78" />
          </mesh>
          <mesh position={[0.8, 0.55, 0]} castShadow>
            <boxGeometry args={[0.18, 0.55, 0.9]} />
            <meshStandardMaterial color="#b66a78" />
          </mesh>
        </group>
      )
    case 'shelf':
      return (
        <group position={[position.x, 0, position.z]}>
          <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 1.4, 0.32]} />
            <meshStandardMaterial color="#8a6440" />
          </mesh>
          {[0.25, 0.7, 1.15].map((y, i) => (
            <mesh key={i} position={[0, y, 0.05]}>
              <boxGeometry args={[1.05, 0.04, 0.25]} />
              <meshStandardMaterial color="#a88460" />
            </mesh>
          ))}
          {/* books */}
          {[0, 1, 2].map((row) =>
            [-0.4, -0.2, 0, 0.2, 0.4].map((x, i) => (
              <mesh
                key={`${row}-${i}`}
                position={[x, 0.4 + row * 0.45, 0.06]}
                castShadow
              >
                <boxGeometry args={[0.12, 0.32, 0.18]} />
                <meshStandardMaterial
                  color={
                    ['#c44', '#4a8', '#48c', '#c8a', '#8a4', '#a64'][
                      (row * 5 + i) % 6
                    ]
                  }
                />
              </mesh>
            )),
          )}
        </group>
      )
    case 'rug':
      return (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[position.x, 0.01, position.z]}
          receiveShadow
        >
          <circleGeometry args={[2, 32]} />
          <meshStandardMaterial color={RUG_COLOR} />
        </mesh>
      )
  }
}
