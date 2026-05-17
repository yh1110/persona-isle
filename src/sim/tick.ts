import type { ActivityKind, Character, Furniture, Needs } from '../types'
import { FURNITURE_SPOTS, ROOM_BOUNDS } from '../data/furniture'

const NEED_DECAY = {
  hunger: 0.9,
  energy: 0.55,
  social: 0.7,
  fun: 0.65,
}

const NEED_REFILL = {
  hunger: 14,
  energy: 11,
  social: 12,
  fun: 10,
}

type NeedKey = keyof Needs

function lowestNeed(needs: Needs): NeedKey {
  const entries = Object.entries(needs) as [NeedKey, number][]
  entries.sort((a, b) => a[1] - b[1])
  return entries[0][0]
}

function furnitureFor(need: NeedKey): Furniture {
  switch (need) {
    case 'hunger':
      return 'table'
    case 'energy':
      return 'bed'
    case 'fun':
      return 'shelf'
    case 'social':
      return 'sofa'
  }
}

function activityFor(need: NeedKey): ActivityKind {
  switch (need) {
    case 'hunger':
      return 'eating'
    case 'energy':
      return 'sleeping'
    case 'fun':
      return 'reading'
    case 'social':
      return 'chatting'
  }
}

function spotOf(furniture: Furniture) {
  return FURNITURE_SPOTS.find((f) => f.kind === furniture)!.position
}

function clampToRoom(p: { x: number; z: number }) {
  return {
    x: Math.max(ROOM_BOUNDS.minX, Math.min(ROOM_BOUNDS.maxX, p.x)),
    z: Math.max(ROOM_BOUNDS.minZ, Math.min(ROOM_BOUNDS.maxZ, p.z)),
  }
}

export type TickContext = {
  dt: number
  now: number
  isNight: boolean
}

export function tickCharacter(
  c: Character,
  ctx: TickContext,
  _allCharacters: Character[],
): Character {
  const { dt, isNight } = ctx

  const sleeping = c.activity === 'sleeping'
  const eating = c.activity === 'eating'
  const reading = c.activity === 'reading'
  const chatting = c.activity === 'chatting'

  const decayScale = sleeping ? 0.15 : 1
  const energyDecay = isNight && !sleeping ? NEED_DECAY.energy * 1.6 : NEED_DECAY.energy

  const needs: Needs = {
    hunger: Math.max(0, c.needs.hunger - (eating ? 0 : NEED_DECAY.hunger * decayScale) * dt),
    energy: Math.max(0, c.needs.energy - (sleeping ? 0 : energyDecay * decayScale) * dt),
    social: Math.max(0, c.needs.social - (chatting ? 0 : NEED_DECAY.social * decayScale) * dt),
    fun: Math.max(0, c.needs.fun - (reading || chatting ? 0 : NEED_DECAY.fun * decayScale) * dt),
  }

  if (eating) needs.hunger = Math.min(100, needs.hunger + NEED_REFILL.hunger * dt)
  if (sleeping) needs.energy = Math.min(100, needs.energy + NEED_REFILL.energy * dt)
  if (reading) needs.fun = Math.min(100, needs.fun + NEED_REFILL.fun * dt)
  if (chatting) {
    needs.social = Math.min(100, needs.social + NEED_REFILL.social * dt)
    needs.fun = Math.min(100, needs.fun + NEED_REFILL.fun * 0.4 * dt)
  }

  let position = { ...c.position }
  let facing = c.facing
  let activity = c.activity
  let target = c.targetPosition

  const need = lowestNeed(needs)
  const wantsAction = needs[need] < 55 || (isNight && needs.energy < 75)

  if (activity !== 'walking' && wantsAction) {
    const goal = isNight && !sleeping ? spotOf('bed') : spotOf(furnitureFor(need))
    if (Math.hypot(goal.x - position.x, goal.z - position.z) > 0.4) {
      target = goal
      activity = 'walking'
    } else {
      activity = isNight && !sleeping ? 'sleeping' : activityFor(need)
      target = undefined
    }
  }

  if (activity !== 'walking' && !wantsAction && Math.random() < 0.004) {
    const wanderTo = {
      x: (Math.random() - 0.5) * (ROOM_BOUNDS.maxX - ROOM_BOUNDS.minX) * 0.7,
      z: (Math.random() - 0.5) * (ROOM_BOUNDS.maxZ - ROOM_BOUNDS.minZ) * 0.7,
    }
    target = wanderTo
    activity = 'walking'
  }

  if (target && activity === 'walking') {
    const dx = target.x - position.x
    const dz = target.z - position.z
    const dist = Math.hypot(dx, dz)
    const speed = 1.6 * dt
    if (dist < 0.25) {
      position = { x: target.x, z: target.z }
      target = undefined
      if (isNight && needs.energy < 75) activity = 'sleeping'
      else if (needs[need] < 55) activity = activityFor(need)
      else activity = 'idle'
    } else {
      position.x += (dx / dist) * speed
      position.z += (dz / dist) * speed
      facing = Math.atan2(dx, dz)
    }
  }

  position = clampToRoom(position)

  let mood: Character['mood'] = 'neutral'
  if (needs.hunger < 22) mood = 'hungry'
  else if (needs.energy < 22) mood = 'tired'
  else if (needs.social < 22) mood = 'lonely'
  else if (needs.fun < 22) mood = 'sad'
  else if (Object.values(needs).every((v) => v > 78)) {
    mood = c.personality.extraversion > 0.65 ? 'excited' : 'happy'
  } else if (Object.values(needs).every((v) => v > 55)) {
    mood = 'happy'
  }

  return {
    ...c,
    needs,
    mood,
    activity,
    position,
    facing,
    targetPosition: target,
  }
}

export function maybeRelationshipTick(
  a: Character,
  b: Character,
): { aDelta: number; bDelta: number; meet: boolean } {
  const d = Math.hypot(a.position.x - b.position.x, a.position.z - b.position.z)
  if (d > 1.2) return { aDelta: 0, bDelta: 0, meet: false }

  const compat =
    1 -
    Math.abs(a.personality.extraversion - b.personality.extraversion) * 0.4 -
    Math.abs(a.personality.agreeableness - b.personality.agreeableness) * 0.6 -
    Math.abs(a.personality.openness - b.personality.openness) * 0.3 -
    Math.abs(a.personality.neuroticism - b.personality.neuroticism) * 0.5
  const score = compat - 0.1
  const delta = score * 0.6
  return { aDelta: delta, bDelta: delta, meet: true }
}
