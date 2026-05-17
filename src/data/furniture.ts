import type { FurnitureSpot } from '../types'

export const FURNITURE_SPOTS: FurnitureSpot[] = [
  { kind: 'bed', position: { x: -3.0, z: -2.0 } },
  { kind: 'table', position: { x: 2.8, z: -2.0 } },
  { kind: 'sofa', position: { x: 2.8, z: 1.8 } },
  { kind: 'shelf', position: { x: -3.0, z: 1.8 } },
  { kind: 'rug', position: { x: 0, z: 0 } },
]

export const ROOM_BOUNDS = {
  minX: -4.2,
  maxX: 4.2,
  minZ: -3.2,
  maxZ: 3.2,
}
