import React from 'react';
import { Home, Play, RotateCcw, Trophy } from 'lucide-react';
import { I18N, pickRandom } from '../game/i18n';
import type { DifficultyId, Language } from '../game/types';

interface PauseModalProps {
  language: Language;
  onResume: () => void;
  onRetry: () => void;
  onMainMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  language,
  onResume,
  onRetry,
  onMainMenu,
}) => {
  const t = I18N[language];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#24303C]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
    >
      <div className="animate-pop-in w-full max-w-sm rounded-3xl bg-[#FFFDF8] border-2 border-[#E3DAC6] border-b-[6px] p-6 sm:p-7 text-center shadow-2xl">
        <h2
          id="pause-modal-title"
          className="font-display font-extrabold text-2xl sm:text-3xl text-[#24303C]"
        >
          {t.pausedTitle}
        </h2>
        <p className="mt-2 text-sm text-[#5A6573] font-medium">{t.pausedSubtitle}</p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="game-btn w-full min-h-[52px] rounded-2xl bg-[#16A36E] border-b-[4px] border-[#0E7A52] text-white font-display font-bold text-lg inline-flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" aria-hidden="true" />
            <span>{t.resume}</span>
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="game-btn w-full min-h-[48px] rounded-2xl bg-[#FFF5E8] border-2 border-[#E6C79C] border-b-[4px] text-[#8C4A08] font-display font-bold text-base inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>{t.retry}</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            className="game-btn w-full min-h-[48px] rounded-2xl bg-white border-2 border-[#DDD4C1] border-b-[4px] text-[#3F4B57] font-display font-bold text-base inline-flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span>{t.mainMenu}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface GameOverModalProps {
  language: Language;
  difficulty: DifficultyId;
  score: number;
  stageReached: number;
  roundsAttempted: number;
  roundsWon: number;
  maxStreak: number;
  isNewRecord: boolean;
  onRetry: () => void;
  onMainMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  language,
  difficulty,
  score,
  stageReached,
  roundsAttempted,
  roundsWon,
  maxStreak,
  isNewRecord,
  onRetry,
  onMainMenu,
}) => {
  const t = I18N[language];
  const accuracy = roundsAttempted > 0 ? Math.round((roundsWon / roundsAttempted) * 100) : 0;
  const encouragement = React.useMemo(() => pickRandom(t.gameOverEncourage), [t.gameOverEncourage]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#24303C]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-modal-title"
    >
      <div className="animate-pop-in w-full max-w-md rounded-3xl bg-[#FFFDF8] border-2 border-[#E3DAC6] border-b-[6px] p-6 sm:p-7 text-center shadow-2xl">
        <div className="mx-auto mb-3 w-16 h-16 rounded-2xl bg-[#FFF4D2] border-2 border-[#ECC960] flex items-center justify-center">
          <Trophy className="w-9 h-9 text-[#D48B00]" aria-hidden="true" />
        </div>

        <h2
          id="gameover-modal-title"
          className="font-display font-extrabold text-3xl text-[#24303C]"
        >
          {t.gameOverTitle}
        </h2>

        {isNewRecord && (
          <p className="mt-1.5 font-display font-extrabold text-base text-[#C44419]">
            {t.newRecordBadge}
          </p>
        )}

        <p className="mt-2 text-sm text-[#5A6573] font-medium leading-relaxed">{encouragement}</p>

        {/* Clean 2x2 Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl bg-[#F6F1E6] py-3 px-2">
            <span className="block text-xs font-bold text-[#5A6573]">{t.finalScore}</span>
            <span className="font-display font-extrabold text-2xl text-[#24303C] tabular-nums">
              {score}
            </span>
          </div>
          <div className="rounded-2xl bg-[#F6F1E6] py-3 px-2">
            <span className="block text-xs font-bold text-[#5A6573]">
              {t.reachedStage} ({t.difficultyLabels[difficulty]})
            </span>
            <span className="font-display font-extrabold text-2xl text-[#24303C] tabular-nums">
              {stageReached}
            </span>
          </div>
          <div className="rounded-2xl bg-[#F6F1E6] py-3 px-2">
            <span className="block text-xs font-bold text-[#5A6573]">{t.accuracy}</span>
            <span className="font-display font-extrabold text-2xl text-[#16A36E] tabular-nums">
              {accuracy}%
            </span>
          </div>
          <div className="rounded-2xl bg-[#F6F1E6] py-3 px-2">
            <span className="block text-xs font-bold text-[#5A6573]">{t.maxStreak}</span>
            <span className="font-display font-extrabold text-2xl text-[#C46B00] tabular-nums">
              {maxStreak}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="game-btn w-full min-h-[54px] rounded-2xl bg-[#F26430] border-b-[4px] border-[#C44419] text-white font-display font-extrabold text-lg inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>{t.retry}</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            className="game-btn w-full min-h-[48px] rounded-2xl bg-white border-2 border-[#DDD4C1] border-b-[4px] text-[#3F4B57] font-display font-bold text-base inline-flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span>{t.mainMenu}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
