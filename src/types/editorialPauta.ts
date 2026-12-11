import type { SupportedLanguage } from '../i18n/translations';
import type { DailyInsightLocalized } from '../data/dailyInsights';
import type { NewsEditorialCategory } from '../data/newsEditorialArticles';

export type EditorialRegion = 'Brasil' | 'União Europeia' | 'Mercosul' | 'EUA' | 'Global';

export type EditorialStatus = 'draft' | 'published';

export interface EditorialPautaItem {
  id: string;
  isoDate: string;
  batchDate: string;
  region: EditorialRegion;
  status: EditorialStatus;
  publishToInsights: boolean;
  publishToNews: boolean;
  categories: NewsEditorialCategory[];
  createdAt: string;
  publishedAt?: string;
  translations: Record<SupportedLanguage, DailyInsightLocalized>;
}

export interface EditorialPautaStoreState {
  lastGeneratedDate: string | null;
  items: EditorialPautaItem[];
}

const REGION_LABELS: Record<EditorialRegion, Record<SupportedLanguage, string>> = {
  Brasil: {
    pt: 'Brasil',
    en: 'Brazil',
    es: 'Brasil',
  },
  'União Europeia': {
    pt: 'União Europeia',
    en: 'European Union',
    es: 'Unión Europea',
  },
  Mercosul: {
    pt: 'Mercosul',
    en: 'Mercosur',
    es: 'Mercosur',
  },
  EUA: {
    pt: 'EUA',
    en: 'USA',
    es: 'EE. UU.',
  },
  Global: {
    pt: 'Global',
    en: 'Global',
    es: 'Global',
  },
};

export function getLocalizedRegionName(
  region: EditorialRegion,
  lang: SupportedLanguage
): string {
  return REGION_LABELS[region]?.[lang] ?? REGION_LABELS.Global[lang];
}

export function deriveArticleRegion(input: {
  id: string;
  region?: EditorialRegion;
  tag?: string;
  title?: string;
}): EditorialRegion {
  if (input.region) return input.region;

  const haystack = `${input.id} ${input.tag || ''} ${input.title || ''}`.toLowerCase();

  if (
    haystack.includes('mercosul') ||
    haystack.includes('mercosur') ||
    haystack.includes('aladi') ||
    haystack.includes('america-latina') ||
    haystack.includes('américa latina')
  ) {
    return 'Mercosul';
  }
  if (
    haystack.includes('uniao-europeia') ||
    haystack.includes('união europeia') ||
    haystack.includes('zona-do-euro') ||
    haystack.includes('zona do euro') ||
    haystack.includes('bce') ||
    haystack.includes('europa') ||
    haystack.includes('euro-comercial') ||
    haystack.includes('espanha')
  ) {
    return 'União Europeia';
  }
  if (
    haystack.includes('fed') ||
    haystack.includes('wall-street') ||
    haystack.includes('eua') ||
    haystack.includes('cpi') ||
    haystack.includes('ism') ||
    haystack.includes('nvidia') ||
    haystack.includes('anthropic') ||
    haystack.includes('treasur')
  ) {
    return 'EUA';
  }
  if (
    haystack.includes('selic') ||
    haystack.includes('copom') ||
    haystack.includes('ibovespa') ||
    haystack.includes('brasil') ||
    haystack.includes('drex') ||
    haystack.includes('fiscal') ||
    haystack.includes('trabuco') ||
    haystack.includes('b3') ||
    haystack.includes('mdic') ||
    haystack.includes('pib-brasil')
  ) {
    return 'Brasil';
  }

  return 'Global';
}
