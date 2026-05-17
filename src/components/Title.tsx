import { useGameStore } from '../store/gameStore'

export function Title() {
  const setScreen = useGameStore((s) => s.setScreen)

  return (
    <div className="title-screen">
      <div className="title-bg" />
      <div className="title-content">
        <div className="title-mark">Persona Isle</div>
        <div className="title-sub">ペルソナの島 — 住人が暮らす、小さな世界</div>
        <p className="title-flavor">
          性格のあるキャラクターたちが、それぞれのリズムで暮らし、ケンカし、恋をする。
          あなたは島を眺める「神様」。
          話しかけて、プレゼントして、関係を見守ろう。
        </p>
        <div className="title-actions">
          <button className="title-btn primary" onClick={() => setScreen('island')}>
            島へ
          </button>
          <button className="title-btn" onClick={() => setScreen('creator')}>
            住人を作る
          </button>
        </div>
        <div className="title-footer">
          inspired by Tomodachi Collection · built with React Three Fiber
        </div>
      </div>
    </div>
  )
}
