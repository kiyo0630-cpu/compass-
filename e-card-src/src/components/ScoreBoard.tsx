import { useEffect, useRef } from 'react'
import type { SetRecord } from '../game/types'
import { WIN_TARGET } from '../game/types'
import { score } from '../game/logic'
import { AngelIcon, DemonIcon } from '../art/Icons'

interface Props {
  history: SetRecord[]
  currentSet: number
  matchOver: boolean
}

function Cell({ record, forCpu }: { record: SetRecord; forCpu: boolean }) {
  const won = forCpu ? record.outcome === 'lose' : record.outcome === 'win'
  const lost = forCpu ? record.outcome === 'win' : record.outcome === 'lose'
  const double = record.points >= 2
  if (won || lost) {
    const ring = won
      ? `border-gold/60 bg-gold/10 ${double ? 'shadow-[0_0_10px_1px_rgba(200,170,115,0.55)] border-gold-light/80' : ''}`
      : `border-blood/80 bg-blood/15 ${double ? 'shadow-[0_0_10px_1px_rgba(150,26,42,0.7)] border-crimson/80' : ''}`
    return (
      <div className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${ring}`}>
        {won ? <AngelIcon className="h-6 w-6" /> : <DemonIcon className="h-6 w-6" />}
        {double && (
          <span
            className={`absolute -right-1.5 -top-1 rounded-full px-1 text-[8px] font-black leading-[12px] ${
              won ? 'bg-gold-light text-black' : 'bg-blood text-bone'
            }`}
          >
            ×2
          </span>
        )}
      </div>
    )
  }
  return (
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-bone/40">
      -
    </div>
  )
}

function Pending() {
  return <div className="pulse-dash h-7 w-7 shrink-0 rounded-full border border-dashed border-gold-light/80" />
}

/** サッカー PK 風スコアボード：YOU / CPU の 2 行で全セット履歴を横並び表示 */
export function ScoreBoard({ history, currentSet, matchOver }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { player, cpu } = score(history)
  const cols = Math.max(WIN_TARGET, history.length + (matchOver ? 0 : 1))

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
  }, [history.length])

  return (
    <div className="plate rounded-md border border-gold/25 px-2 py-1.5">
      <div className="flex items-stretch gap-2">
        {/* ラベル＆合計 */}
        <div className="flex shrink-0 flex-col justify-around font-display text-[11px] font-semibold tracking-[0.18em]">
          <div className="flex items-center gap-1.5">
            <span className="gold-text w-8">YOU</span>
            <span className="w-4 text-center text-lg leading-none tracking-normal text-gold-light">{player}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="blood-text w-8">CPU</span>
            <span className="w-4 text-center text-lg leading-none tracking-normal text-crimson">{cpu}</span>
          </div>
        </div>
        <div className="w-px bg-gold/25" />
        {/* セット履歴 */}
        <div ref={scrollRef} className="no-scrollbar flex-1 overflow-x-auto">
          <div className="flex flex-col gap-1 py-1 pr-2">
            {(['you', 'cpu'] as const).map((row) => (
              <div key={row} className="flex items-center gap-1.5">
                {Array.from({ length: cols }).map((_, i) => {
                  const h = history[i]
                  if (h) return <Cell key={i} record={h} forCpu={row === 'cpu'} />
                  if (i === currentSet - 1 && !matchOver) return <Pending key={i} />
                  return <div key={i} className="h-7 w-7 shrink-0 rounded-full border border-white/[0.07]" />
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
