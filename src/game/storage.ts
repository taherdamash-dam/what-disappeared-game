import type { DifficultyId, DifficultyRecord, SavedData } from './types';

const STORAGE_KEY = 'what_disappeared_game_v1';

const DEFAULT_RECORD: DifficultyRecord = {
  bestScore: 0,
  bestStage: 0,
};

export const DEFAULT_SAVED_DATA: SavedData = {
  bestScore: 0,
  bestStage: 0,
  perDifficulty: {
    easy: { ...DEFAULT_RECORD },
    medium: { ...DEFAULT_RECORD },
    hard: { ...DEFAULT_RECORD },
    expert: { ...DEFAULT_RECORD },
  },
  soundEnabled: true,
  language: 'ar',
  lastDifficulty: 'easy',
  totalRoundsPlayed: 0,
  totalCorrect: 0,
};

export function loadSavedData(): SavedData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVED_DATA;
    const parsed = JSON.parse(raw) as Partial<SavedData>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? Math.max(0, parsed.bestScore) : 0,
      bestStage: typeof parsed.bestStage === 'number' ? Math.max(0, parsed.bestStage) : 0,
      perDifficulty: {
        easy: normalizeRecord(parsed.perDifficulty?.easy),
        medium: normalizeRecord(parsed.perDifficulty?.medium),
        hard: normalizeRecord(parsed.perDifficulty?.hard),
        expert: normalizeRecord(parsed.perDifficulty?.expert),
      },
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      language: parsed.language === 'en' ? 'en' : 'ar',
      lastDifficulty: isDifficultyId(parsed.lastDifficulty) ? parsed.lastDifficulty : 'easy',
      totalRoundsPlayed:
        typeof parsed.totalRoundsPlayed === 'number' ? Math.max(0, parsed.totalRoundsPlayed) : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? Math.max(0, parsed.totalCorrect) : 0,
    };
  } catch {
    return DEFAULT_SAVED_DATA;
  }
}

export function saveSavedData(data: SavedData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

function normalizeRecord(rec?: Partial<DifficultyRecord>): DifficultyRecord {
  return {
    bestScore: typeof rec?.bestScore === 'number' ? Math.max(0, rec.bestScore) : 0,
    bestStage: typeof rec?.bestStage === 'number' ? Math.max(0, rec.bestStage) : 0,
  };
}

function isDifficultyId(val: unknown): val is DifficultyId {
  return val === 'easy' || val === 'medium' || val === 'hard' || val === 'expert';
}
