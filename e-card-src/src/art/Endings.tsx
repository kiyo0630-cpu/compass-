import { useOptionalImage } from './useOptionalImage'

/*
 * 最終結果の一枚絵（大人向け・ノワール調）
 * どちらも「闇の中に一条の光」だけで見せる。勝利は金庫室に差す光、敗北は格子越しの乏しい灯り。
 */

/** 最終勝利：地下金庫に眠っていた莫大な財宝 */
export function TreasureArt({ className = '' }: { className?: string }) {
  const img = useOptionalImage('win_treasure.png')
  if (img) return <img src={img} alt="地下財宝" className={`${className} object-cover`} draggable={false} />
  return (
    <svg viewBox="0 0 400 520" className={className} preserveAspectRatio="xMidYMid slice" aria-label="地下財宝">
      <defs>
        <radialGradient id="tr-bg" cx="50%" cy="62%" r="70%">
          <stop offset="0" stopColor="#33230d" />
          <stop offset="0.45" stopColor="#120c05" />
          <stop offset="1" stopColor="#020101" />
        </radialGradient>
        <linearGradient id="tr-shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,240,205,0.34)" />
          <stop offset="0.7" stopColor="rgba(240,205,140,0.12)" />
          <stop offset="1" stopColor="rgba(240,205,140,0)" />
        </linearGradient>
        <radialGradient id="tr-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(255,232,170,0.75)" />
          <stop offset="0.35" stopColor="rgba(222,180,100,0.3)" />
          <stop offset="1" stopColor="rgba(222,180,100,0)" />
        </radialGradient>
        <linearGradient id="tr-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1e3b6" />
          <stop offset="0.4" stopColor="#bf9d58" />
          <stop offset="1" stopColor="#3f2c0f" />
        </linearGradient>
        <linearGradient id="tr-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6ebc4" />
          <stop offset="1" stopColor="#b08d4a" />
        </linearGradient>
        <linearGradient id="tr-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2012" />
          <stop offset="1" stopColor="#120905" />
        </linearGradient>
        <radialGradient id="tr-vig" cx="50%" cy="58%" r="72%">
          <stop offset="0.45" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.92)" />
        </radialGradient>
      </defs>
      <rect width="400" height="520" fill="url(#tr-bg)" />

      {/* 金庫室の石壁（目地だけがかすかに見える） */}
      <g stroke="#2a1d0c" strokeWidth="1" opacity="0.55" fill="none">
        {Array.from({ length: 9 }).map((_, r) => (
          <line key={`h${r}`} x1="0" y1={30 + r * 36} x2="400" y2={30 + r * 36} />
        ))}
        {Array.from({ length: 9 }).flatMap((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <line key={`v${r}-${c}`} x1={c * 80 + (r % 2 ? 40 : 0)} y1={30 + r * 36} x2={c * 80 + (r % 2 ? 40 : 0)} y2={66 + r * 36} />
          )),
        )}
      </g>

      {/* 天井から差す一条の光 */}
      <polygon points="168,0 232,0 372,470 28,470" fill="url(#tr-shaft)" />
      <polygon points="190,0 210,0 262,470 138,470" fill="url(#tr-shaft)" opacity="0.7" />
      <circle cx="200" cy="352" r="190" fill="url(#tr-glow)" />

      {/* 金貨の山 */}
      <ellipse cx="200" cy="476" rx="232" ry="80" fill="url(#tr-gold)" />
      <ellipse cx="200" cy="430" rx="172" ry="56" fill="url(#tr-gold)" />
      <ellipse cx="200" cy="396" rx="118" ry="42" fill="url(#tr-gold)" />
      {Array.from({ length: 70 }).map((_, i) => {
        const x = 28 + ((i * 97) % 344)
        const y = 372 + ((i * 53) % 140)
        return <ellipse key={i} cx={x} cy={y} rx="8.5" ry="3.6" fill="none" stroke="#3f2c0f" strokeWidth="0.9" opacity="0.55" />
      })}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 60 + ((i * 71) % 280)
        const y = 380 + ((i * 37) % 100)
        return <ellipse key={i} cx={x} cy={y} rx="8.5" ry="3.6" fill="#f6ebc4" opacity="0.5" />
      })}

      {/* 積まれた金の延べ棒 */}
      {[
        [58, 446],
        [98, 446],
        [78, 428],
        [282, 452],
        [322, 452],
        [302, 434],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 18 L6 0 H34 L40 18 Z" fill="url(#tr-bar)" stroke="#3f2c0f" strokeWidth="0.8" />
          <path d="M6 0 H34 L32 5 H8 Z" fill="#fff6d8" opacity="0.6" />
        </g>
      ))}

      {/* 開いた宝箱 */}
      <path d="M128 318 Q200 262 272 318 Z" fill="#1d0f08" stroke="#a88b58" strokeWidth="2.4" />
      <path d="M150 314 Q200 280 250 314" fill="none" stroke="#a88b58" strokeWidth="1" opacity="0.6" />
      <ellipse cx="200" cy="320" rx="72" ry="13" fill="rgba(255,240,196,0.95)" />
      <rect x="128" y="320" width="144" height="70" rx="5" fill="url(#tr-wood)" stroke="#a88b58" strokeWidth="2.4" />
      <path d="M152 320 V390 M248 320 V390" stroke="#a88b58" strokeWidth="2" opacity="0.8" />
      <rect x="190" y="338" width="20" height="26" rx="3" fill="url(#tr-gold)" stroke="#3f2c0f" strokeWidth="0.8" />
      <circle cx="200" cy="349" r="2.6" fill="#120905" />

      {/* 宝石：色は深く、光は一点だけ */}
      <g>
        <polygon points="96,404 110,390 124,404 110,424" fill="#7a1220" />
        <polygon points="96,404 110,390 110,404" fill="#c8384a" opacity="0.85" />
        <polygon points="294,396 309,382 324,396 309,416" fill="#16324f" />
        <polygon points="294,396 309,382 309,396" fill="#4f86b8" opacity="0.8" />
        <polygon points="232,430 245,418 258,430 245,446" fill="#174634" />
        <polygon points="232,430 245,418 245,430" fill="#4fa27f" opacity="0.8" />
      </g>

      {/* 転がる王冠 */}
      <g transform="rotate(-14 150 398)">
        <path d="M128 404 L132 378 L141 392 L150 372 L159 392 L168 378 L172 404 Z" fill="url(#tr-gold)" stroke="#3f2c0f" strokeWidth="0.9" />
        <rect x="127" y="402" width="46" height="8" rx="2" fill="#b08d4a" stroke="#3f2c0f" strokeWidth="0.9" />
        <circle cx="150" cy="406" r="2.4" fill="#8a1626" />
      </g>

      {/* 光の中を舞う金粉 */}
      {Array.from({ length: 46 }).map((_, i) => {
        const y = (i * 131) % 360
        const spread = 30 + y * 0.42
        const x = 200 + ((((i * 83) % 200) - 100) / 100) * spread
        return <circle key={i} cx={x} cy={y} r={0.7 + (i % 3) * 0.6} fill="#f6ebc4" opacity={0.18 + (i % 5) * 0.11} />
      })}

      <rect width="400" height="520" fill="url(#tr-vig)" />
    </svg>
  )
}

