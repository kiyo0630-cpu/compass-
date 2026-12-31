import type { CardType } from '../game/types'
import { useOptionalImage } from './useOptionalImage'

/*
 * カード絵（大人向け・ノワール調）
 * 人物は顔を描き込まず、闇に沈むシルエットと縁を拾う光（リムライト）だけで表す。
 * 色は札ごとに 1 色（王様: 深い赤 / 市民: 鉄紺 / 奴隷: 錆びた黒）＋真鍮の線に絞る。
 */

const SERIF = 'var(--font-display)'

interface FrameProps {
  id: string
  /** 地色のグラデーション（上・中・下） */
  tones: [string, string, string]
  numeral: string
  ja: string
  en: string
  children: React.ReactNode
}

/* ---------- 共通：タロット枠 ---------- */
function Frame({ id, tones, numeral, ja, en, children }: FrameProps) {
  const brass = `url(#${id}-brass)`
  return (
    <svg viewBox="0 0 200 300" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tones[0]} />
          <stop offset="0.55" stopColor={tones[1]} />
          <stop offset="1" stopColor={tones[2]} />
        </linearGradient>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6d8b4" />
          <stop offset="0.5" stopColor="#a88b58" />
          <stop offset="1" stopColor="#5a4624" />
        </linearGradient>
        <radialGradient id={`${id}-spot`} cx="50%" cy="32%" r="58%">
          <stop offset="0" stopColor="rgba(255,244,220,0.17)" />
          <stop offset="1" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <radialGradient id={`${id}-vig`} cx="50%" cy="42%" r="72%">
          <stop offset="0.5" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.78)" />
        </radialGradient>
        <linearGradient id={`${id}-foot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="0.55" stopColor="rgba(0,0,0,0.82)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.95)" />
        </linearGradient>
        <pattern id={`${id}-hatch`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <rect x="1.5" y="1.5" width="197" height="297" rx="11" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id}-clip)`}>
        <rect x="0" y="0" width="200" height="300" fill={`url(#${id}-bg)`} />
        <rect x="0" y="0" width="200" height="300" fill={`url(#${id}-hatch)`} />
        <rect x="0" y="0" width="200" height="300" fill={`url(#${id}-spot)`} />
        {children}
        <rect x="0" y="0" width="200" height="300" fill={`url(#${id}-vig)`} />
        <rect x="0" y="206" width="200" height="94" fill={`url(#${id}-foot)`} />
      </g>

      {/* 縁：黒い卓の上でも札の輪郭が沈まないよう、ごく細い真鍮の線を回す */}
      <rect x="1.5" y="1.5" width="197" height="297" rx="11" fill="none" stroke="rgba(168,139,88,0.55)" strokeWidth="1" />
      <rect x="7.5" y="7.5" width="185" height="285" rx="6.5" fill="none" stroke={brass} strokeWidth="1.5" />
      <rect x="12" y="12" width="176" height="276" rx="3.5" fill="none" stroke={brass} strokeWidth="0.6" opacity="0.65" />

      {/* 四隅：段のついたアール・デコ風の飾り */}
      {[
        [12, 12, 1, 1],
        [188, 12, -1, 1],
        [12, 288, 1, -1],
        [188, 288, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`} fill="none" stroke={brass}>
          <path d="M0 20 V0 H20" strokeWidth="1.4" />
          <path d="M5 14 V5 H14" strokeWidth="0.8" opacity="0.8" />
          <path d="M9 6.5 l2.5 2.5 -2.5 2.5 -2.5 -2.5z" fill={brass} stroke="none" />
        </g>
      ))}

      {/* 上：ローマ数字 */}
      <g>
        <line x1="62" y1="31" x2="84" y2="31" stroke={brass} strokeWidth="0.7" opacity="0.8" />
        <line x1="116" y1="31" x2="138" y2="31" stroke={brass} strokeWidth="0.7" opacity="0.8" />
        <text x="100" y="35" textAnchor="middle" fontSize="12" letterSpacing="1.5" fill="#d8c7a0" style={{ fontFamily: SERIF }}>
          {numeral}
        </text>
      </g>

      {/* 下：札名 */}
      <g>
        <line x1="52" y1="238" x2="148" y2="238" stroke={brass} strokeWidth="0.7" opacity="0.85" />
        <path d="M100 235 l3 3 -3 3 -3 -3z" fill={brass} />
        <text
          x="103.5"
          y="264"
          textAnchor="middle"
          fontSize="25"
          fontWeight="600"
          letterSpacing="7"
          fill="#ece0c2"
          style={{ fontFamily: 'var(--font-serif-jp)' }}
        >
          {ja}
        </text>
        <text x="101.6" y="279" textAnchor="middle" fontSize="7" letterSpacing="3.2" fill="#a88b58" style={{ fontFamily: SERIF }}>
          {en}
        </text>
      </g>
    </svg>
  )
}

/* ---------- 王様：玉座に沈む影。剣に両手を置き、冠だけが光る ---------- */
export function KingArt() {
  const id = 'king'
  const brass = `url(#${id}-brass)`
  return (
    <Frame id={id} tones={['#3b0a13', '#17050a', '#060102']} numeral="IV" ja="王様" en="THE KING">
      <defs>
        <linearGradient id="king-face" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8b7c6c" />
          <stop offset="0.5" stopColor="#3a302a" />
          <stop offset="1" stopColor="#0f0a09" />
        </linearGradient>
        <linearGradient id="king-beard" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a39c90" />
          <stop offset="0.55" stopColor="#4a4540" />
          <stop offset="1" stopColor="#15110f" />
        </linearGradient>
        <linearGradient id="king-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a0e1a" />
          <stop offset="1" stopColor="#170407" />
        </linearGradient>
        <linearGradient id="king-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e4e7ea" />
          <stop offset="0.5" stopColor="#8a9097" />
          <stop offset="1" stopColor="#34383d" />
        </linearGradient>
      </defs>

      {/* 後光 */}
      <g stroke={brass} fill="none">
        {Array.from({ length: 28 }).map((_, i) => {
          const a = (i / 28) * Math.PI * 2
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * 56}
              y1={96 + Math.sin(a) * 56}
              x2={100 + Math.cos(a) * 150}
              y2={96 + Math.sin(a) * 150}
              strokeWidth="0.7"
              opacity="0.17"
            />
          )
        })}
        <circle cx="100" cy="96" r="52" strokeWidth="0.7" opacity="0.55" />
        <circle cx="100" cy="96" r="47" strokeWidth="0.4" opacity="0.4" />
      </g>

      {/* 玉座の背 */}
      <path d="M50 240 V104 Q50 62 100 45 Q150 62 150 104 V240 Z" fill="#15050a" stroke={brass} strokeWidth="0.9" opacity="0.9" />
      <path d="M58 240 V106 Q58 70 100 56 Q142 70 142 106 V240" fill="none" stroke={brass} strokeWidth="0.45" opacity="0.4" />

      {/* マント */}
      <path d="M30 244 Q36 164 76 140 Q100 130 124 140 Q164 164 170 244 Z" fill="#070203" />
      <path d="M84 142 Q100 136 116 142 L126 244 H74 Z" fill="url(#king-robe)" />
      <path d="M84 142 L73 244 M116 142 L127 244" stroke="#2b2022" strokeWidth="6" fill="none" />
      <path d="M84 142 L73 244 M116 142 L127 244" stroke="#060203" strokeWidth="6" strokeDasharray="1.6 7" fill="none" />
      <path d="M36 234 Q42 170 78 144" stroke="#c2a06a" strokeWidth="1.1" opacity="0.8" fill="none" />
      <path d="M164 234 Q158 170 122 144" stroke="#c2a06a" strokeWidth="0.6" opacity="0.28" fill="none" />

      {/* 頸飾 */}
      <path d="M79 150 Q100 171 121 150" stroke={brass} strokeWidth="1.7" strokeDasharray="3 2" fill="none" />
      <circle cx="100" cy="163" r="5" fill={brass} stroke="#2a1e0c" strokeWidth="0.6" />
      <circle cx="100" cy="163" r="2.6" fill="#8a1626" />

      {/* 顔（半分は闇）と髭 */}
      <path d="M84 98 Q84 80 100 80 Q116 80 116 98 Q116 112 108 119 L100 123 L92 119 Q84 112 84 98 Z" fill="url(#king-face)" />
      <path d="M84 89 H116 V94 Q100 97 84 94 Z" fill="rgba(0,0,0,0.4)" />
      <ellipse cx="92.6" cy="99.4" rx="4.6" ry="2.3" fill="rgba(0,0,0,0.6)" />
      <ellipse cx="107.4" cy="99.4" rx="4.6" ry="2.3" fill="rgba(0,0,0,0.78)" />
      <path d="M87 95.4 Q92.6 93.4 98 96 M102 96 Q107.4 93.4 113 95.4" stroke="#0c0807" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <ellipse cx="92.6" cy="99.6" rx="2.2" ry="0.85" fill="#ece3cf" opacity="0.92" />
      <ellipse cx="107.4" cy="99.6" rx="2.2" ry="0.85" fill="#ece3cf" opacity="0.42" />
      <path d="M100 101 L98.7 109.5 H101" stroke="#16100e" strokeWidth="0.8" fill="none" />
      <path d="M86 108 Q100 117 114 108 Q114 126 100 139 Q86 126 86 108 Z" fill="url(#king-beard)" />
      <path d="M94 115 L96 132 M100 116 V137 M106 115 L104 132" stroke="#151210" strokeWidth="0.6" opacity="0.6" fill="none" />
      <path d="M89.5 110 Q100 105.5 110.5 110 Q100 113.5 89.5 110 Z" fill="#6c665e" />

      {/* 王冠 */}
      <path d="M79 84 L82 60 L90 74 L100 50 L110 74 L118 60 L121 84 Z" fill={brass} stroke="#2a1e0c" strokeWidth="0.6" />
      <path d="M78 82 H122 V89 Q100 92.5 78 89 Z" fill="#8f7444" stroke="#2a1e0c" strokeWidth="0.6" />
      <path d="M85 72 L88 82 M100 60 V82 M115 72 L112 82" stroke="#5a4624" strokeWidth="0.6" fill="none" />
      <path d="M100 82 l3.2 3.4 -3.2 3.4 -3.2 -3.4z" fill="#a3172a" stroke="#2a060b" strokeWidth="0.4" />
      <circle cx="86.5" cy="85.6" r="1.4" fill="#15050a" />
      <circle cx="113.5" cy="85.6" r="1.4" fill="#15050a" />
      <circle cx="82" cy="60" r="1.9" fill="#e6d8b4" />
      <circle cx="100" cy="50" r="2.1" fill="#e6d8b4" />
      <circle cx="118" cy="60" r="1.9" fill="#e6d8b4" />

      {/* 剣：切っ先を床に突き、柄頭に両手を重ねる */}
      <path d="M96.6 193 H103.4 L102.4 232 L100 240 L97.6 232 Z" fill="url(#king-steel)" />
      <line x1="100" y1="195" x2="100" y2="230" stroke="#26292d" strokeWidth="0.8" opacity="0.7" />
      <path d="M80 189 H120 V193.4 H80 Z" fill={brass} stroke="#2a1e0c" strokeWidth="0.5" />
      <circle cx="80" cy="191.2" r="2.5" fill={brass} />
      <circle cx="120" cy="191.2" r="2.5" fill={brass} />
      <ellipse cx="94.5" cy="182" rx="9" ry="6" fill="#110708" stroke="#6b5530" strokeWidth="0.7" transform="rotate(-14 94.5 182)" />
      <ellipse cx="105.5" cy="181" rx="9" ry="6" fill="#150a0b" stroke="#6b5530" strokeWidth="0.7" transform="rotate(14 105.5 181)" />
      <path d="M99 178 Q103 181 100 186 M104.5 177.5 Q108.5 181 106 185.5" stroke="#3a2c18" strokeWidth="0.6" fill="none" />
      <circle cx="100" cy="172" r="4.3" fill={brass} stroke="#2a1e0c" strokeWidth="0.6" />
      <circle cx="100" cy="172" r="1.5" fill="#8a1626" />
    </Frame>
  )
}

/* ---------- 市民：顔のない外套の影。手元の蝋燭だけが温かい ---------- */
export function CitizenArt() {
  const id = 'citizen'
  return (
    <Frame id={id} tones={['#1b212a', '#0c0f14', '#050608']} numeral="X" ja="市民" en="THE CITIZEN">
      <defs>
        <radialGradient id="citizen-candle" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(236,184,98,0.42)" />
          <stop offset="0.45" stopColor="rgba(236,184,98,0.12)" />
          <stop offset="1" stopColor="rgba(236,184,98,0)" />
        </radialGradient>
        <linearGradient id="citizen-fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(150,165,185,0)" />
          <stop offset="0.6" stopColor="rgba(150,165,185,0.1)" />
          <stop offset="1" stopColor="rgba(150,165,185,0)" />
        </linearGradient>
      </defs>

      {/* 細い月 */}
      <path d="M150 44 a16 16 0 1 0 11 27 a13.5 13.5 0 1 1 -11 -27z" fill="#c9ced6" opacity="0.72" />

      {/* 眠る街 */}
      <path
        d="M14 214 V168 h10 v-14 l6 -10 6 10 v14 h10 v-22 h12 v34 h8 v-46 l8 -16 8 16 v30 h6 M126 214 V156 h8 v-20 l7 -13 7 13 v36 h9 v-18 h11 v30 h8 v-14 h10 v44"
        fill="none"
        stroke="#2d3643"
        strokeWidth="0.9"
      />
      <path
        d="M14 240 V168 h10 v-14 l6 -10 6 10 v14 h10 v-22 h12 v34 h8 v-46 l8 -16 8 16 v30 h6 V240 Z M126 240 V156 h8 v-20 l7 -13 7 13 v36 h9 v-18 h11 v30 h8 v-14 h10 V240 Z"
        fill="#090b0f"
      />
      {[
        [29, 172],
        [51, 160],
        [139, 150],
        [164, 172],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="2.6" height="4.4" fill="#c9a770" opacity="0.62" />
      ))}
      <rect x="0" y="150" width="200" height="60" fill="url(#citizen-fog)" />

      {/* 外套 */}
      <path d="M50 244 Q55 178 82 151 Q100 141 118 151 Q145 178 150 244 Z" fill="#090b0f" />
      <path d="M56 236 Q61 182 84 155" stroke="#909bab" strokeWidth="1.1" opacity="0.72" fill="none" />
      <path d="M144 236 Q139 182 116 155" stroke="#909bab" strokeWidth="0.6" opacity="0.25" fill="none" />
      <path d="M78 196 Q82 220 80 244 M122 196 Q118 220 120 244 M100 214 V244" stroke="#1a1f27" strokeWidth="1" fill="none" />

      {/* 頭巾：中は闇 */}
      <path d="M73 151 Q69 104 100 93 Q131 104 127 151 Q114 163 100 165 Q86 163 73 151 Z" fill="#10131a" stroke="#38424f" strokeWidth="0.8" />
      <path d="M76.5 147 Q73 108 100 96.5" stroke="#9aa5b5" strokeWidth="1" opacity="0.66" fill="none" />
      <path d="M84 141 Q82 116 100 110 Q118 116 116 141 Q108 153 100 154 Q92 153 84 141 Z" fill="#020304" />
      {/* 蝋燭が下から拾う顎の線だけ */}
      <path d="M91.5 143 Q100 150 108.5 143 Q104.5 151.5 100 152.5 Q95.5 151.5 91.5 143 Z" fill="#7a6650" opacity="0.5" />

      {/* 蝋燭と両手 */}
      <circle cx="100" cy="172" r="30" fill="url(#citizen-candle)" />
      <path d="M100 160 q-5.2 8.5 0 15.5 q5.2 -7 0 -15.5z" fill="#e8b25a" />
      <path d="M100 165.5 q-2 4 0 8 q2 -4 0 -8z" fill="#fff1cf" />
      <rect x="97.2" y="176" width="5.6" height="24" fill="#cfc7b4" />
      <rect x="100.4" y="176" width="2.4" height="24" fill="#8e8778" />
      <path d="M88 198 Q100 191 112 198 Q112.5 208.5 100 210.5 Q87.5 208.5 88 198 Z" fill="#14171d" stroke="#4a5563" strokeWidth="0.7" />
      <path d="M94 200 Q100 203.5 106 200" stroke="#3a4350" strokeWidth="0.6" fill="none" />
    </Frame>
  )
}

