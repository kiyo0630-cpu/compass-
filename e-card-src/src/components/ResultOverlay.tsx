import { motion, useIsPresent } from 'framer-motion'
import type { CardType, Outcome } from '../game/types'
import { CARD_LABEL } from '../game/logic'
import { Card } from './Card'
import { AngelIcon, DemonIcon } from '../art/Icons'

interface Props {
  kind: 'turn' | 'set'
  outcome: Outcome
  playerCard: CardType
  cpuCard: CardType
  turn: number
  setNo: number
  playerWins: number
  cpuWins: number
  /** このセットで勝者が得たポイント（奴隷ボーナスなら 2） */
  points: number
  matchDecided: boolean
  onNext: () => void
}

const TITLE: Record<Outcome, { main: string; sub: string; cls: string }> = {
  win: { main: 'あなたの勝利！', sub: 'YOU WIN THIS SET', cls: 'gold-text' },
  lose: { main: 'あなたの敗北...', sub: 'YOU LOSE THIS SET', cls: 'blood-text' },
  draw: { main: '引き分け', sub: 'DRAW', cls: 'text-bone/80' },
}

/**
 * ターン引き分け／セット決着時のオーバーレイ。
 * 場のカードが消えて結果が分からなくならないよう、両者のカードを大きく並べて表示する。
 */
export function ResultOverlay({
  kind,
  outcome,
  playerCard,
  cpuCard,
  turn,
  setNo,
  playerWins,
  cpuWins,
  points,
  matchDecided,
  onNext,
}: Props) {
  const t = TITLE[outcome]
  // 閉じるアニメーション中は操作を遮らない（次のターンの手札をすぐ触れるように）
  const isPresent = useIsPresent()
  const isSetDraw = kind === 'set' && outcome === 'draw'
  const nextLabel = matchDecided ? '最終結果を見る' : kind === 'turn' ? '次のターンへ' : '次のセットへ（陣営交代）'

  return (
    <motion.div
      className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/[0.88] px-5 backdrop-blur-sm ${
        isPresent ? '' : 'pointer-events-none'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* 天使／悪魔の演出 */}
      {kind === 'set' && outcome === 'win' && (
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(62%_46%_at_50%_26%,rgba(200,170,115,0.26),transparent_72%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.7] }}
          transition={{ duration: 1.2 }}
        />
      )}
      {kind === 'set' && outcome === 'lose' && (
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(62%_46%_at_50%_26%,rgba(150,26,42,0.42),transparent_72%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 1.2 }}
        />
      )}

      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
        className="relative flex w-full flex-col items-center"
      >
        <p className="font-display text-[11px] tracking-[0.42em] text-bone/45">
          SET {setNo} ／ TURN {turn}
        </p>
        <div className="rule-brass mt-2 w-40 opacity-70" />

        <div className="mt-3 flex items-center gap-3">
          {kind === 'set' && outcome === 'win' && <AngelIcon className="h-14 w-14" />}
          {kind === 'set' && outcome === 'lose' && <DemonIcon className="h-14 w-14" />}
          <h2
            className={`${t.cls} whitespace-nowrap text-center text-[clamp(1.6rem,8.5vw,2.6rem)] font-black leading-none tracking-[0.04em]`}
            style={{ fontFamily: 'var(--font-serif-jp)' }}
          >
            {isSetDraw ? '引き分け' : t.main}
          </h2>
        </div>
        <p className="mt-2 font-display text-[11px] tracking-[0.42em] text-bone/45">{isSetDraw ? 'SET DRAW ─ 5ターン決着なし' : t.sub}</p>
        {kind === 'set' && points >= 2 && (
          <motion.p
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.25, 1], opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className={`mt-3 rounded-sm border px-4 py-1 text-sm font-bold tracking-[0.1em] ${
              outcome === 'win'
                ? 'border-gold-light/80 bg-gold/15 text-gold-light shadow-[0_0_16px_rgba(200,170,115,0.4)]'
                : 'border-crimson/80 bg-blood/25 text-crimson-light shadow-[0_0_16px_rgba(150,26,42,0.55)]'
            }`}
          >
            {outcome === 'win' ? '奴隷が王を討った！ 一気に +2' : '奴隷に王を討たれた… CPU +2'}
          </motion.p>
        )}

        {/* お互いのカード */}
        <div className="mt-5 flex w-full items-end justify-center gap-5">
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-display text-[11px] tracking-[0.3em] text-crimson">CPU</span>
            <Card type={cpuCard} faceUp className="w-[32vw] max-w-[140px]" glow={outcome === 'lose' ? 'blood' : null} />
            <span className="text-sm font-semibold tracking-[0.3em] text-bone/80" style={{ fontFamily: 'var(--font-serif-jp)' }}>{CARD_LABEL[cpuCard].ja}</span>
          </div>
          <div className="pb-8 font-display text-lg tracking-[0.25em] text-bone/35">VS</div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-display text-[11px] tracking-[0.3em] text-gold">YOU</span>
            <Card type={playerCard} faceUp className="w-[32vw] max-w-[140px]" glow={outcome === 'win' ? 'gold' : null} />
            <span className="text-sm font-semibold tracking-[0.3em] text-bone/80" style={{ fontFamily: 'var(--font-serif-jp)' }}>{CARD_LABEL[playerCard].ja}</span>
          </div>
        </div>

        {kind === 'set' && (
          <p className="mt-4 font-display text-sm tracking-[0.14em] text-bone/60">
            現在 <span className="gold-text text-base font-bold">YOU {playerWins}</span>
            <span className="mx-2 text-bone/35">—</span>
            <span className="blood-text text-base font-bold">{cpuWins} CPU</span>
          </p>
        )}
        {kind === 'turn' && (
          <p className="mt-4 text-xs tracking-[0.08em] text-bone/55">市民同士 ─ カードを破棄して次のターンへ</p>
        )}

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onNext}
          className="btn-brass mt-5 w-full max-w-xs rounded-md py-3.5 font-display text-[15px] font-semibold tracking-[0.2em]"
        >
          {nextLabel}
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
