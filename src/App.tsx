import { useGameStore } from './store/gameStore'
import { Title } from './components/Title'
import { Island } from './components/Island'
import { CharacterCreator } from './components/CharacterCreator'
import './App.css'

export default function App() {
  const screen = useGameStore((s) => s.screen)
  return (
    <div className="app">
      {screen === 'title' && <Title />}
      {screen === 'creator' && <CharacterCreator />}
      {screen === 'island' && <Island />}
    </div>
  )
}