/* ---------- 奴隷：鎖に繋がれた影。伏せた目だけが、まだ死んでいない ---------- */
export function SlaveArt() {
  const id = 'slave'
  return (
    <Frame id={id} tones={['#19150f', '#0b0a08', '#030303']} numeral="0" ja="奴隷" en="THE SLAVE">
      <defs>
        <linearGradient id="slave-face" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d6c5a" />
          <stop offset="0.5" stopColor="#2c231d" />
          <stop offset="1" stopColor="#0c0908" />
        </linearGradient>
        <linearGradient id="slave-iron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a8a8a" />
          <stop offset="0.5" stopColor="#4a4a4c" />
          <stop offset="1" stopColor="#1c1c1e" />
        </linearGradient>
      </defs>

      {/* 鉄格子と、斜めに差す細い光 */}
      <path d="M26 22 H74 L150 244 H86 Z" fill="rgba(214,196,160,0.05)" />
      {[34, 67, 133, 166].map((x) => (
        <g key={x}>
          <rect x={x - 2.6} y="16" width="5.2" height="226" fill="#020202" opacity="0.62" />
          <line x1={x - 2.6} y1="16" x2={x - 2.6} y2="242" stroke="#3b3529" strokeWidth="0.6" opacity="0.7" />
        </g>
      ))}
      <rect x="14" y="60" width="172" height="5" fill="#020202" opacity="0.62" />
      <line x1="14" y1="60" x2="186" y2="60" stroke="#3b3529" strokeWidth="0.6" opacity="0.7" />

      {/* 天井から首輪へ張った鎖 */}
      <g fill="none" stroke="#7a756a" strokeWidth="1.9">
        {Array.from({ length: 7 }).map((_, i) => {
          const y = 70 + i * 12.4
          return i % 2 === 0 ? (
            <ellipse key={i} cx="100" cy={y} rx="3.5" ry="6.8" />
          ) : (
            <line key={i} x1="100" y1={y - 6} x2="100" y2={y + 6} strokeWidth="2.4" />
          )
        })}
      </g>

      {/* 痩せた体 */}
      <path d="M44 244 Q46 188 76 167 Q100 157 124 167 Q154 188 156 244 Z" fill="#090807" />
      <path d="M49 236 Q52 190 78 170" stroke="#8a7c66" strokeWidth="1.1" opacity="0.62" fill="none" />
      <path d="M151 236 Q148 190 122 170" stroke="#8a7c66" strokeWidth="0.6" opacity="0.22" fill="none" />
      <path d="M78 183 Q100 191 122 183" stroke="#2a251e" strokeWidth="1.1" fill="none" />
      <path d="M83 204 Q100 210 117 204 M85 216 Q100 221.5 115 216 M87 228 Q100 233 113 228" stroke="#2a251e" strokeWidth="0.9" opacity="0.85" fill="none" />

      {/* 頭：剃り上げ、うつむく */}
      <path d="M83 133 Q82 105 100 103 Q118 105 117 133 Q114 147 100 151 Q86 147 83 133 Z" fill="url(#slave-face)" />
      <path d="M84 121 Q84 105 100 103 Q116 105 116 121 Q100 113 84 121 Z" fill="#110d0b" opacity="0.8" />
      <ellipse cx="92.8" cy="128.8" rx="4.6" ry="2.3" fill="rgba(0,0,0,0.62)" />
      <ellipse cx="107.2" cy="128.8" rx="4.6" ry="2.3" fill="rgba(0,0,0,0.8)" />
      <path d="M87 123.6 Q93 122.6 98.4 126 M101.6 126 Q107 122.6 113 123.6" stroke="#0a0706" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <ellipse cx="92.8" cy="129" rx="2.2" ry="0.9" fill="#e3b3a0" opacity="0.95" />
      <ellipse cx="107.2" cy="129" rx="2.2" ry="0.9" fill="#e3b3a0" opacity="0.5" />
      <path d="M100 130 L98.8 137.5 H101" stroke="#120d0b" strokeWidth="0.8" fill="none" />
      <path d="M94 142 H106" stroke="#0e0a09" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M108.5 109 L112 124" stroke="#4a1016" strokeWidth="0.9" />

      {/* 首輪 */}
      <path d="M81 150 H119 V160.5 Q100 166 81 160.5 Z" fill="url(#slave-iron)" stroke="#0c0c0c" strokeWidth="0.8" />
      <circle cx="86" cy="155.5" r="1.1" fill="#161616" />
      <circle cx="114" cy="155.5" r="1.1" fill="#161616" />
      <circle cx="100" cy="151" r="3.4" fill="none" stroke="#9a968c" strokeWidth="1.6" />
      <path d="M90.5 162 q-1.6 5.2 0 7.4 q1.6 -2.2 0 -7.4z" fill="#8a1626" />

      {/* 手枷 */}
      <path d="M84 222 Q100 236 116 222" stroke="#7a756a" strokeWidth="2" strokeDasharray="4 2.4" fill="none" />
      <ellipse cx="80" cy="218" rx="9.5" ry="6.2" fill="#070605" stroke="url(#slave-iron)" strokeWidth="3" />
      <ellipse cx="120" cy="218" rx="9.5" ry="6.2" fill="#070605" stroke="url(#slave-iron)" strokeWidth="3" />
    </Frame>
  )
}

