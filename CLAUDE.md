# Claude Code project rules — persona-isle

このプロジェクトで Claude Code が作業するときの規約。`AGENTS.md` も併せて読むこと。

## 着手前に読むもの

1. `AGENTS.md`
2. `README.md`
3. 変更対象ファイルとそれを使っている呼び出し元
4. `src/types.ts` (ドメイン型はここに集約)

## non-trivial な変更を入れる前のチェック

- 新規ディレクトリを切る前に `ls src` を実行して既存構造を確認
- 似た責務の関数 / コンポーネントが既にないか確認 (`src/components/`, `src/sim/`)
- 型を変更する場合は `data/initialCharacters.ts` のサンプルデータも更新

## コーディングスタイル

- TypeScript strict 前提
- React 19 / 関数コンポーネントのみ
- store はモジュール 1 つに集約 (`gameStore.ts`)。複数 store にしない
- R3F のシーンに新規 3D メッシュを追加するときは `castShadow` / `receiveShadow` を意識
- 日本語 UI 文字列は文中にハードコードして OK。再利用するならコンポーネント / 発言バンクへ

## やってほしいこと

- ビジュアルとゲーム性に妥協しない。Mii 風だが、影・口・髪・服色の組み合わせで個性を出す
- 住人の自発発言が「らしい」と感じられるよう発言バンクを拡張する
- 性格 (Big5) と振る舞いの相関を強める (例: 外向性で発言頻度、勤勉性で睡眠時間)

## やらないでほしいこと

- 過剰な抽象化 (mappers/, utils/, helpers/ のような汎用ディレクトリを切らない)
- 動かないモック実装で UI だけ作ること
- LLM 統合を「とりあえず置いておく」こと (実装するなら隔離されたモジュールで)
