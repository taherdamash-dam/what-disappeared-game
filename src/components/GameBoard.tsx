import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flame,
  Heart,
  HelpCircle,
  Lightbulb,
  Pause,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { DIFFICULTY_PRESETS, getGridColumns } from '../game/difficulty';
import { I18N } from '../game/i18n';
import type { FeedbackBanner, GameItem, Language, RoundData, RoundPhase } from '../game/types';
import { ItemIllustration } from './ItemIllustration';

interface GameBoardProps {
  language: Language;
  soundEnabled: boolean;
  score: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  round: RoundData;
  phase: RoundPhase;
  timeRemaining: number;
  feedback: FeedbackBanner | null;
  burstKey: number;
  onReadySkip: () => void;
  onPickChoice: (item: GameItem) => void;
  onUseHint: () => void;
  onNextStage: () => void;
  onPause: () => void;
  onToggleSound: () => void;
}

const BURST_PARTICLES = [
  { bx: '-90px', by: '-75px', br: '-35deg', color: '#FFD166', size: 12 },
  { bx: '-40px', by: '-95px', br: '25deg', color: '#16A36E', size: 10 },
  { bx: '28px', by: '-92px', br: '-20deg', color: '#F26430', size: 11 },
  { bx: '86px', by: '-68px', br: '40deg', color: '#2B82D9', size: 12 },
  { bx: '-105px', by: '-12px', br: '15deg', color: '#FF99C8', size: 9 },
  { bx: '104px', by: '-10px', br: '-30deg', color: '#9775FA', size: 10 },
  { bx: '-70px', by: '45px', br: '50deg', color: '#FFD43B', size: 9 },
  { bx: '74px', by: '40px', br: '-45deg', color: '#4ECDC4', size: 11 },
  { bx: '0px', by: '-110px', br: '12deg', color: '#F26430', size: 10 },
  { bx: '-18px', by: '62px', br: '-15deg', color: '#51CF66', size: 9 },
];