/** 最終敗北：地下牢 */
export function DungeonArt({ className = '' }: { className?: string }) {
  const img = useOptionalImage('lose_dungeon.png')
  if (img) return <img src={img} alt="地下牢" className={`${className} object-cover`} draggable={false} />
  return (
    <svg viewBox="0 0 400 520" className={className} preserveAspectRatio="xMidYMid slice" aria-label="地下牢">
      <defs>
        <radialGradient id="dg-bg" cx="74%" cy="20%" r="85%">
          <stop offset="0" stopColor="#231417" />
          <stop offset="0.45" stopColor="#0c0809" />
          <stop offset="1" stopColor="#020102" />
        </radialGradient>
        <linearGradient id="dg-iron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#060607" />
          <stop offset="0.34" stopColor="#5a5a5e" />
          <stop offset="0.5" stopColor="#2a2a2d" />
          <stop offset="1" stopColor="#040405" />
        </linearGradient>
        <linearGradient id="dg-blood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a1626" />
          <stop offset="1" stopColor="#2a060b" />
        </linearGradient>
        <radialGradient id="dg-torch" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(224,150,70,0.38)" />
          <stop offset="0.5" stopColor="rgba(190,90,40,0.1)" />
          <stop offset="1" stopColor="rgba(190,90,40,0)" />
        </radialGradient>
        <linearGradient id="dg-floorlight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(224,170,100,0.16)" />
          <stop offset="1" stopColor="rgba(224,170,100,0)" />
        </linearGradient>
        <radialGradient id="dg-vig" cx="50%" cy="46%" r="72%">
          <stop offset="0.4" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.92)" />
        </radialGradient>
      </defs>
      <rect width="400" height="520" fill="url(#dg-bg)" />

      {/* 石壁 */}
      {Array.from({ length: 13 }).map((_, r) =>
        Array.from({ length: 7 }).map((_, c) => {
          const off = r % 2 ? 36 : 0
          return (
            <rect key={`${r}-${c}`} x={c * 72 - off} y={r * 38} width="69" height="35" rx="2" fill="#0e0b0c" stroke="#1e1719" strokeWidth="1.2" />
          )
        }),
      )}

      {/* 遠い松明：届くのは乏しい灯りだけ */}
      <circle cx="322" cy="92" r="130" fill="url(#dg-torch)" />
      <rect x="318.5" y="96" width="7" height="46" fill="#1c130c" />
      <path d="M322 66 q-12 17 0 32 q12 -15 0 -32z" fill="#c9762c" />
      <path d="M322 77 q-5 8 0 16 q5 -8 0 -16z" fill="#f3d48c" />
      <polygon points="250,470 400,300 400,470" fill="url(#dg-floorlight)" />

      {/* 壁を伝う古い血 */}
      <path d="M58 0 q-7 58 0 118 q5 -8 3 -22 q4 -48 -3 -96z" fill="url(#dg-blood)" opacity="0.8" />
      <path d="M118 0 q-4 36 0 70 q4 -34 0 -70z" fill="url(#dg-blood)" opacity="0.6" />
      <ellipse cx="96" cy="470" rx="46" ry="9" fill="url(#dg-blood)" opacity="0.55" />

      {/* うずくまる影 */}
      <path d="M146 472 Q142 404 176 382 Q200 372 224 382 Q258 404 254 472 Z" fill="#050404" />
      <path d="M176 372 Q174 340 200 336 Q226 340 224 372 Q214 386 200 388 Q186 386 176 372 Z" fill="#070505" />
      <path d="M222 346 Q232 366 226 384 M254 468 Q256 410 226 384" stroke="#8a6a48" strokeWidth="1.4" opacity="0.55" fill="none" />
      {/* 壁に繋ぐ鎖 */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={246 + i * 16} cy={402 + i * 9} rx="6.5" ry="9.5" fill="none" stroke="#5f5f63" strokeWidth="2.6" transform={`rotate(-32 ${246 + i * 16} ${402 + i * 9})`} />
      ))}
      <rect x="334" y="446" width="30" height="16" rx="3" fill="#2a2a2d" stroke="#5f5f63" strokeWidth="1" />

      {/* 床 */}
      <rect x="0" y="470" width="400" height="50" fill="#040303" />
      <line x1="0" y1="470" x2="400" y2="470" stroke="#1e1719" strokeWidth="1.2" />

      {/* 鉄格子（手前） */}
      {[38, 98, 158, 242, 302, 362].map((x) => (
        <rect key={x} x={x - 7} y="0" width="14" height="520" fill="url(#dg-iron)" />
      ))}
      <rect x="0" y="118" width="400" height="15" fill="url(#dg-iron)" />
      <rect x="0" y="328" width="400" height="15" fill="url(#dg-iron)" />
      {[38, 98, 158, 242, 302, 362].flatMap((x) =>
        [125.5, 335.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#0a0a0b" stroke="#5a5a5e" strokeWidth="0.8" />),
      )}

      {/* 錠前 */}
      <path d="M188 300 v-12 a12 12 0 0 1 24 0 v12" fill="none" stroke="#5f5f63" strokeWidth="4.5" />
      <rect x="179" y="298" width="42" height="36" rx="5" fill="#161617" stroke="#5f5f63" strokeWidth="2" />
      <circle cx="200" cy="313" r="4.6" fill="#040405" />
      <path d="M198 315 h4 l1.6 9 h-7.2z" fill="#040405" />

      <rect width="400" height="520" fill="url(#dg-vig)" />
    </svg>
  )
}
