/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GameBoard } from './components/GameBoard';
import { GameOverModal, PauseModal } from './components/GameModals';
import { OfflineNotice } from './components/PWAInstallButton';
import { TitleScreen } from './components/TitleScreen';
import { soundEngine } from './game/audio';
import { buildStageConfig } from './game/difficulty';
import { I18N, pickRandom } from './game/i18n';
import { pickDistractors, pickItemsForStage, shuffleArray } from './game/itemCatalog';
import { loadSavedData, saveSavedData } from './game/storage';
import type {
  DifficultyId,
  FeedbackBanner,
  GameItem,
  GameScreen,
  RoundData,
  RoundPhase,
  SavedData,
} from './game/types';

const MAX_HEARTS = 3;
const HIDE_DURATION_MS = 650;
const AUTO_ADVANCE_CORRECT_MS = 1650;

function createRound(difficulty: DifficultyId, stage: number): RoundData {
  const config = buildStageConfig(difficulty, stage);
  const originalItems = pickItemsForStage(config.itemCount, config.themedCategory);

  // Pick unique missing item indices
  const indices = shuffleArray(originalItems.map((_, idx) => idx));
  const missingIdxSet = new Set(indices.slice(0, config.missingCount));
  const missingItems = originalItems.filter((_, idx) => missingIdxSet.has(idx));

  // Build recall board: Easy mode keeps mystery '?' card in exact spot; higher modes shuffle cleanly
  let recallItems: Array<GameItem | 'MYSTERY'>;
  if (config.showMysterySlot) {
    recallItems = originalItems.map((item, idx) => (missingIdxSet.has(idx) ? 'MYSTERY' : item));
  } else {
    const remaining = originalItems.filter((_, idx) => !missingIdxSet.has(idx));
    recallItems = config.shuffleOnRecall ? shuffleArray(remaining) : remaining;
  }

  const distractors = pickDistractors(
    originalItems,
    missingItems,
    Math.max(0, config.choiceCount - missingItems.length)
  );
  const choices = shuffleArray([...missingItems, ...distractors]);

  return {
    config,
    originalItems,
    recallItems,
    missingItems,
    choices,
    foundIds: [],
    wrongPickedIds: [],
    hintUsed: false,
    hintedCategory: null,
    hintRevealedMystery: false,
    recallStartedAt: null,
    memorizeSkippedBonus: 0,
  };
}

