import { motion } from 'framer-motion'
import { Crown, Link2, Vibrate, VibrateOff, Volume2, VolumeX } from 'lucide-react'
import type { Side } from '../game/types'
import { KingArt, SlaveArt } from '../art/CardArt'

interface Props {
  onChoose: (side: Side) => void
  muted: boolean
  onToggleMute: () => void
  /** 振動に対応している端末かどうか。非対応ならボタンを出さない */
  hapticsAvailable: boolean
  hapticsOn: boolean
  onToggleHaptics: () => void
  bonusMode: boolean
  onToggleBonus: () => void
}

export function StartScreen({
  onChoose,
  muted,
  onToggleMute,
  hapticsAvailable,
  hapticsOn,
  onToggleHaptics,
  bonusMode,
  onToggleBonus,
}: Props) {
  return (
    <div className="gamble-bg safe-top safe-bottom relative mx-auto h-[100dvh] max-w-md overflow-hidden">
      <div className="vignette" />
      {/* safe-area の余白は外側、画面内の余白は内側で持つ（同じ要素に置くと上書きし合う） */}
      <div className="relative flex h-full flex-col items-center justify-between px-5 py-4">
        <div
          className="absolute right-4 top-4 z-10 flex gap-2"
          style={{ marginTop: 'env(safe-area-inset-top, 0px)' }}
        >
          {hapticsAvailable && (
            <button
              type="button"
              onClick={onToggleHaptics}
              className="plate rounded-full border border-gold/30 p-2 text-gold"
              aria-label={hapticsOn ? '振動をオフ' : '振動をオン'}
            >
              {hapticsOn ? <Vibrate size={18} /> : <VibrateOff size={18} />}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            className="plate rounded-full border border-gold/30 p-2 text-gold"
            aria-label={muted ? 'ミュート解除' : 'ミュート'}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 mt-5 flex flex-col items-center text-center"
        >
          <p className="font-display text-[10.5px] tracking-[0.62em] text-gold/75">EMPEROR CARD</p>
          <h1
            className="gold-text mt-2 text-[clamp(2.6rem,9.5dvh,3.75rem)] font-black leading-none tracking-[0.06em]"
            style={{ fontFamily: 'var(--font-serif-jp)' }}
          >
            Eカード
          </h1>
          <div className="rule-brass mt-3 w-48" />
          <p className="mt-2.5 text-[11px] tracking-[0.22em] text-bone/50">5勝先取 ─ 1セットごとに陣営交代</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative z-10 w-full"
        >
          <p
            className="mb-2.5 text-center text-sm tracking-[0.34em] text-gold-light/90"
            style={{ fontFamily: 'var(--font-serif-jp)' }}
          >
            最初の陣営を選べ
          </p>
          <div className="grid grid-cols-2 gap-3">
            <SideButton side="king" onChoose={onChoose} />
            <SideButton side="slave" onChoose={onChoose} bonus={bonusMode} />
          </div>

          {/* 奴隷ボーナス（倍率）モード */}
          <button
            type="button"
            role="switch"
            aria-checked={bonusMode}
            onClick={onToggleBonus}
            className={`plate mt-2.5 flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors ${
              bonusMode ? 'border-gold/70' : 'border-white/10'
            }`}
          >
            <span
              className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
                bonusMode ? 'border-gold-light/70 bg-gold' : 'border-white/15 bg-black/70'
              }`}
            >
              <span
                className={`absolute top-[1px] h-5 w-5 rounded-full shadow transition-all ${
                  bonusMode ? 'left-[21px] bg-[#f3ead3]' : 'left-[1px] bg-bone/55'
                }`}
              />
            </span>
            <span className="min-w-0">
              <span
                className={`block text-sm font-semibold tracking-[0.14em] ${bonusMode ? 'text-gold-light' : 'text-bone/80'}`}
                style={{ fontFamily: 'var(--font-serif-jp)' }}
              >
                奴隷ボーナス
              </span>
              <span className="block text-[10px] leading-tight text-bone/50">
                奴隷側で王を討つと一気に2勝分（CPUも同条件）
              </span>
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative z-10 w-full rounded-sm border border-white/[0.08] bg-black/45 px-3 py-2 text-[10.5px] leading-relaxed text-bone/50"
        >
          <p>王様 ＞ 市民 ／ 市民 ＞ 奴隷 ／ 奴隷 ＞ 王様</p>
          <p>奴隷側が先に伏せる。市民同士は引き分け（最大5ターン）</p>
          <p>CPUの表情は本音とは限らない。上スワイプでも出せる</p>
        </motion.div>
      </div>
    </div>
  )
}

function SideButton({ side, onChoose, bonus = false }: { side: Side; onChoose: (s: Side) => void; bonus?: boolean }) {
  const isKing = side === 'king'
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={() => onChoose(side)}
      className={`relative flex flex-col items-center gap-1.5 rounded-md border p-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.65)] ${
        isKing
          ? 'border-gold/55 bg-gradient-to-b from-blood-dark/90 to-black/90'
          : 'border-iron/40 bg-gradient-to-b from-iron-dark/95 to-black/90'
      }`}
    >
      {bonus && (
        <span className="absolute -right-1.5 -top-2 rounded-sm bg-gold-light px-2 py-0.5 text-[10px] font-black text-black shadow">
          勝てば×2
        </span>
      )}
      <div className="aspect-[2/3] w-[min(6rem,11dvh)] overflow-hidden rounded-[5%] shadow-[0_8px_24px_rgba(0,0,0,0.8)]">
        {isKing ? <KingArt /> : <SlaveArt />}
      </div>
      <div
        className="flex items-center gap-1.5 text-base font-semibold tracking-[0.16em]"
        style={{ fontFamily: 'var(--font-serif-jp)' }}
      >
        {isKing ? <Crown size={15} className="text-gold" /> : <Link2 size={15} className="text-iron" />}
        <span className={isKing ? 'text-gold-light' : 'text-bone'}>{isKing ? '王様側' : '奴隷側'}</span>
      </div>
      <p className="text-[10px] leading-tight tracking-[0.04em] text-bone/45">
        {isKing ? '王様1枚＋市民4枚・後攻' : '奴隷1枚＋市民4枚・先攻'}
      </p>
    </motion.button>
  )
}
