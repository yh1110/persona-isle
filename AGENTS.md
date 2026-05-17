# AGENTS guide

このリポジトリでコードを書くエージェント (Claude Code / Copilot 等) 向けの規約。
人間も同じ規約で書いていく。

## 言語

- **コード** (識別子・コメント・コミットメッセージ) は英語
- **ゲーム内テキスト** (UI ラベル・発言バンク) は日本語
- ドキュメント (README / AGENTS) は日本語

## 設計の原則

1. **ペルソナと振る舞いを分離**: `types.ts` の `Character` に格納されるのは「ペルソナ」(変わらない属性) と「状態」(刻々と変わる)
   両者を 1 つのオブジェクトに混ぜているが、tick で更新する州 (`needs`, `mood`, `activity`, `position`, `facing`, `targetPosition`, `relationships`, `affinityToPlayer`) と、メイクで決まるペルソナ (`name`, `age`, `gender`, `appearance`, `personality`, `voice`, `persona`) は意識して分ける。
2. **Zustand 1 store**: 画面遷移・住人・イベントログまで `useGameStore` に集約。コンポーネントは selector で必要なものだけ購読する。
3. **シミュレーションは store の外**: `src/sim/*` は純粋関数。`Scene.tsx` の `useEffect` が `setInterval` でドライブする。tick 内で `useGameStore.getState()` を読み、`updateCharacter` で書き戻す。
4. **3D は R3F**: `useFrame` でアニメーション、`Html` for オーバーレイ。重い state 同期は store 直購読より参照渡しを優先。

## キャラメイクと「ペルソナ追加」

将来 Slack / Eidos 連携で外部からペルソナを流し込む計画があるので、`Character` 型に追加するフィールドは:
- 視覚 (見た目) に効くものは `appearance` の下に
- 内部状態に効く性格パラメータは `personality` (Big5) の下に
- 自由記述・タグ的なものは `persona` の下に

互換性を壊さないため、新しいペルソナ要素は `persona` に optional で追加する。

## ファイル追加時のチェックリスト

- [ ] 既存の似たコンポーネント/関数を 1 度見て、命名と粒度を揃えた
- [ ] 新規ディレクトリを切る前に既存の `src/` 直下構成を確認した
- [ ] 日本語の UI コピーを書いたか / 発言バンクに追加が必要か
- [ ] 型に変更を入れたら `initialCharacters.ts` も追従させた
- [ ] `npx tsc -b --noEmit` で型が通る
- [ ] `npm run build` で警告なくビルドできる

## 「リアルなトモコレ」を目指すための指針

ビジュアルは Mii 風のデフォルメだが、**振る舞い**は限りなくリアルに寄せる。
- ニーズ・気分・性格を組み合わせた「らしさ」のある発言
- 性格相性 (Big5 のユークリッド差) でじわじわ関係が進む
- 時間帯で起きる/寝る・行動が変わる
- 同じ性格でも口調 (`speechStyle`) で人格が滲む

「単にニーズが上下するアバター」ではなく、「この人ならこう動く」と感じられる芯を作る。