export default function App() {
  const [savedData, setSavedData] = useState<SavedData>(() => {
    const data = loadSavedData();
    soundEngine.setEnabled(data.soundEnabled);
    return data;
  });

  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [difficulty, setDifficulty] = useState<DifficultyId>(savedData.lastDifficulty);
  const [stage, setStage] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [roundsAttempted, setRoundsAttempted] = useState(0);
  const [roundsWon, setRoundsWon] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const [round, setRound] = useState<RoundData | null>(null);
  const [phase, setPhase] = useState<RoundPhase>('MEMORIZE');
  const [timeRemaining, setTimeRemaining] = useState(10);
  const [feedback, setFeedback] = useState<FeedbackBanner | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const hideTimeoutRef = useRef<number | null>(null);
  const autoNextTimeoutRef = useRef<number | null>(null);
  const lastTickSecondRef = useRef<number | null>(null);

  const language = savedData.language;
  const t = I18N[language];

  // Keep <html lang> and dir synced for full RTL Arabic / LTR English switching
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const clearTimers = useCallback(() => {
    if (hideTimeoutRef.current !== null) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    if (autoNextTimeoutRef.current !== null) {
      window.clearTimeout(autoNextTimeoutRef.current);
      autoNextTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const persistUpdate = useCallback((updater: (prev: SavedData) => SavedData) => {
    setSavedData((prev) => {
      const next = updater(prev);
      saveSavedData(next);
      return next;
    });
  }, []);

  const recordRunProgress = useCallback(
    (finalScore: number, reachedStage: number, diff: DifficultyId, wonDelta: number, attemptedDelta: number) => {
      persistUpdate((prev) => {
        const diffRec = prev.perDifficulty[diff];
        const nextBestScore = Math.max(prev.bestScore, finalScore);
        const nextBestStage = Math.max(prev.bestStage, reachedStage);
        return {
          ...prev,
          bestScore: nextBestScore,
          bestStage: nextBestStage,
          perDifficulty: {
            ...prev.perDifficulty,
            [diff]: {
              bestScore: Math.max(diffRec.bestScore, finalScore),
              bestStage: Math.max(diffRec.bestStage, reachedStage),
            },
          },
          totalRoundsPlayed: prev.totalRoundsPlayed + attemptedDelta,
          totalCorrect: prev.totalCorrect + wonDelta,
        };
      });
    },
    [persistUpdate]
  );

  const enterHidePhase = useCallback(() => {
    if (hideTimeoutRef.current !== null) return;
    setPhase('HIDING');
    soundEngine.hideWhoosh();

    hideTimeoutRef.current = window.setTimeout(() => {
      hideTimeoutRef.current = null;
      setPhase('RECALL');
      setRound((prev) => (prev ? { ...prev, recallStartedAt: Date.now() } : prev));
      soundEngine.revealChime();
    }, HIDE_DURATION_MS);
  }, []);

  const startStage = useCallback(
    (diff: DifficultyId, stageNum: number) => {
      clearTimers();
      const nextRound = createRound(diff, stageNum);
      setStage(stageNum);
      setRound(nextRound);
      setPhase('MEMORIZE');
      setTimeRemaining(nextRound.config.memorizeSeconds);
      setFeedback(null);
      lastTickSecondRef.current = Math.ceil(nextRound.config.memorizeSeconds);
      soundEngine.startRound();
    },
    [clearTimers]
  );

  const startNewGame = useCallback(
    (diff: DifficultyId = difficulty) => {
      soundEngine.unlock();
      soundEngine.click();
      clearTimers();
      setDifficulty(diff);
      persistUpdate((prev) => ({ ...prev, lastDifficulty: diff }));
      setScore(0);
      setStreak(0);
      setMaxStreak(0);
      setHearts(MAX_HEARTS);
      setRoundsAttempted(0);
      setRoundsWon(0);
      setIsNewRecord(false);
      setScreen('PLAYING');
      startStage(diff, 1);
    },
    [clearTimers, difficulty, persistUpdate, startStage]
  );

  // Countdown tick during MEMORIZE phase (pauses cleanly when screen === 'PAUSED')
  useEffect(() => {
    if (screen !== 'PLAYING' || phase !== 'MEMORIZE') return;

    const interval = window.setInterval(() => {
      setTimeRemaining((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(2)));
        const secCeil = Math.ceil(next);
        if (secCeil > 0 && secCeil <= 3 && lastTickSecondRef.current !== secCeil) {
          lastTickSecondRef.current = secCeil;
          soundEngine.tick();
        }
        if (next <= 0) {
          window.clearInterval(interval);
          enterHidePhase();
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [screen, phase, enterHidePhase]);

  const handleReadySkip = useCallback(() => {
    if (screen !== 'PLAYING' || phase !== 'MEMORIZE') return;
    soundEngine.click();
    setRound((prev) => (prev ? { ...prev, memorizeSkippedBonus: 2 } : prev));
    enterHidePhase();
  }, [enterHidePhase, phase, screen]);

  const handleNextStage = useCallback(() => {
    clearTimers();
    if (hearts <= 0) {
      soundEngine.gameOver();
      setScreen('GAME_OVER');
      return;
    }
    soundEngine.click();
    startStage(difficulty, stage + 1);
  }, [clearTimers, difficulty, hearts, stage, startStage]);

  const handlePickChoice = useCallback(
    (item: GameItem) => {
      if (screen !== 'PLAYING' || phase !== 'RECALL' || !round) return;
      if (round.foundIds.includes(item.id) || round.wrongPickedIds.includes(item.id)) return;

      soundEngine.unlock();
      const isTarget = round.missingItems.some((m) => m.id === item.id);

      if (isTarget) {
        const nextFound = [...round.foundIds, item.id];
        const allFound = nextFound.length >= round.missingItems.length;

        if (!allFound) {
          // Multi-missing round: found one, keep searching!
          soundEngine.partialCorrect();
          setRound({ ...round, foundIds: nextFound });
          setFeedback({
            type: 'partial',
            message: pickRandom(t.partialMessages),
            pointsDelta: 0,
          });
          setBurstKey((k) => k + 1);
          return;
        }

        // Complete stage win!
        const nextStreak = streak + 1;
        const nextMaxStreak = Math.max(maxStreak, nextStreak);
        const basePoints = 10 * round.missingItems.length;

        // Speed bonus based on seconds elapsed since recall started
        const elapsedSec = round.recallStartedAt
          ? (Date.now() - round.recallStartedAt) / 1000
          : 5;
        let speedBonus = 0;
        if (elapsedSec <= 2.5) speedBonus = 8;
        else if (elapsedSec <= 4.5) speedBonus = 5;
        else if (elapsedSec <= 7) speedBonus = 3;
        speedBonus += round.memorizeSkippedBonus;

        // Streak bonus starting at 2 consecutive wins
        const streakBonus = nextStreak >= 2 ? Math.min(20, (nextStreak - 1) * 5) : 0;
        const totalDelta = basePoints + speedBonus + streakBonus;
        const nextScore = score + totalDelta;

        const brokeRecord = nextScore > savedData.bestScore && savedData.bestScore > 0;
        if (nextScore > savedData.bestScore) {
          setIsNewRecord(true);
        }

        setScore(nextScore);
        setStreak(nextStreak);
        setMaxStreak(nextMaxStreak);
        setRoundsAttempted((n) => n + 1);
        setRoundsWon((n) => n + 1);
        setRound({ ...round, foundIds: nextFound });
        setPhase('FEEDBACK');
        setBurstKey((k) => k + 1);
        setFeedback({
          type: 'correct',
          message: pickRandom(t.correctMessages),
          pointsDelta: totalDelta,
          speedBonus,
          streakBonus,
        });

        recordRunProgress(nextScore, stage, difficulty, 1, 1);
        if (brokeRecord || nextStreak % 5 === 0) {
          soundEngine.celebration();
        } else {
          soundEngine.correct(nextStreak);
        }

        autoNextTimeoutRef.current = window.setTimeout(() => {
          autoNextTimeoutRef.current = null;
          startStage(difficulty, stage + 1);
        }, AUTO_ADVANCE_CORRECT_MS);
      } else {
        // Gentle wrong answer handling
        soundEngine.wrong();
        const penalty = 3;
        const nextScore = Math.max(0, score - penalty);
        const nextHearts = Math.max(0, hearts - 1);
        const missedNames = round.missingItems
          .filter((m) => !round.foundIds.includes(m.id))
          .map((m) => (language === 'ar' ? m.nameAr : m.nameEn))
          .join(language === 'ar' ? '، ' : ', ');

        setScore(nextScore);
        setStreak(0);
        setHearts(nextHearts);
        setRoundsAttempted((n) => n + 1);
        setRound({ ...round, wrongPickedIds: [...round.wrongPickedIds, item.id] });
        setPhase('FEEDBACK');
        setFeedback({
          type: 'wrong',
          message: pickRandom(t.wrongMessages),
          subMessage: `${t.revealAnswerLabel} ${missedNames}`,
          pointsDelta: -penalty,
        });
        recordRunProgress(nextScore, stage, difficulty, 0, 1);
      }
    },
    [
      difficulty,
      hearts,
      language,
      maxStreak,
      phase,
      recordRunProgress,
      round,
      savedData.bestScore,
      score,
      screen,
      stage,
      startStage,
      streak,
      t,
    ]
  );

  const handleUseHint = useCallback(() => {
    if (screen !== 'PLAYING' || phase !== 'RECALL' || !round || round.hintUsed) return;
    const unfound = round.missingItems.find((m) => !round.foundIds.includes(m.id));
    if (!unfound) return;
    soundEngine.hint();
    setRound({
      ...round,
      hintUsed: true,
      hintedCategory: unfound.category,
      hintRevealedMystery: true,
    });
  }, [phase, round, screen]);

  const handleToggleSound = useCallback(() => {
    const next = !savedData.soundEnabled;
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.unlock();
      soundEngine.click();
    }
    persistUpdate((prev) => ({ ...prev, soundEnabled: next }));
  }, [persistUpdate, savedData.soundEnabled]);

  const handleToggleLanguage = useCallback(() => {
    soundEngine.unlock();
    soundEngine.click();
    persistUpdate((prev) => ({ ...prev, language: prev.language === 'ar' ? 'en' : 'ar' }));
  }, [persistUpdate]);

  const handleSelectDifficulty = useCallback(
    (id: DifficultyId) => {
      soundEngine.unlock();
      soundEngine.click();
      setDifficulty(id);
      persistUpdate((prev) => ({ ...prev, lastDifficulty: id }));
    },
    [persistUpdate]
  );

  const handlePause = useCallback(() => {
    if (screen === 'PLAYING') {
      clearTimers();
      soundEngine.click();
      setScreen('PAUSED');
    } else if (screen === 'PAUSED') {
      soundEngine.click();
      setScreen('PLAYING');
      if (phase === 'HIDING') {
        setPhase('RECALL');
        setRound((prev) => (prev ? { ...prev, recallStartedAt: Date.now() } : prev));
        soundEngine.revealChime();
      }
    }
  }, [clearTimers, phase, screen]);

  const handleMainMenu = useCallback(() => {
    clearTimers();
    soundEngine.click();
    setScreen('TITLE');
    setRound(null);
    setFeedback(null);
  }, [clearTimers]);

  // Global keyboard shortcuts (Enter/Space, Esc/P, M, H, 1-6)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();

      if (key === 'm') {
        e.preventDefault();
        handleToggleSound();
        return;
      }

      if (screen === 'TITLE') {
        if (key === 'enter' || key === ' ') {
          e.preventDefault();
          startNewGame(difficulty);
        }
        return;
      }

      if (screen === 'GAME_OVER') {
        if (key === 'enter' || key === ' ') {
          e.preventDefault();
          startNewGame(difficulty);
        } else if (key === 'escape') {
          e.preventDefault();
          handleMainMenu();
        }
        return;
      }

      if (key === 'escape' || key === 'p') {
        e.preventDefault();
        handlePause();
        return;
      }

      if (screen === 'PLAYING') {
        if (phase === 'MEMORIZE' && (key === 'enter' || key === ' ')) {
          e.preventDefault();
          handleReadySkip();
          return;
        }
        if (phase === 'FEEDBACK' && (key === 'enter' || key === ' ')) {
          e.preventDefault();
          handleNextStage();
          return;
        }
        if (phase === 'RECALL' && round) {
          if (key === 'h') {
            e.preventDefault();
            handleUseHint();
            return;
          }
          const digit = Number(e.key);
          if (digit >= 1 && digit <= round.choices.length) {
            e.preventDefault();
            handlePickChoice(round.choices[digit - 1]);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    difficulty,
    handleMainMenu,
    handleNextStage,
    handlePause,
    handlePickChoice,
    handleReadySkip,
    handleToggleSound,
    handleUseHint,
    phase,
    round,
    screen,
    startNewGame,
  ]);

  return (
    <div className="min-h-dvh w-full">
      {screen === 'TITLE' && (
        <TitleScreen
          language={language}
          soundEnabled={savedData.soundEnabled}
          selectedDifficulty={difficulty}
          savedData={savedData}
          onSelectDifficulty={handleSelectDifficulty}
          onStart={() => startNewGame(difficulty)}
          onToggleSound={handleToggleSound}
          onToggleLanguage={handleToggleLanguage}
        />
      )}

      {screen !== 'TITLE' && round && (
        <GameBoard
          language={language}
          soundEnabled={savedData.soundEnabled}
          score={score}
          streak={streak}
          hearts={hearts}
          maxHearts={MAX_HEARTS}
          round={round}
          phase={phase}
          timeRemaining={timeRemaining}
          feedback={feedback}
          burstKey={burstKey}
          onReadySkip={handleReadySkip}
          onPickChoice={handlePickChoice}
          onUseHint={handleUseHint}
          onNextStage={handleNextStage}
          onPause={handlePause}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'PAUSED' && (
        <PauseModal
          language={language}
          onResume={handlePause}
          onRetry={() => startNewGame(difficulty)}
          onMainMenu={handleMainMenu}
        />
      )}

      {screen === 'GAME_OVER' && (
        <GameOverModal
          language={language}
          difficulty={difficulty}
          score={score}
          stageReached={stage}
          roundsAttempted={roundsAttempted}
          roundsWon={roundsWon}
          maxStreak={maxStreak}
          isNewRecord={isNewRecord}
          onRetry={() => startNewGame(difficulty)}
          onMainMenu={handleMainMenu}
        />
      )}

      <OfflineNotice language={language} />
    </div>
  );
}
