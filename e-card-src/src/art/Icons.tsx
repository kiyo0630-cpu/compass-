import { useOptionalImage } from './useOptionalImage'

/*
 * 勝敗の印（スコアボードと結果表示で使う）
 * 可愛らしさは排し、紋章のような単色のシルエットにする。
 *   天使 = 鈍い金の翼と光輪 / 悪魔 = 深い赤の角と髑髏
 */

/** 黄金の天使（勝利） */
export function AngelIcon({ className = '' }: { className?: string }) {
  const img = useOptionalImage('angel.png')
  if (img) return <img src={img} alt="天使" className={`${className} object-contain`} draggable={false} />
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="天使">
      <defs>
        <linearGradient id="angel-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1e6c8" />
          <stop offset="0.5" stopColor="#bfa36c" />
          <stop offset="1" stopColor="#6d5530" />
        </linearGradient>
        <radialGradient id="angel-halo" cx="50%" cy="46%" r="50%">
          <stop offset="0" stopColor="rgba(232,214,170,0.42)" />
          <stop offset="1" stopColor="rgba(232,214,170,0)" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#angel-halo)" />
      {/* 翼：外へ鋭く伸びる三段の羽 */}
      <g fill="url(#angel-gold)">
        <path d="M30 27 C22 15 11 12 2 16 C8 18 11 21 12.5 25 C8 24 5 25 2.5 28 C8 28 12 30 14.5 33.5 C11 33.5 9 35 7.5 38 C14 37 20 38 26 43 Z" />
        <path d="M34 27 C42 15 53 12 62 16 C56 18 53 21 51.5 25 C56 24 59 25 61.5 28 C56 28 52 30 49.5 33.5 C53 33.5 55 35 56.5 38 C50 37 44 38 38 43 Z" />
      </g>
      {/* 光輪 */}
      <ellipse cx="32" cy="12.5" rx="8" ry="2.6" fill="none" stroke="#f1e6c8" strokeWidth="1.6" />
      {/* 顔のない像 */}
      <circle cx="32" cy="22" r="5" fill="url(#angel-gold)" />
      <path d="M25.5 54 C25.5 40 28 29.5 32 29.5 C36 29.5 38.5 40 38.5 54 Z" fill="url(#angel-gold)" />
      <path d="M32 31 V54" stroke="#6d5530" strokeWidth="0.8" opacity="0.7" />
    </svg>
  )
}

/** 血色の悪魔（敗北） */
export function DemonIcon({ className = '' }: { className?: string }) {
  const img = useOptionalImage('demon.png')
  if (img) return <img src={img} alt="悪魔" className={`${className} object-contain`} draggable={false} />
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="悪魔">
      <defs>
        <linearGradient id="demon-blood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d24658" />
          <stop offset="0.5" stopColor="#8a1626" />
          <stop offset="1" stopColor="#3a070d" />
        </linearGradient>
        <radialGradient id="demon-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgba(138,22,38,0.55)" />
          <stop offset="1" stopColor="rgba(138,22,38,0)" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#demon-aura)" />
      {/* 山羊の角 */}
      <g fill="url(#demon-blood)">
        <path d="M22 26 C12 22 7 13 10 3 C13 12 19 17 27 20 Z" />
        <path d="M42 26 C52 22 57 13 54 3 C51 12 45 17 37 20 Z" />
      </g>
      {/* 髑髏 */}
      <path
        d="M32 16 C22 16 16.5 22.5 16.5 31 C16.5 37 19 41 22.5 43.5 V50 Q22.5 53 25.5 53 H38.5 Q41.5 53 41.5 50 V43.5 C45 41 47.5 37 47.5 31 C47.5 22.5 42 16 32 16 Z"
        fill="url(#demon-blood)"
      />
      {/* 眼窩・鼻孔・歯 */}
      <path d="M20.5 30 L29 32.5 L27 38 Q22 38.5 20.5 34 Z" fill="#090203" />
      <path d="M43.5 30 L35 32.5 L37 38 Q42 38.5 43.5 34 Z" fill="#090203" />
      <path d="M32 38.5 L29.8 43.5 H34.2 Z" fill="#090203" />
      <path d="M26.5 46.5 V53 M29.3 46.5 V53 M32 46.5 V53 M34.7 46.5 V53 M37.5 46.5 V53" stroke="#090203" strokeWidth="1.1" />
      <path d="M24 46.5 H40" stroke="#090203" strokeWidth="1.1" />
    </svg>
  )
}