/* ---------- 裏面：黒地に真鍮の彫り模様と、赤い逆五芒星の封印 ---------- */
export function CardBackArt() {
  const star = [0, 1, 2, 3, 4]
    .map((i) => {
      const a = (i * 144 * Math.PI) / 180 + Math.PI / 2
      return `${100 + Math.cos(a) * 57},${150 + Math.sin(a) * 57}`
    })
    .join(' ')
  return (
    <svg viewBox="0 0 200 300" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="back-bg" cx="50%" cy="50%" r="72%">
          <stop offset="0" stopColor="#210810" />
          <stop offset="0.55" stopColor="#0c0406" />
          <stop offset="1" stopColor="#020101" />
        </radialGradient>
        <linearGradient id="back-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6d8b4" />
          <stop offset="0.5" stopColor="#a88b58" />
          <stop offset="1" stopColor="#5a4624" />
        </linearGradient>
        <radialGradient id="back-iris" cx="42%" cy="38%" r="65%">
          <stop offset="0" stopColor="#d24658" />
          <stop offset="0.6" stopColor="#8a1626" />
          <stop offset="1" stopColor="#3a070d" />
        </radialGradient>
        <radialGradient id="back-vig" cx="50%" cy="50%" r="72%">
          <stop offset="0.55" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.8)" />
        </radialGradient>
        <filter id="back-ember" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="back-clip">
          <rect x="1.5" y="1.5" width="197" height="297" rx="11" />
        </clipPath>
      </defs>

      <g clipPath="url(#back-clip)">
        <rect width="200" height="300" fill="url(#back-bg)" />

        {/* 彫り模様（ギョーシェ） */}
        <g fill="none" stroke="url(#back-brass)" strokeWidth="0.5" opacity="0.26">
          {Array.from({ length: 18 }).map((_, i) => (
            <ellipse key={i} cx="100" cy="150" rx="84" ry="30" transform={`rotate(${i * 10} 100 150)`} />
          ))}
        </g>
        <g fill="none" stroke="url(#back-brass)" strokeWidth="0.4" opacity="0.2">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse key={i} cx="100" cy="150" rx="50" ry="14" transform={`rotate(${i * 15} 100 150)`} />
          ))}
        </g>
        <rect width="200" height="300" fill="url(#back-vig)" />
      </g>

      {/* 目盛りの輪 */}
      <g stroke="url(#back-brass)">
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2
          const r1 = i % 5 === 0 ? 74 : 76.5
          return (
            <line
              key={i}
              x1={100 + Math.cos(a) * r1}
              y1={150 + Math.sin(a) * r1}
              x2={100 + Math.cos(a) * 80}
              y2={150 + Math.sin(a) * 80}
              strokeWidth={i % 5 === 0 ? 0.9 : 0.5}
              opacity={i % 5 === 0 ? 0.85 : 0.5}
            />
          )
        })}
        <circle cx="100" cy="150" r="81.5" fill="none" strokeWidth="1" opacity="0.8" />
        <circle cx="100" cy="150" r="71" fill="none" strokeWidth="0.5" opacity="0.6" />
      </g>

      {/* 逆五芒星の封印 */}
      <g filter="url(#back-ember)" fill="none" stroke="#a11d31">
        <circle cx="100" cy="150" r="57" strokeWidth="0.9" />
        <polygon points={star} strokeWidth="1.5" strokeLinejoin="round" />
      </g>

      {/* 中央：開いた眼 */}
      <circle cx="100" cy="150" r="23" fill="#050203" stroke="url(#back-brass)" strokeWidth="1.2" />
      <path d="M80 150 Q100 133 120 150 Q100 167 80 150 Z" fill="#0a0405" stroke="url(#back-brass)" strokeWidth="1.1" />
      <circle cx="100" cy="150" r="6.8" fill="url(#back-iris)" />
      <path d="M100 144 q2.2 6 0 12 q-2.2 -6 0 -12z" fill="#000" />
      <circle cx="102.4" cy="147.4" r="1" fill="#fff" opacity="0.75" />

      {/* 縁 */}
      <rect x="1.5" y="1.5" width="197" height="297" rx="11" fill="none" stroke="rgba(168,139,88,0.55)" strokeWidth="1" />
      <rect x="7.5" y="7.5" width="185" height="285" rx="6.5" fill="none" stroke="url(#back-brass)" strokeWidth="1.5" />
      <rect x="12" y="12" width="176" height="276" rx="3.5" fill="none" stroke="#7a1422" strokeWidth="0.7" opacity="0.9" />
      {[
        [12, 12, 1, 1],
        [188, 12, -1, 1],
        [12, 288, 1, -1],
        [188, 288, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`} fill="none" stroke="url(#back-brass)">
          <path d="M0 22 V0 H22" strokeWidth="1.4" />
          <path d="M5 15 V5 H15" strokeWidth="0.8" opacity="0.8" />
          <path d="M10 7 l3 3 -3 3 -3 -3z" fill="url(#back-brass)" stroke="none" />
        </g>
      ))}

      <text x="102" y="38" textAnchor="middle" fontSize="8.5" letterSpacing="5" fill="#c9b488" style={{ fontFamily: SERIF }}>
        E · CARD
      </text>
      <text x="101.5" y="271" textAnchor="middle" fontSize="6.5" letterSpacing="3.2" fill="#8a1626" style={{ fontFamily: SERIF }}>
        ABANDON ALL HOPE
      </text>
    </svg>
  )
}

const IMAGE_NAME: Record<CardType, string> = {
  king: 'king.png',
  citizen: 'citizen.png',
  slave: 'slave.png',
}

/** カードの表面。src/assets/ に画像があればそれを優先、無ければ SVG を描く */
export function CardFace({ type }: { type: CardType }) {
  const img = useOptionalImage(IMAGE_NAME[type])
  if (img) {
    return <img src={img} alt="" className="h-full w-full rounded-[6%] object-cover" draggable={false} />
  }
  if (type === 'king') return <KingArt />
  if (type === 'slave') return <SlaveArt />
  return <CitizenArt />
}

export function CardBack() {
  const img = useOptionalImage('card_back.png')
  if (img) {
    return <img src={img} alt="" className="h-full w-full rounded-[6%] object-cover" draggable={false} />
  }
  return <CardBackArt />
}
