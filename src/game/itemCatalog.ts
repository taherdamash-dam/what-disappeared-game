import type { CategoryId, GameItem } from './types';

export const ITEM_CATALOG: GameItem[] = [
  // Animals (الحيوانات)
  { id: 'lion', category: 'animals', nameAr: 'أسد', nameEn: 'Lion', tint: '#FFF2DC' },
  { id: 'cat', category: 'animals', nameAr: 'قطة', nameEn: 'Cat', tint: '#FDE9E0' },
  { id: 'fish', category: 'animals', nameAr: 'سمكة', nameEn: 'Fish', tint: '#E2F4FC' },
  { id: 'duck', category: 'animals', nameAr: 'بطة', nameEn: 'Duck', tint: '#FFF8D6' },
  { id: 'butterfly', category: 'animals', nameAr: 'فراشة', nameEn: 'Butterfly', tint: '#F3E8FF' },
  { id: 'turtle', category: 'animals', nameAr: 'سلحفاة', nameEn: 'Turtle', tint: '#E3F6E8' },

  // Fruits (الفواكه)
  { id: 'apple', category: 'fruits', nameAr: 'تفاحة', nameEn: 'Apple', tint: '#FFE7E5' },
  { id: 'banana', category: 'fruits', nameAr: 'موزة', nameEn: 'Banana', tint: '#FFF8D1' },
  { id: 'strawberry', category: 'fruits', nameAr: 'فراولة', nameEn: 'Strawberry', tint: '#FFE3EC' },
  { id: 'orange', category: 'fruits', nameAr: 'برتقالة', nameEn: 'Orange', tint: '#FFEED9' },
  { id: 'watermelon', category: 'fruits', nameAr: 'بطيخ', nameEn: 'Watermelon', tint: '#E5F7E8' },
  { id: 'grapes', category: 'fruits', nameAr: 'عنب', nameEn: 'Grapes', tint: '#F1E8FC' },

  // Cars / Road Vehicles (السيارات)
  { id: 'car', category: 'vehicles', nameAr: 'سيارة', nameEn: 'Car', tint: '#FFE5E2' },
  { id: 'bus', category: 'vehicles', nameAr: 'حافلة', nameEn: 'Bus', tint: '#FFF5CE' },
  { id: 'firetruck', category: 'vehicles', nameAr: 'سيارة إطفاء', nameEn: 'Fire Truck', tint: '#FFE2DE' },
  { id: 'racecar', category: 'vehicles', nameAr: 'سيارة سباق', nameEn: 'Race Car', tint: '#E0F2FE' },
  { id: 'taxi', category: 'vehicles', nameAr: 'أجرة', nameEn: 'Taxi', tint: '#FFF7C9' },
  { id: 'bicycle', category: 'vehicles', nameAr: 'دراجة', nameEn: 'Bicycle', tint: '#E2F6EF' },

  // Toys (الألعاب)
  { id: 'teddy', category: 'toys', nameAr: 'دبدوب', nameEn: 'Teddy Bear', tint: '#F9ECE0' },
  { id: 'ball', category: 'toys', nameAr: 'كرة', nameEn: 'Ball', tint: '#E3F0FF' },
  { id: 'kite', category: 'toys', nameAr: 'طائرة ورقية', nameEn: 'Kite', tint: '#FFEBF3' },
  { id: 'blocks', category: 'toys', nameAr: 'مكعبات', nameEn: 'Blocks', tint: '#FFF3DB' },
  { id: 'robot', category: 'toys', nameAr: 'روبوت', nameEn: 'Robot', tint: '#E5F1FA' },
  { id: 'drum', category: 'toys', nameAr: 'طبلة', nameEn: 'Drum', tint: '#FFEAE3' },

  // Household (الأدوات المنزلية)
  { id: 'cup', category: 'household', nameAr: 'كوب', nameEn: 'Teacup', tint: '#E6F4F1' },
  { id: 'lamp', category: 'household', nameAr: 'مصباح', nameEn: 'Lamp', tint: '#FFF6D8' },
  { id: 'key', category: 'household', nameAr: 'مفتاح', nameEn: 'Key', tint: '#FCF2D4' },
  { id: 'clock', category: 'household', nameAr: 'ساعة', nameEn: 'Clock', tint: '#E8F0FE' },
  { id: 'umbrella', category: 'household', nameAr: 'مظلة', nameEn: 'Umbrella', tint: '#FDE8F2' },
  { id: 'gift', category: 'household', nameAr: 'هدية', nameEn: 'Gift Box', tint: '#FFE9E9' },

  // Food (الأطعمة)
  { id: 'pizza', category: 'food', nameAr: 'بيتزا', nameEn: 'Pizza', tint: '#FFF0D6' },
  { id: 'cupcake', category: 'food', nameAr: 'كعكة', nameEn: 'Cupcake', tint: '#FFE7F0' },
  { id: 'bread', category: 'food', nameAr: 'خبز', nameEn: 'Bread', tint: '#FAF0DC' },
  { id: 'cheese', category: 'food', nameAr: 'جبن', nameEn: 'Cheese', tint: '#FFF7CE' },
  { id: 'icecream', category: 'food', nameAr: 'مثلجات', nameEn: 'Ice Cream', tint: '#FFE8F4' },
  { id: 'cookie', category: 'food', nameAr: 'بسكويت', nameEn: 'Cookie', tint: '#F8ECE0' },

  // Geometric Shapes (الأشكال الهندسية)
  { id: 'circle', category: 'shapes', nameAr: 'دائرة', nameEn: 'Circle', tint: '#E3F2FF' },
  { id: 'square', category: 'shapes', nameAr: 'مربع', nameEn: 'Square', tint: '#E4F7EE' },
  { id: 'triangle', category: 'shapes', nameAr: 'مثلث', nameEn: 'Triangle', tint: '#FFF3D9' },
  { id: 'star', category: 'shapes', nameAr: 'نجمة', nameEn: 'Star', tint: '#FFF8CE' },
  { id: 'heart', category: 'shapes', nameAr: 'قلب', nameEn: 'Heart', tint: '#FFE4EB' },
  { id: 'diamond', category: 'shapes', nameAr: 'معين', nameEn: 'Diamond', tint: '#EEE7FF' },

  // Transport (وسائل النقل)
  { id: 'airplane', category: 'transport', nameAr: 'طائرة', nameEn: 'Airplane', tint: '#E1F2FE' },
  { id: 'boat', category: 'transport', nameAr: 'قارب', nameEn: 'Boat', tint: '#E0F5FA' },
  { id: 'train', category: 'transport', nameAr: 'قطار', nameEn: 'Train', tint: '#E4F6EC' },
  { id: 'rocket', category: 'transport', nameAr: 'صاروخ', nameEn: 'Rocket', tint: '#FFEBE6' },
  { id: 'helicopter', category: 'transport', nameAr: 'مروحية', nameEn: 'Helicopter', tint: '#ECF2FF' },
  { id: 'balloon', category: 'transport', nameAr: 'منطاد', nameEn: 'Balloon', tint: '#FFEBF2' },

  // Nature (الطبيعة)
  { id: 'sun', category: 'nature', nameAr: 'شمس', nameEn: 'Sun', tint: '#FFF7CE' },
  { id: 'cloud', category: 'nature', nameAr: 'سحابة', nameEn: 'Cloud', tint: '#E8F3FC' },
  { id: 'tree', category: 'nature', nameAr: 'شجرة', nameEn: 'Tree', tint: '#E2F5E5' },
  { id: 'flower', category: 'nature', nameAr: 'زهرة', nameEn: 'Flower', tint: '#FFE9F2' },
  { id: 'rainbow', category: 'nature', nameAr: 'قوس قزح', nameEn: 'Rainbow', tint: '#EBF5FF' },
  { id: 'moon', category: 'nature', nameAr: 'قمر', nameEn: 'Moon', tint: '#EEF0FF' },
];

