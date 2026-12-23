import type { CategoryId, DifficultyId, Language } from './types';

export interface Translations {
  gameTitle: string;
  gameSubtitle: string;
  startGame: string;
  chooseDifficulty: string;
  bestScore: string;
  bestStage: string;
  score: string;
  stage: string;
  streak: string;
  hearts: string;
  secondsShort: string;
  itemsCount: (count: number) => string;
  memorizePrompt: string;
  hidingPrompt: string;
  recallPromptOne: string;
  recallPromptMany: (remaining: number, total: number) => string;
  readyNow: string;
  hint: string;
  hintUsed: string;
  hintCategoryLabel: (catName: string) => string;
  hintSpotRevealed: string;
  pause: string;
  resume: string;
  retry: string;
  mainMenu: string;
  nextStage: string;
  soundOn: string;
  soundOff: string;
  langSwitch: string;
  pausedTitle: string;
  pausedSubtitle: string;
  gameOverTitle: string;
  newRecordBadge: string;
  finalScore: string;
  reachedStage: string;
  accuracy: string;
  maxStreak: string;
  installApp: string;
  installIOS: string;
  iosGuideTitle: string;
  iosStep1: string;
  iosStep2: string;
  close: string;
  offlineReady: string;
  controlHint: string;
  shuffledNote: string;
  missingFound: string;
  pointsPlus: (n: number) => string;
  pointsMinus: (n: number) => string;
  speedBonusLabel: (n: number) => string;
  streakBonusLabel: (n: number) => string;
  difficultyLabels: Record<DifficultyId, string>;
  categoryLabels: Record<CategoryId, string>;
  correctMessages: string[];
  partialMessages: string[];
  wrongMessages: string[];
  timeoutMessages: string[];
  gameOverEncourage: string[];
  revealAnswerLabel: string;
  noRecordYet: string;
}

const AR: Translations = {
  gameTitle: 'ماذا اختفى؟',
  gameSubtitle: 'What Disappeared?',
  startGame: 'ابدأ اللعب',
  chooseDifficulty: 'اختر مستوى الصعوبة',
  bestScore: 'أعلى نتيجة',
  bestStage: 'أفضل مرحلة',
  score: 'النقاط',
  stage: 'المرحلة',
  streak: 'السلسلة',
  hearts: 'المحاولات',
  secondsShort: 'ث',
  itemsCount: (count: number) => {
    if (count === 4) return '4 عناصر';
    if (count === 7) return '7 عناصر';
    if (count === 10) return '10 عناصر';
    return `${count} عنصرًا`;
  },
  memorizePrompt: 'احفظ العناصر ومواقعها جيدًا!',
  hidingPrompt: 'انتبه... أين ذهب؟',
  recallPromptOne: 'ما العنصر الذي اختفى؟',
  recallPromptMany: (remaining: number, total: number) =>
    `اختر العناصر المفقودة (${total - remaining} / ${total})`,
  readyNow: 'حفظتها! ابدأ',
  hint: 'تلميح',
  hintUsed: 'تم استخدام التلميح',
  hintCategoryLabel: (catName: string) => `تلميح: العنصر المفقود من فئة «${catName}»`,
  hintSpotRevealed: 'تلميح: راقب المربع الذهبي!',
  pause: 'إيقاف مؤقت',
  resume: 'متابعة اللعب',
  retry: 'إعادة المحاولة',
  mainMenu: 'القائمة الرئيسية',
  nextStage: 'المرحلة التالية',
  soundOn: 'تشغيل الصوت',
  soundOff: 'إيقاف الصوت',
  langSwitch: 'EN',
  pausedTitle: 'اللعبة متوقفة مؤقتًا',
  pausedSubtitle: 'خذ استراحة قصيرة ثم عد متى كنت مستعدًا!',
  gameOverTitle: 'أحسنت يا بطل!',
  newRecordBadge: 'رقم قياسي جديد!',
  finalScore: 'النتيجة النهائية',
  reachedStage: 'وصلت للمرحلة',
  accuracy: 'نسبة الدقة',
  maxStreak: 'أطول سلسلة',
  installApp: 'تثبيت اللعبة',
  installIOS: 'تثبيت على آيفون',
  iosGuideTitle: 'التثبيت للعب بدون إنترنت',
  iosStep1: 'اضغط على زر المشاركة (Share) في متصفح Safari.',
  iosStep2: 'اختر «إضافة إلى الشاشة الرئيسية».',
  close: 'إغلاق',
  offlineReady: 'وضع عدم الاتصال · يمكنك اللعب بحرية!',
  controlHint: 'اضغط على الخيار أو المفاتيح 1–6 · Enter للبدء · Esc للإيقاف المؤقت',
  shuffledNote: 'تبدّلت الأماكن!',
  missingFound: 'رائع! بقي المزيد...',
  pointsPlus: (n: number) => `+${n}`,
  pointsMinus: (n: number) => `-${n}`,
  speedBonusLabel: (n: number) => `سرعة +${n}`,
  streakBonusLabel: (n: number) => `سلسلة +${n}`,
  difficultyLabels: {
    easy: 'سهل',
    medium: 'متوسط',
    hard: 'صعب',
    expert: 'خبير',
  },
  categoryLabels: {
    animals: 'الحيوانات',
    fruits: 'الفواكه',
    vehicles: 'السيارات',
    toys: 'الألعاب',
    household: 'الأدوات المنزلية',
    food: 'الأطعمة',
    shapes: 'الأشكال الهندسية',
    transport: 'وسائل النقل',
    nature: 'الطبيعة',
  },
  correctMessages: [
    'ممتاز! ذاكرة قوية جدًا!',
    'رائع! إجابة ذكية وسريعة!',
    'أحسنت! تركيزك مدهش!',
    'يا لك من ملاحظ بارع!',
    'إصابة موفقة! واصل التألق!',
    'مذهل! اكتشفت العنصر فورًا!',
  ],
  partialMessages: [
    'أحسنت! اكتشفت الأول، ابحث عن الباقي!',
    'ممتاز! اقتربت من إكمال المرحلة!',
    'رائع! واصل بنفس التركيز!',
  ],
  wrongMessages: [
    'قريب جدًا! حاول التركيز أكثر في المرة القادمة.',
    'لا بأس، كل محاولة تقوّي ذاكرتك!',
    'محاولة لطيفة! الإجابة الصحيحة موضحة أمامك.',
  ],
  timeoutMessages: [
    'انتهى الوقت، لكن لا مشكلة! جرّب المرحلة التالية.',
  ],
  gameOverEncourage: [
    'ذاكرتك رائعة! كل جولة تجعلك أسرع وأدق.',
    'مجهود مبهج! هل أنت مستعد لكسر رقمك القياسي؟',
    'رحلة ممتعة من التركيز والملاحظة! جرّب مرة أخرى.',
  ],
  revealAnswerLabel: 'العنصر الذي اختفى:',
  noRecordYet: '—',
};