export const GameBoard: React.FC<GameBoardProps> = ({
  language,
  soundEnabled,
  score,
  streak,
  hearts,
  maxHearts,
  round,
  phase,
  timeRemaining,
  feedback,
  burstKey,
  onReadySkip,
  onPickChoice,
  onUseHint,
  onNextStage,
  onPause,
  onToggleSound,
}) => {
  const t = I18N[language];
  const isAr = language === 'ar';
  const preset = DIFFICULTY_PRESETS[round.config.difficulty];
  const { config } = round;

  const progressPct =
    config.memorizeSeconds > 0
      ? Math.max(0, Math.min(100, (timeRemaining / config.memorizeSeconds) * 100))
      : 0;
  const isUrgent = phase === 'MEMORIZE' && timeRemaining <= 3;

  const missingIds = new Set(round.missingItems.map((i) => i.id));
  const foundIds = new Set(round.foundIds);
  const wrongPickedIds = new Set(round.wrongPickedIds);
  const remainingMissingCount = round.missingItems.length - round.foundIds.length;

  const isCompactGrid = config.itemCount >= 12;
  const isVeryDenseGrid = config.itemCount >= 15;

  const boardItemsToRender: Array<GameItem | 'MYSTERY'> =
    phase === 'MEMORIZE' || phase === 'HIDING'
      ? round.originalItems
      : phase === 'FEEDBACK'
        ? round.originalItems
        : round.recallItems;

  const showHintButton = phase === 'RECALL' && !round.hintUsed && remainingMissingCount > 0;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="relative min-h-dvh w-full flex flex-col justify-between overflow-hidden bg-[#F6F1E6]">
      {/* Subtle sunlit paper playmat backdrop */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <img
          src="/src/assets/images/game_table_surface_1798040095363.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-85"
        />
      </div>

      {/* Perimeter Top HUD */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-2.5 px-3 py-3 sm:px-6 sm:py-4 border-b border-[#E2D9C6]/80 bg-[#FCF9F2]/75">
        {/* Stage & Difficulty (clean unboxed text) */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-lg sm:text-xl text-[#24303C] tabular-nums whitespace-nowrap">
              {t.stage} {config.stage}
            </span>
            <span
              className="text-xs font-bold whitespace-nowrap"
              style={{ color: preset.accentDark }}
            >
              {t.difficultyLabels[config.difficulty]}
              {config.themedCategory ? ` · ${t.categoryLabels[config.themedCategory]}` : ''}
            </span>
          </div>
        </div>

        {/* Score, Streak, Hearts */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-1.5" aria-label={`${t.score}: ${score}`}>
            <span className="text-xs sm:text-sm font-bold text-[#5A6573] hidden sm:inline">
              {t.score}
            </span>
            <span className="font-display font-extrabold text-xl sm:text-2xl text-[#24303C] tabular-nums">
              {score}
            </span>
          </div>

          {streak >= 2 && (
            <div
              className="inline-flex items-center gap-1 text-[#C46B00] font-display font-bold text-base sm:text-lg tabular-nums"
              title={t.streak}
            >
              <Flame className="w-5 h-5 fill-[#F59E0B] text-[#C46B00]" aria-hidden="true" />
              <span>{streak}</span>
            </div>
          )}

          {/* Hearts */}
          <div
            className="flex items-center gap-1"
            role="img"
            aria-label={`${t.hearts}: ${hearts} / ${maxHearts}`}
          >
            {Array.from({ length: maxHearts }).map((_, idx) => {
              const filled = idx < hearts;
              return (
                <Heart
                  key={idx}
                  className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ${
                    filled
                      ? 'fill-[#E0483B] text-[#B13227] scale-100'
                      : 'fill-[#E3DAC8] text-[#C4B9A3] scale-90'
                  }`}
                  aria-hidden="true"
                />
              );
            })}
          </div>
        </div>

        {/* Sound & Pause buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? t.soundOff : t.soundOn}
            className="game-btn inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl bg-white text-[#24303C] border border-[#DDD4C1] border-b-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430]"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#16A36E]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#8B95A1]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onPause}
            aria-label={t.pause}
            className="game-btn inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] sm:px-3 rounded-xl bg-white text-[#24303C] border border-[#DDD4C1] border-b-[3px] text-sm font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430]"
          >
            <Pause className="w-4 h-4 text-[#24303C]" aria-hidden="true" />
            <span className="hidden md:inline">{t.pause}</span>
          </button>
        </div>
      </header>

      {/* Main Playfield */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center gap-4 sm:gap-5 px-3 py-4 sm:px-6 sm:py-5 w-full max-w-5xl mx-auto">
        {/* Phase Prompt + Timer Bar */}
        <div className="w-full max-w-2xl flex flex-col items-center gap-2.5 text-center">
          <div className="w-full flex flex-wrap items-center justify-center gap-2.5">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#24303C] leading-snug">
              {phase === 'MEMORIZE' && t.memorizePrompt}
              {phase === 'HIDING' && t.hidingPrompt}
              {phase === 'RECALL' &&
                (round.missingItems.length === 1
                  ? t.recallPromptOne
                  : t.recallPromptMany(remainingMissingCount, round.missingItems.length))}
              {phase === 'FEEDBACK' && feedback?.message}
            </h2>

            {phase === 'RECALL' && config.shuffleOnRecall && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2B82D9]">
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                {t.shuffledNote}
              </span>
            )}
          </div>

          {/* Memorize countdown bar & Skip button */}
          {phase === 'MEMORIZE' && (
            <div className="w-full flex items-center gap-3">
              <div className="flex-1 h-4 rounded-full bg-[#E5DEC9] overflow-hidden border border-[#D4CAB2] p-0.5">
                <div
                  className="h-full rounded-full transition-[width] duration-100 ease-linear"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: isUrgent ? '#E0483B' : '#16A36E',
                  }}
                />
              </div>
              <span
                className={`font-display font-extrabold text-lg sm:text-xl min-w-[44px] text-center tabular-nums ${
                  isUrgent ? 'text-[#C9362B]' : 'text-[#24303C]'
                }`}
              >
                {Math.ceil(timeRemaining)}
                {t.secondsShort}
              </span>
              <button
                type="button"
                onClick={onReadySkip}
                className="game-btn inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-[#F26430] border-b-[3px] border-[#C44419] text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{t.readyNow}</span>
              </button>
            </div>
          )}

          {/* Recall hint bar */}
          {phase === 'RECALL' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {showHintButton && (
                <button
                  type="button"
                  onClick={onUseHint}
                  className="game-btn inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-xl bg-[#FFF6D6] border border-[#E8C456] border-b-[3px] text-[#7D5300] text-xs sm:text-sm font-bold whitespace-nowrap"
                >
                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                  <span>{t.hint}</span>
                </button>
              )}
              {round.hintUsed && round.hintedCategory && (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8A5A00] bg-[#FFF7DB] border border-[#ECD074] rounded-xl px-3.5 py-1.5">
                  <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.hintCategoryLabel(t.categoryLabels[round.hintedCategory])}</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Memory Board Grid */}
        <section
          className="relative w-full flex items-center justify-center"
          aria-live="polite"
        >
          {/* Confetti / star burst overlay on correct answers */}
          {burstKey > 0 && (
            <div
              key={burstKey}
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 w-0 h-0"
              aria-hidden="true"
            >
              {BURST_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="animate-burst absolute rounded-full"
                  style={
                    {
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      backgroundColor: p.color,
                      '--bx': p.bx,
                      '--by': p.by,
                      '--br': p.br,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          <div
            className={`w-full max-w-3xl grid ${getGridColumns(config.itemCount)} ${
              isVeryDenseGrid
                ? 'gap-2 sm:gap-2.5'
                : isCompactGrid
                  ? 'gap-2.5 sm:gap-3'
                  : 'gap-3 sm:gap-4'
            }`}
          >
            {boardItemsToRender.map((entry, idx) => {
              // Hiding curtain phase
              if (phase === 'HIDING') {
                return (
                  <div
                    key={`hide-${idx}`}
                    className="animate-card-hide aspect-square min-h-[64px] rounded-2xl bg-[#FFD97D] border-2 border-[#D9A736] border-b-[4px] flex items-center justify-center shadow-sm"
                  >
                    <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10 text-[#8F6408]" aria-hidden="true" />
                  </div>
                );
              }

              // Golden mystery slot (Easy mode / hint)
              if (entry === 'MYSTERY') {
                return (
                  <div
                    key={`mystery-${idx}`}
                    className={`animate-pop-in aspect-square min-h-[64px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-1 shadow-inner ${
                      round.hintRevealedMystery
                        ? 'bg-[#FFF3C4] border-[#E89D0C]'
                        : 'bg-[#FFF8E4] border-[#E0B956]'
                    }`}
                  >
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-[#C98400]">
                      ؟
                    </span>
                  </div>
                );
              }

              const isMissingInFeedback = phase === 'FEEDBACK' && missingIds.has(entry.id);
              const wasFound = foundIds.has(entry.id);
              const dimmedInFeedback = phase === 'FEEDBACK' && !missingIds.has(entry.id);

              return (
                <div
                  key={`${phase}-${entry.id}-${idx}`}
                  style={{
                    animationDelay: `${Math.min(idx * 25, 220)}ms`,
                  }}
                  className={`game-tile animate-pop-in aspect-square min-h-[64px] rounded-2xl bg-white border-2 border-b-[4px] flex flex-col items-center justify-center p-1.5 sm:p-2 relative shadow-sm ${
                    isMissingInFeedback
                      ? wasFound
                        ? 'border-[#16A36E] ring-4 ring-[#16A36E]/25 z-10 scale-[1.04]'
                        : 'border-[#F26430] ring-4 ring-[#F26430]/25 z-10 scale-[1.04]'
                      : dimmedInFeedback
                        ? 'border-[#E6DEC9] opacity-50'
                        : 'border-[#E2D9C6]'
                  }`}
                >
                  {/* Soft tinted inner backing */}
                  <div
                    className="w-full h-full rounded-xl flex flex-col items-center justify-center gap-0.5 px-1"
                    style={{ backgroundColor: entry.tint }}
                  >
                    <ItemIllustration
                      id={entry.id}
                      className={
                        isVeryDenseGrid
                          ? 'w-11 h-11 sm:w-12 sm:h-12'
                          : isCompactGrid
                            ? 'w-12 h-12 sm:w-14 sm:h-14'
                            : 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20'
                      }
                    />
                    {!isVeryDenseGrid && (
                      <span
                        className={`font-bold text-[#3B2F2F] leading-tight text-center truncate max-w-full ${
                          isCompactGrid ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'
                        }`}
                      >
                        {isAr ? entry.nameAr : entry.nameEn}
                      </span>
                    )}
                  </div>

                  {isMissingInFeedback && (
                    <span
                      className={`absolute -top-2 -end-2 w-7 h-7 rounded-full flex items-center justify-center text-white shadow-md ${
                        wasFound ? 'bg-[#16A36E]' : 'bg-[#F26430]'
                      }`}
                      aria-hidden="true"
                    >
                      {wasFound ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Feedback Banner & Next Stage CTA */}
        {phase === 'FEEDBACK' && feedback && (
          <div
            role="status"
            className={`animate-slide-toast w-full max-w-2xl rounded-2xl border-2 border-b-[4px] px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row items-center justify-between gap-3 ${
              feedback.type === 'correct'
                ? 'bg-[#E9F9F2] border-[#16A36E] text-[#0E593D]'
                : 'bg-[#FFF1EC] border-[#F26430] text-[#8F2B0B]'
            }`}
          >
            <div className="flex flex-col items-center sm:items-start text-center sm:text-start gap-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 font-display font-extrabold text-base sm:text-lg tabular-nums">
                <span>
                  {feedback.pointsDelta >= 0
                    ? t.pointsPlus(feedback.pointsDelta)
                    : t.pointsMinus(Math.abs(feedback.pointsDelta))}
                </span>
                {feedback.speedBonus && feedback.speedBonus > 0 ? (
                  <span className="text-xs font-bold text-[#146C43]">
                    · {t.speedBonusLabel(feedback.speedBonus)}
                  </span>
                ) : null}
                {feedback.streakBonus && feedback.streakBonus > 0 ? (
                  <span className="text-xs font-bold text-[#B45309]">
                    · {t.streakBonusLabel(feedback.streakBonus)}
                  </span>
                ) : null}
              </div>
              {feedback.subMessage && (
                <p className="text-xs sm:text-sm font-bold opacity-90">{feedback.subMessage}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onNextStage}
              className="game-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#24303C] border-b-[4px] border-[#111820] text-white font-display font-bold text-base whitespace-nowrap shrink-0"
            >
              <span>{t.nextStage}</span>
              <NextArrow className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Partial discovery message for multi-missing rounds */}
        {phase === 'RECALL' && round.foundIds.length > 0 && feedback?.type === 'partial' && (
          <div className="animate-slide-toast text-sm font-bold text-[#0E6A48] flex items-center gap-1.5">
            <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Choices Tray */}
        {(phase === 'RECALL' || phase === 'FEEDBACK') && (
          <section className="w-full max-w-3xl pt-1" aria-label={t.recallPromptOne}>
            <div
              className={`grid gap-2.5 sm:gap-3 ${
                round.choices.length <= 4
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : round.choices.length === 5
                    ? 'grid-cols-3 sm:grid-cols-5'
                    : 'grid-cols-3 sm:grid-cols-6'
              }`}
            >
              {round.choices.map((item, idx) => {
                const isFound = foundIds.has(item.id);
                const isWrongPick = wrongPickedIds.has(item.id);
                const isMissedReveal = phase === 'FEEDBACK' && missingIds.has(item.id) && !isFound;
                const disabled = phase === 'FEEDBACK' || isFound || isWrongPick;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => onPickChoice(item)}
                    className={`game-btn relative min-h-[96px] sm:min-h-[112px] rounded-2xl border-2 border-b-[4px] p-2 flex flex-col items-center justify-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430] ${
                      isFound
                        ? 'bg-[#E8F9F1] border-[#16A36E] text-[#0E593D]'
                        : isWrongPick
                          ? 'animate-gentle-shake bg-[#FCEBE8] border-[#E0483B] opacity-60'
                          : isMissedReveal
                            ? 'bg-[#FFF3EB] border-[#F26430]'
                            : 'bg-white border-[#DDD4C1] hover:border-[#F26430] text-[#24303C]'
                    }`}
                  >
                    {/* Small keyboard shortcut numeral */}
                    <span
                      className="hidden sm:flex items-center justify-center absolute top-1.5 start-1.5 w-5 h-5 rounded-md bg-[#F2ECE0] text-[#5A6573] text-[11px] font-bold tabular-nums"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>

                    <ItemIllustration id={item.id} className="w-12 h-12 sm:w-14 sm:h-14" />
                    <span className="font-display font-bold text-xs sm:text-sm leading-tight text-center">
                      {isAr ? item.nameAr : item.nameEn}
                    </span>

                    {isFound && (
                      <span className="absolute top-1.5 end-1.5 w-5 h-5 rounded-full bg-[#16A36E] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
