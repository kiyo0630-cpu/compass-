import type { Side } from '../game/types'
import { MAX_TURNS } from '../game/types'

const CITIZENS = MAX_TURNS - 1

function PipRow({ label, cls, discarded }: { label: string; cls: string; discarded: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className={`w-6 text-[8px] font-bold tracking-wider ${cls}`}>{label}</span>
      {Array.from({ length: CITIZENS }).map((_, i) => (
        <span
          key={i}
          className={`flex h-[15px] w-[11px] items-center justify-center rounded-[2px] text-[7px] font-bold leading-none ${
            i < discarded
              ? 'border border-iron/60 bg-[#20242b] text-bone/85 shadow-[0_0_4px_rgba(0,0,0,0.6)]'
              : 'border border-dashed border-white/15 text-transparent'
          }`}
        >
          市
        </span>
      ))}
    </div>
  )
}

/** 捨て札（墓場）トラッカー：このセットで消費された市民を両者ぶん並べる */
export function Graveyard({ discarded }: { discarded: number }) {
  return (
    <div className="flex flex-col gap-1 rounded-sm border border-gold/15 bg-black/45 px-1.5 py-1.5">
      <span className="text-[8px] tracking-[0.2em] text-bone/50">捨て札 市民</span>
      <PipRow label="CPU" cls="text-crimson/90" discarded={discarded} />
      <PipRow label="YOU" cls="text-gold/80" discarded={discarded} />
    </div>
  )
}

/** 相手の残り手札に特殊カードが含まれる割合（単純計算）。ターンが進むほど跳ね上がる */
export function Odds({ cpuSide, remaining }: { cpuSide: Side; remaining: number }) {
  const n = Math.max(1, remaining)
  const pct = Math.round(100 / n)
  const tone =
    pct >= 100 ? 'text-[#dc4a5e]' : pct >= 50 ? 'text-crimson' : pct >= 33 ? 'text-copper' : 'text-gold-light'
  return (
    <div className="flex flex-col items-center rounded-sm border border-gold/15 bg-black/45 px-2 py-1.5">
      <span className="text-[8px] tracking-[0.15em] text-bone/50">相手の{cpuSide === 'king' ? '王様' : '奴隷'}</span>
      <span className={`font-display text-xl font-bold leading-tight ${tone} ${pct >= 50 ? 'animate-pulse' : ''}`}>1/{n}</span>
      <span className={`text-[10px] font-bold leading-none ${tone}`}>{pct >= 100 ? '確定' : `${pct}%`}</span>
    </div>
  )
}
