import AsyncStorage from '@react-native-async-storage/async-storage';
import { BUNDLED_MEDIA, DEFAULT_PROJECTS } from '../data/defaultProjects';
import { PortfolioWork } from '../types/portfolio';

const WORKS_KEY = 'tu_portfolio_works_v1';
const SEEDED_KEY = 'tu_seeded_v1';
const LEGACY_MEDIA_URLS: Record<string, string> = {
  convo:
    'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'redeemers-cuisine':
    'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

function hydrateBundledMedia(works: PortfolioWork[]): PortfolioWork[] {
  return works.map((item) => {
    const bundled = BUNDLED_MEDIA[item.id];
    if (!bundled) return item;
    if (!item.mediaUrl || item.mediaUrl === LEGACY_MEDIA_URLS[item.id]) {
      return { ...item, mediaUrl: '', mediaSource: bundled };
    }
    return item;
  });
}

function stripNonSerializable(works: PortfolioWork[]): PortfolioWork[] {
  return works.map(({ mediaSource: _mediaSource, ...rest }) => rest);
}

export async function loadAllWorks(): Promise<PortfolioWork[]> {
  try {
    const [raw, seeded] = await Promise.all([
      AsyncStorage.getItem(WORKS_KEY),
      AsyncStorage.getItem(SEEDED_KEY),
    ]);

    if (!raw && !seeded) {
      await AsyncStorage.setItem(
        WORKS_KEY,
        JSON.stringify(stripNonSerializable(DEFAULT_PROJECTS))
      );
      await AsyncStorage.setItem(SEEDED_KEY, 'true');
      return [...DEFAULT_PROJECTS];
    }

    if (raw) {
      const parsed: PortfolioWork[] = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const sorted = [...parsed].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        return hydrateBundledMedia(sorted);
      }
    }

    return [];
  } catch (err) {
    console.warn('AsyncStorage loadAllWorks fallback:', err);
    return [...DEFAULT_PROJECTS];
  }
}

export async function saveWorksBatch(works: PortfolioWork[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      WORKS_KEY,
      JSON.stringify(stripNonSerializable(works))
    );
    await AsyncStorage.setItem(SEEDED_KEY, 'true');
  } catch (err) {
    console.warn('AsyncStorage saveWorksBatch error:', err);
    throw err;
  }
}

export async function restoreDefaultWorks(): Promise<PortfolioWork[]> {
  const defaults = [...DEFAULT_PROJECTS];
  await saveWorksBatch(defaults);
  return defaults;
}