const EN: Translations = {
  gameTitle: 'What Disappeared?',
  gameSubtitle: 'ماذا اختفى؟',
  startGame: 'Start Playing',
  chooseDifficulty: 'Choose Difficulty',
  bestScore: 'Best Score',
  bestStage: 'Best Stage',
  score: 'Score',
  stage: 'Stage',
  streak: 'Streak',
  hearts: 'Hearts',
  secondsShort: 's',
  itemsCount: (count: number) => `${count} items`,
  memorizePrompt: 'Memorize the items and their spots!',
  hidingPrompt: 'Watch closely...',
  recallPromptOne: 'Which item disappeared?',
  recallPromptMany: (remaining: number, total: number) =>
    `Find the missing items (${total - remaining} / ${total})`,
  readyNow: "I'm Ready!",
  hint: 'Hint',
  hintUsed: 'Hint used',
  hintCategoryLabel: (catName: string) => `Hint: Look for a missing item from "${catName}"`,
  hintSpotRevealed: 'Hint: Look at the golden spot!',
  pause: 'Pause',
  resume: 'Resume',
  retry: 'Try Again',
  mainMenu: 'Main Menu',
  nextStage: 'Next Stage',
  soundOn: 'Sound On',
  soundOff: 'Mute Sound',
  langSwitch: 'عربي',
  pausedTitle: 'Game Paused',
  pausedSubtitle: 'Take a quick breather and jump right back in!',
  gameOverTitle: 'Great Job!',
  newRecordBadge: 'New High Score!',
  finalScore: 'Final Score',
  reachedStage: 'Stage Reached',
  accuracy: 'Accuracy',
  maxStreak: 'Best Streak',
  installApp: 'Install Game',
  installIOS: 'Install on iPhone',
  iosGuideTitle: 'Play Offline Anytime',
  iosStep1: 'Tap the Share button in Safari.',
  iosStep2: 'Choose "Add to Home Screen".',
  close: 'Close',
  offlineReady: 'Offline Mode · Ready to play!',
  controlHint: 'Click an option or press 1–6 · Enter to start · Esc to pause',
  shuffledNote: 'Positions shuffled!',
  missingFound: 'Nice! Keep looking...',
  pointsPlus: (n: number) => `+${n}`,
  pointsMinus: (n: number) => `-${n}`,
  speedBonusLabel: (n: number) => `Speed +${n}`,
  streakBonusLabel: (n: number) => `Streak +${n}`,
  difficultyLabels: {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    expert: 'Expert',
  },
  categoryLabels: {
    animals: 'Animals',
    fruits: 'Fruits',
    vehicles: 'Cars',
    toys: 'Toys',
    household: 'Household',
    food: 'Food',
    shapes: 'Shapes',
    transport: 'Transport',
    nature: 'Nature',
  },
  correctMessages: [
    'Awesome! Sharp memory!',
    'Spot on! Quick and clever!',
    'Great eye! You caught it right away!',
    'Brilliant focus! Keep it going!',
    'Wonderful! You nailed that round!',
    'Super observation!',
  ],
  partialMessages: [
    'Nice find! Now spot the rest!',
    'Great start! Keep going!',
    'You got one! Find the next missing item!',
  ],
  wrongMessages: [
    'So close! You will catch it next time.',
    'No worries — every round sharpens your memory!',
    'Good try! Here is the missing item.',
  ],
  timeoutMessages: [
    'Time is up! Ready for the next round?',
  ],
  gameOverEncourage: [
    'Wonderful focus! Every game makes your memory stronger.',
    'Great run! Ready to beat your personal best?',
    'That was fun! Give it another go and climb even higher.',
  ],
  revealAnswerLabel: 'Missing item:',
  noRecordYet: '—',
};

export const I18N: Record<Language, Translations> = { ar: AR, en: EN };

export function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}
