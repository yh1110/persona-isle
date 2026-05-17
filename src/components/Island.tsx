import { Scene } from './Scene'
import { HUD } from './HUD'
import { ActionPanel } from './ActionPanel'

export function Island() {
  return (
    <div className="island">
      <Scene />
      <HUD />
      <ActionPanel />
    </div>
  )
}
