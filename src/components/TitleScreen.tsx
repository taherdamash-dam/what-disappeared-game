import React from 'react';
import { Globe, Play, Trophy, Volume2, VolumeX } from 'lucide-react';
import { DIFFICULTY_ORDER, DIFFICULTY_PRESETS } from '../game/difficulty';
import { I18N } from '../game/i18n';
import type { DifficultyId, Language, SavedData } from '../game/types';
import { PWAInstallButton } from './PWAInstallButton';
import { TitleLockup } from './TitleLockup';

interface TitleScreenProps {
  language: Language;
  soundEnabled: boolean;
  selectedDifficulty: DifficultyId;
  savedData: SavedData;
  onSelectDifficulty: (id: DifficultyId) => void;
  onStart: () => void;
  onToggleSound: () => void;
  onToggleLanguage: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  language,
  soundEnabled,
  selectedDifficulty,
  savedData,
  onSelectDifficulty,
  onStart,
  onToggleSound,
  onToggleLanguage,
}) => {
  const t = I18N[language];
  const diffRecord = savedData.perDifficulty[selectedDifficulty];

  return (
    <div className="relative min-h-dvh w-full flex flex-col justify-between overflow-hidden bg-[#F6F1E6]">
      {/* Illustrated sunlit playroom table backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/src/assets/images/title_playroom_backdrop_1798040094483.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Soft warm center veil guaranteeing crisp legibility on narrow screens */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 68% at 50% 48%, rgba(252,250,245,0.88) 0%, rgba(252,250,245,0.58) 65%, rgba(252,250,245,0.12) 100%)',
          }}
        />
      </div>

      {/* Perimeter utility controls (Sound, Language, PWA Install) */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-7 sm:pt-6">
        <div className="flex items-center gap-2">
          <PWAInstallButton language={language} />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="game-btn inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-white/95 text-[#24303C] border border-[#DDD4C1] border-b-[3px] text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430]"
          >
            <Globe className="w-4 h-4 text-[#2B82D9]" aria-hidden="true" />
            <span>{t.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? t.soundOff : t.soundOn}
            title={soundEnabled ? t.soundOff : t.soundOn}
            className="game-btn inline-flex items-center justify-center min-h-[42px] min-w-[42px] px-3 rounded-xl bg-white/95 text-[#24303C] border border-[#DDD4C1] border-b-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430]"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#16A36E]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#8B95A1]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main focal center panel over calm negative space */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-4 sm:py-6">
        <div className="w-full max-w-xl flex flex-col items-center gap-6 sm:gap-7 animate-pop-in">
          <TitleLockup language={language} />

          {/* Difficulty Selector */}
          <div className="w-full max-w-md flex flex-col items-center gap-2.5">
            <span className="text-sm font-bold text-[#5A6573]">{t.chooseDifficulty}</span>
            <div
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              role="radiogroup"
              aria-label={t.chooseDifficulty}
            >
              {DIFFICULTY_ORDER.map((id) => {
                const preset = DIFFICULTY_PRESETS[id];
                const isSelected = selectedDifficulty === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectDifficulty(id)}
                    className={`game-btn flex flex-col items-center justify-center min-h-[68px] px-2.5 py-2.5 rounded-2xl border-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26430] ${
                      isSelected
                        ? 'text-white shadow-md'
                        : 'bg-white/95 text-[#24303C] border-[#DED6C5] border-b-[4px] hover:bg-white'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: preset.accent,
                            borderColor: preset.accentDark,
                            borderBottomWidth: '4px',
                          }
                        : undefined
                    }
                  >
                    <span className="font-display font-bold text-base leading-tight whitespace-nowrap">
                      {t.difficultyLabels[id]}
                    </span>
                    <span
                      className={`text-xs font-medium tabular-nums mt-1 whitespace-nowrap ${
                        isSelected ? 'text-white/95' : 'text-[#5A6573]'
                      }`}
                    >
                      {t.itemsCount(preset.baseItems)} · {preset.baseMemorizeSeconds}
                      {t.secondsShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Start CTA */}
          <button
            type="button"
            onClick={onStart}
            className="game-btn w-full max-w-[290px] min-h-[62px] px-8 py-3.5 rounded-2xl bg-[#F26430] border-b-[5px] border-[#C44419] text-white shadow-lg flex items-center justify-center gap-3 font-display font-extrabold text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24303C]"
          >
            <Play className="w-7 h-7 fill-current" aria-hidden="true" />
            <span>{t.startGame}</span>
          </button>

          {/* Quiet unboxed Best Score & Best Stage */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-bold text-[#4A5563]">
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#E89D0C]" aria-hidden="true" />
              <span>{t.bestScore}:</span>
              <span className="tabular-nums text-[#24303C]">
                {savedData.bestScore > 0 ? savedData.bestScore : t.noRecordYet}
              </span>
            </span>
            <span aria-hidden="true" className="text-[#B8AE9B]">
              ·
            </span>
            <span>
              {t.bestStage} ({t.difficultyLabels[selectedDifficulty]}):{' '}
              <span className="tabular-nums text-[#24303C]">
                {diffRecord.bestStage > 0 ? diffRecord.bestStage : t.noRecordYet}
              </span>
            </span>
          </div>
        </div>
      </main>

      {/* Single flat control hint line */}
      <footer className="relative z-10 px-4 pb-4 sm:pb-5 text-center">
        <p className="text-xs sm:text-sm font-medium text-[#5A6573]/90">{t.controlHint}</p>
      </footer>
    </div>
  );
};
