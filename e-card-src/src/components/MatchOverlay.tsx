import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import type { SetRecord } from '../game/types'
import { score } from '../game/logic'
import { TreasureArt, DungeonArt } from '../art/Endings'
import { AngelIcon, DemonIcon } from '../art/Icons'

interface Props {
  playerWon: boolean
  history: SetRecord[]
  onRestart: () => void
}

/** 5 勝到達時の MATCH OVER 画面 */
export function MatchOverlay({ playerWon, history, onRestart }: Props) {
  const { player: playerWins, cpu: cpuWins } = score(history)

  return (
    <motion.div
      className="absolute inset-0 z-40 overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        {playerWon ? <TreasureArt className="h-full w-full" /> : <DungeonArt className="h-full w-full" />}
      </motion.div>

      {playerWon && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_34%_at_50%_62%,rgba(240,214,150,0.3),transparent_72%)]"
          animate={{ opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
      )}
      {!playerWon && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,transparent_42%,rgba(52,2,8,0.7)_100%)]"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}

      <div className="safe-top safe-bottom relative h-full">
      {/* safe-area の余白は外側、画面内の余白は内側で持つ（同じ要素に置くと上書きし合う） */}
      <div className="flex h-full flex-col items-center justify-between px-5 py-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center"
        >
          <p className="font-display text-xs tracking-[0.6em] text-bone/70 drop-shadow">MATCH OVER</p>
          <div className="rule-brass mx-auto mt-2 w-44 opacity-80" />
          <div className="mt-3 flex items-center justify-center gap-3">
            {playerWon ? <AngelIcon className="h-16 w-16" /> : <DemonIcon className="h-16 w-16" />}
            <h2
              className={`${playerWon ? 'gold-text' : 'blood-text'} whitespace-nowrap text-[clamp(2rem,11vw,3rem)] font-black leading-tight tracking-[0.06em] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]`}
              style={{ fontFamily: 'var(--font-serif-jp)' }}
            >
              {playerWon ? '完全勝利' : '地下行き'}
              <br />
              <span className="text-3xl">{playerWon ? '大逆転！' : '決定...'}</span>
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="plate w-full rounded-md border border-gold/30 p-4 text-center backdrop-blur-sm"
        >
          <p className="whitespace-pre-line text-sm leading-relaxed tracking-[0.04em] text-bone/85" style={{ fontFamily: 'var(--font-serif-jp)' }}>
            {playerWon
              ? '莫大な地下財宝はあなたのものだ。\n悪魔の囁きを退け、天使が微笑んだ。'
              : '鉄格子が閉まる音が響く。\n次に地上の光を見るのはいつになるか...'}
          </p>
          <div className="rule-brass mx-auto mt-3 w-32 opacity-60" />
          <p className="mt-3 font-display text-2xl font-bold tracking-[0.1em]">
            <span className="gold-text">YOU {playerWins}</span>
            <span className="mx-3 text-bone/35">—</span>
            <span className="blood-text">{cpuWins} CPU</span>
          </p>
          <p className="mt-1 text-[11px] tracking-[0.2em] text-bone/45">全 {history.length} セット</p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onRestart}
            className="btn-brass mt-4 flex w-full items-center justify-center gap-2 rounded-md py-3.5 font-display text-[15px] font-semibold tracking-[0.2em]"
          >
            <RotateCcw size={18} />
            もう一度挑む
          </motion.button>
        </motion.div>
      </div>
      </div>
    </motion.div>
  )
}
