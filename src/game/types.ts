export type Language = 'ar' | 'en';

export type DifficultyId = 'easy' | 'medium' | 'hard' | 'expert';

export type GameScreen = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type RoundPhase = 'MEMORIZE' | 'HIDING' | 'RECALL' | 'FEEDBACK';

export type CategoryId =
  | 'animals'
  | 'fruits'
  | 'vehicles'
  | 'toys'
  | 'household'
  | 'food'
  | 'shapes'
  | 'transport'
  | 'nature';

export interface GameItem {
  id: string;
  category: CategoryId;
  nameAr: string;
  nameEn: string;
  tint: string;
}

export interface DifficultyPreset {
  id: DifficultyId;
  baseItems: number;
  maxItems: number;
  baseMemorizeSeconds: number;
  minMemorizeSeconds: number;
  shuffleOnRecall: boolean;
  showMysterySlot: boolean;
  accent: string;
  accentDark: string;
  baseChoices: number;
}

export interface StageConfig {
  difficulty: DifficultyId;
  stage: number;
  itemCount: number;
  missingCount: number;
  memorizeSeconds: number;
  choiceCount: number;
  shuffleOnRecall: boolean;
  showMysterySlot: boolean;
  themedCategory?: CategoryId;
}

export interface RoundData {
  config: StageConfig;
  originalItems: GameItem[];
  recallItems: Array<GameItem | 'MYSTERY'>;
  missingItems: GameItem[];
  choices: GameItem[];
  foundIds: string[];
  wrongPickedIds: string[];
  hintUsed: boolean;
  hintedCategory: CategoryId | null;
  hintRevealedMystery: boolean;
  recallStartedAt: number | null;
  memorizeSkippedBonus: number;
}

export interface FeedbackBanner {
  type: 'correct' | 'partial' | 'wrong' | 'timeout';
  message: string;
  subMessage?: string;
  pointsDelta: number;
  speedBonus?: number;
  streakBonus?: number;
}

export interface DifficultyRecord {
  bestScore: number;
  bestStage: number;
}

export interface SavedData {
  bestScore: number;
  bestStage: number;
  perDifficulty: Record<DifficultyId, DifficultyRecord>;
  soundEnabled: boolean;
  language: Language;
  lastDifficulty: DifficultyId;
  totalRoundsPlayed: number;
  totalCorrect: number;
}
