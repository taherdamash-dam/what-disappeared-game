import type { CategoryId, DifficultyId, DifficultyPreset, StageConfig } from './types';

export const DIFFICULTY_ORDER: DifficultyId[] = ['easy', 'medium', 'hard', 'expert'];

export const DIFFICULTY_PRESETS: Record<DifficultyId, DifficultyPreset> = {
  easy: {
    id: 'easy',
    baseItems: 4,
    maxItems: 8,
    baseMemorizeSeconds: 10,
    minMemorizeSeconds: 6,
    shuffleOnRecall: false,
    showMysterySlot: true,
    accent: '#16A36E',
    accentDark: '#0F7A52',
    baseChoices: 4,
  },
  medium: {
    id: 'medium',
    baseItems: 7,
    maxItems: 12,
    baseMemorizeSeconds: 7,
    minMemorizeSeconds: 5,
    shuffleOnRecall: true,
    showMysterySlot: false,
    accent: '#2B82D9',
    accentDark: '#1E5FA3',
    baseChoices: 5,
  },
  hard: {
    id: 'hard',
    baseItems: 10,
    maxItems: 16,
    baseMemorizeSeconds: 5,
    minMemorizeSeconds: 3.5,
    shuffleOnRecall: true,
    showMysterySlot: false,
    accent: '#E89D0C',
    accentDark: '#B87904',
    baseChoices: 6,
  },
  expert: {
    id: 'expert',
    baseItems: 15,
    maxItems: 20,
    baseMemorizeSeconds: 4,
    minMemorizeSeconds: 3,
    shuffleOnRecall: true,
    showMysterySlot: false,
    accent: '#E0483B',
    accentDark: '#B13227',
    baseChoices: 6,
  },
};

const ALL_CATEGORIES: CategoryId[] = [
  'animals',
  'fruits',
  'vehicles',
  'toys',
  'household',
  'food',
  'shapes',
  'transport',
  'nature',
];

/**
 * Computes progressive endless stage parameters while matching exact user
 * specs on Stage 1 of every difficulty level.
 */
export function buildStageConfig(difficulty: DifficultyId, stage: number): StageConfig {
  const preset = DIFFICULTY_PRESETS[difficulty];
  const s = Math.max(1, stage);

  // Add +1 item every 2 stages up to maxItems
  const itemIncrease = Math.floor((s - 1) / 2);
  const itemCount = Math.min(preset.maxItems, preset.baseItems + itemIncrease);

  // Tighten memorize timer very gently after stage 2
  const timerDrop = Math.max(0, Math.floor((s - 1) / 3) * 0.5);
  const memorizeSeconds = Math.max(
    preset.minMemorizeSeconds,
    Number((preset.baseMemorizeSeconds - timerDrop).toFixed(1))
  );

  // Multi-missing rounds kick in progressively on endless stages
  let missingCount = 1;
  if (difficulty === 'easy') {
    missingCount = s >= 6 ? 2 : 1;
  } else if (difficulty === 'medium') {
    missingCount = s >= 4 ? (s >= 9 ? 3 : 2) : 1;
  } else if (difficulty === 'hard') {
    missingCount = s >= 3 ? (s >= 7 ? 3 : 2) : 1;
  } else {
    missingCount = s >= 2 ? (s >= 5 ? 3 : 2) : 1;
  }
  missingCount = Math.min(missingCount, Math.max(1, Math.floor(itemCount / 3)));

  // Shuffle positions on higher Easy stages for extra fun (stage 4+)
  const shuffleOnRecall = preset.shuffleOnRecall || (difficulty === 'easy' && s >= 4);
  const showMysterySlot = preset.showMysterySlot && !shuffleOnRecall;

  // Choice count ensures room for all missing items plus engaging distractors
  const choiceCount = Math.min(6, Math.max(preset.baseChoices, missingCount + 3));

  // Optional themed bonus category round every 5th stage (only if easy/small enough)
  const themedCategory =
    s % 5 === 0 && itemCount <= 6
      ? ALL_CATEGORIES[(s + Math.floor(Math.random() * ALL_CATEGORIES.length)) % ALL_CATEGORIES.length]
      : undefined;

  return {
    difficulty,
    stage: s,
    itemCount,
    missingCount,
    memorizeSeconds,
    choiceCount,
    shuffleOnRecall,
    showMysterySlot,
    themedCategory,
  };
}

export function getGridColumns(itemCount: number): string {
  if (itemCount <= 4) return 'grid-cols-2 sm:grid-cols-4';
  if (itemCount <= 6) return 'grid-cols-3 sm:grid-cols-3';
  if (itemCount <= 8) return 'grid-cols-4';
  if (itemCount <= 10) return 'grid-cols-4 sm:grid-cols-5';
  if (itemCount <= 12) return 'grid-cols-4 sm:grid-cols-6';
  if (itemCount <= 15) return 'grid-cols-3 sm:grid-cols-5';
  return 'grid-cols-4 sm:grid-cols-5';
}
