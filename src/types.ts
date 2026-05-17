export type Mood =
  | 'happy'
  | 'neutral'
  | 'sad'
  | 'angry'
  | 'excited'
  | 'tired'
  | 'hungry'
  | 'lonely'

export type ActivityKind =
  | 'idle'
  | 'walking'
  | 'sleeping'
  | 'eating'
  | 'reading'
  | 'chatting'

export type HairStyle =
  | 'short'
  | 'long'
  | 'bob'
  | 'spiky'
  | 'ponytail'
  | 'bald'

export type SpeechStyle =
  | 'polite'
  | 'casual'
  | 'gal'
  | 'kansai'
  | 'cool'
  | 'cute'

export type Gender = 'male' | 'female' | 'nb'

export type Appearance = {
  skinColor: string
  hairColor: string
  hairStyle: HairStyle
  eyeColor: string
  outfitColor: string
  pantsColor: string
  bodyHeight: number
  bodyWidth: number
  headSize: number
}

export type Personality = {
  extraversion: number
  agreeableness: number
  conscientiousness: number
  neuroticism: number
  openness: number
}

export type Voice = {
  pitch: number
  speed: number
  speechStyle: SpeechStyle
}

export type Needs = {
  hunger: number
  energy: number
  social: number
  fun: number
}

export type Persona = {
  job?: string
  birthday?: string
  bloodType?: 'A' | 'B' | 'O' | 'AB'
  hometown?: string
  hobby?: string
  favoriteFood?: string
  catchphrase?: string
}

export type Character = {
  id: string
  name: string
  age: number
  gender: Gender
  appearance: Appearance
  personality: Personality
  voice: Voice
  needs: Needs
  persona: Persona
  mood: Mood
  activity: ActivityKind
  position: { x: number; z: number }
  facing: number
  targetPosition?: { x: number; z: number }
  relationships: Record<string, number>
  affinityToPlayer: number
  createdAt: number
}

export type GameEvent = {
  id: string
  timestamp: number
  characterIds: string[]
  kind:
    | 'speak'
    | 'action'
    | 'meet'
    | 'relationship_up'
    | 'relationship_down'
    | 'friend'
    | 'love'
    | 'fight'
    | 'gift'
  text: string
}

export type SpeechBubble = {
  text: string
  until: number
  emotion?: Mood
}

export type Screen = 'title' | 'creator' | 'island'

export type Furniture =
  | 'bed'
  | 'table'
  | 'sofa'
  | 'shelf'
  | 'rug'

export type FurnitureSpot = {
  kind: Furniture
  position: { x: number; z: number }
}