export function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickItemsForStage(
  count: number,
  themedCategory?: CategoryId
): GameItem[] {
  if (themedCategory) {
    const themed = shuffleArray(ITEM_CATALOG.filter((item) => item.category === themedCategory));
    if (themed.length >= count) {
      return themed.slice(0, count);
    }
    const rest = shuffleArray(ITEM_CATALOG.filter((item) => item.category !== themedCategory));
    return shuffleArray([...themed, ...rest.slice(0, count - themed.length)]);
  }
  return shuffleArray(ITEM_CATALOG).slice(0, count);
}

/**
 * Picks smart distractors: mixes items from the same category as the missing
 * items (for fun observation challenge!) with distinct items NOT on the board.
 */
export function pickDistractors(
  boardItems: GameItem[],
  missingItems: GameItem[],
  needed: number
): GameItem[] {
  const boardIds = new Set(boardItems.map((i) => i.id));
  const missingCats = new Set(missingItems.map((i) => i.category));

  const sameCatPool = shuffleArray(
    ITEM_CATALOG.filter((i) => !boardIds.has(i.id) && missingCats.has(i.category))
  );
  const otherPool = shuffleArray(
    ITEM_CATALOG.filter((i) => !boardIds.has(i.id) && !missingCats.has(i.category))
  );

  // Use up to 2 distractors from same category for clever fairness
  const chosen: GameItem[] = [];
  for (const item of sameCatPool.slice(0, Math.min(2, needed))) {
    chosen.push(item);
  }
  for (const item of [...otherPool, ...sameCatPool.slice(2)]) {
    if (chosen.length >= needed) break;
    if (!chosen.some((c) => c.id === item.id)) {
      chosen.push(item);
    }
  }
  return chosen.slice(0, needed);
}
