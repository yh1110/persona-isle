# Persona Isle 🏝️

> 性格をもった「住人」が、それぞれのリズムで暮らし、ケンカし、恋をする。
> あなたは島を眺める「神様」。話しかけて、プレゼントして、関係を見守る。

トモダチコレクション風の「住人と暮らす」体験を、限りなくリアルなパーソナリティ表現に寄せていくゲームのプロトタイプです。
将来は社内チャット連携 (Slack/Teams) などから抽出されたペルソナを住人として読み込み、「タレントワーク」的な側面を持つ実験場として育てます。

## 着想

[Eidos](https://github.com/lightz-inc/Eidos) (社内チャットから能力を測定する HR プロダクト) の「人物プロファイル × 振る舞いの観測」という構造から、ペルソナをゲームの住人として可視化するアイデアを得ています。

## いま動くもの (MVP)

- 🏠 1 ルームに 3 人のデフォルト住人が暮らす島
- 🚶 ニーズ駆動の自律生活: 空腹 → 食卓 / 眠気 → ベッド / 退屈 → 本棚 / 寂しさ → ソファ
- 💬 性格 × 気分 × 行動 に応じた自発発言と気分インジケータ
- 🎯 住人クリック → 雑談 / ほめる / プレゼント / 遊びに誘う / 調子を聞く
- 💞 住人同士の関係性が進行: 友達成立 / 恋 / 喧嘩イベント
- ⏱ ゲーム内時間と速度 (x1 / x3 / x8)
- 🎨 Mii 風キャラメイク: 髪型・髪色・肌色・服色・体型・性格 (Big5)・口調・任意ペルソナ

## 技術スタック

- Vite + React 19 + TypeScript
- React Three Fiber + drei + three.js (3D)
- Zustand (state)

## 開発

```bash
npm install
npm run dev      # 開発サーバ (http://localhost:5173)
npm run build    # 本番ビルド
npm run preview  # ビルド成果物のプレビュー
npm run lint
```

## ディレクトリ構成

```
src/
  components/       # 3D & UI コンポーネント
    Scene.tsx       # Canvas + ライティング + 部屋 + 住人
    Room.tsx        # 部屋・家具
    CharacterModel.tsx  # Mii 風 3D キャラ
    SpeechBubble.tsx    # 吹き出し / ネームプレート (Html drei)
    HUD.tsx             # 時計・スピード・住人一覧・イベントログ
    ActionPanel.tsx     # 選択住人のプロフィール & アクション
    CharacterCreator.tsx# Mii 風キャラメイク
    Title.tsx / Island.tsx
  sim/
    tick.ts         # ニーズ減衰 / 行動選択 / 関係性更新
    speech.ts       # 自発発言と関係性イベントの発言
  store/
    gameStore.ts    # Zustand store
  data/
    initialCharacters.ts
    furniture.ts
    speechBank.ts   # 性格 × 状況の発言バンク
  types.ts          # ドメイン型
```

## ロードマップ

- [ ] 複数部屋・屋外の島マップ・季節と天気
- [ ] 持ち物 / プレゼントの好みマッチング
- [ ] 関係性グラフ可視化と「噂」イベント
- [ ] 住人の記憶 (会話履歴) → 性格・好感度に反映
- [ ] LLM 連携で発言を生成
- [ ] Slack/Teams 連携でペルソナをインポート (Eidos 寄り)
- [ ] セーブ / シェア / 友達の島訪問

## ライセンス

MIT
