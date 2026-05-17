import type { ActivityKind, Mood, SpeechStyle } from '../types'

type Line = string

export const SPEECH_BY_MOOD: Record<Mood, Line[]> = {
  happy: [
    '今日いい日になりそう',
    'なんか機嫌いいかも',
    'ふふ、楽しい',
    'いい天気〜',
  ],
  neutral: [
    'まあまあかな',
    'うーん、普通',
    '今日も一日が始まる',
    'さて、と',
  ],
  sad: [
    'なんか気分のらない…',
    'はぁ…',
    'やる気でない',
    '今日は静かにしたい',
  ],
  angry: [
    'ちょっと無理',
    'イラっとくる',
    'はぁ？',
    '今は話しかけないで',
  ],
  excited: [
    'うわ！うわ！',
    'やばい、楽しすぎる！',
    '今日はいけそう！',
    'なんでもできる気がする！',
  ],
  tired: [
    'ねむい…',
    'もう限界かも',
    'ベッド…ベッド…',
    'ちょっと休みたい',
  ],
  hungry: [
    'お腹すいた〜',
    '何か食べたい',
    'ぐぅ…',
    'ごはん…',
  ],
  lonely: [
    '誰かと話したいな',
    'ひとりは寂しい',
    '今、暇？',
    'かまってほしい',
  ],
}

export const SPEECH_BY_ACTIVITY: Record<ActivityKind, Line[]> = {
  idle: [
    'ふー',
    'なにしようかな',
    'ぼーっとする時間も大事',
  ],
  walking: [
    'よっこいしょ',
    'てくてく',
    'んー、どこ行こう',
  ],
  sleeping: [
    'すー…すー…',
    'ふわぁ…',
    'おやすみ…',
  ],
  eating: [
    'いただきます',
    'んまっ',
    'うまうま',
    'これ好き',
  ],
  reading: [
    'なるほど…',
    'この本おもしろ',
    'ふむふむ',
  ],
  chatting: [
    'それでさー',
    'えーまじ？',
    'わかる〜',
    'うんうん',
  ],
}

export const STYLE_DECORATORS: Record<SpeechStyle, (line: Line) => Line> = {
  polite: (l) => {
    if (l.endsWith('〜') || l.endsWith('！')) return l
    if (l.endsWith('かな')) return l + 'と思います'
    if (/[。、…]$/.test(l)) return l
    return l + 'です'
  },
  casual: (l) => l,
  gal: (l) => l.replace(/だよ$/, 'だよ〜').replace(/かな$/, 'かな？').replace(/^/, '') + (Math.random() < 0.3 ? '☆' : ''),
  kansai: (l) =>
    l
      .replace(/だよ/g, 'やで')
      .replace(/だね/g, 'やな')
      .replace(/わかる/g, 'わかるわ')
      .replace(/まじ/g, 'ほんま'),
  cool: (l) => l.replace(/〜/g, '').replace(/！/g, '。'),
  cute: (l) => l + (Math.random() < 0.5 ? '〜' : ''),
}

export function pickLine<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export type ReplyTopic = 'small_talk' | 'compliment' | 'gift' | 'invite' | 'ask_feeling'

export const REPLIES: Record<
  ReplyTopic,
  { affinityDelta: number; lines: Record<SpeechStyle, Line[]> }
> = {
  small_talk: {
    affinityDelta: 2,
    lines: {
      casual: ['そうそう、暇だったんだ', 'ちょうど話したかった！'],
      polite: ['お話できて嬉しいです', 'ええ、最近どうですか？'],
      gal: ['まじ〜？聞いて聞いて！', 'てか今ヒマだったんだけど〜'],
      kansai: ['お、ええタイミングやな', 'なんやなんや、話そや'],
      cool: ['…ああ、いいよ', 'なに'],
      cute: ['えへへ、お話する〜？', 'うれしい〜'],
    },
  },
  compliment: {
    affinityDelta: 6,
    lines: {
      casual: ['えっ、ほんと？嬉しい', 'やだ〜照れる'],
      polite: ['そんな、ありがとうございます', '光栄です'],
      gal: ['キャー！うれしいんだけどー！', '惚れちゃうじゃん〜'],
      kansai: ['なんやてっ、もっと言うてや', 'ほんまに？嬉しいわ〜'],
      cool: ['…そうか。ありがとう', 'ふ、悪くない'],
      cute: ['えへへ〜♡', 'すきになっちゃうよ〜'],
    },
  },
  gift: {
    affinityDelta: 10,
    lines: {
      casual: ['えっ、これくれるの？ありがと！', 'うわー嬉しい！'],
      polite: ['ありがとうございます、大切にします', '思いがけず、嬉しいです'],
      gal: ['まじ！？神じゃん！', 'え、これくれるの？やばっ'],
      kansai: ['えっ、ほんまにええの？おおきに！', 'うわ、嬉しいわ〜！'],
      cool: ['…これ、俺に？……ありがとう', '気が利くな'],
      cute: ['わぁ〜！うれしい〜！だいすき〜', 'えへへ、宝物にする〜'],
    },
  },
  invite: {
    affinityDelta: 4,
    lines: {
      casual: ['いいね、行こ', 'うん、楽しみ'],
      polite: ['ぜひ、ご一緒します', '喜んで'],
      gal: ['行く行く〜！絶対楽しいやつじゃん', 'まじ？やった〜'],
      kansai: ['お、ええやん、行こ行こ', 'ノリで行こか'],
      cool: ['ああ、行く', '時間あけとく'],
      cute: ['いっしょに行きたい〜', 'やった〜'],
    },
  },
  ask_feeling: {
    affinityDelta: 3,
    lines: {
      casual: ['今日はけっこう調子いいかも', 'まあぼちぼちかな'],
      polite: ['お気遣いありがとうございます。元気です', '今日は穏やかな気持ちです'],
      gal: ['まぁまぁかな〜？聞いてくれてありがと', '元気だよ〜♡'],
      kansai: ['ぼちぼちでんなあ', 'なんとかやっとるで'],
      cool: ['…悪くない', 'ふつう'],
      cute: ['今日もげんき〜', '聞いてくれてうれしい〜'],
    },
  },
}
