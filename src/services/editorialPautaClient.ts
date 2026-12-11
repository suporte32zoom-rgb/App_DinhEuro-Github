import {
  DAILY_EDITORIAL_SEED_BATCH,
  INITIAL_PAUTA_DATE,
} from '../data/dailyEditorialSeed';
import type { NewsEditorialCategory } from '../data/newsEditorialArticles';
import type { DailyInsightLocalized } from '../data/dailyInsights';
import type {
  EditorialPautaItem,
  EditorialPautaStoreState,
  EditorialRegion,
} from '../types/editorialPauta';

const CLIENT_FALLBACK_STORAGE_KEY = 'dinheuro_editorial_pauta_v1';

function getClientFallbackStore(): EditorialPautaStoreState {
  if (typeof window === 'undefined') {
    return {
      lastGeneratedDate: INITIAL_PAUTA_DATE,
      items: DAILY_EDITORIAL_SEED_BATCH,
    };
  }
  try {
    const saved = window.localStorage.getItem(CLIENT_FALLBACK_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<EditorialPautaStoreState>;
      if (Array.isArray(parsed.items)) {
        return {
          lastGeneratedDate: parsed.lastGeneratedDate ?? INITIAL_PAUTA_DATE,
          items: parsed.items,
        };
      }
    }
  } catch {
    // fallback to seed
  }
  const seed: EditorialPautaStoreState = {
    lastGeneratedDate: INITIAL_PAUTA_DATE,
    items: DAILY_EDITORIAL_SEED_BATCH,
  };
  saveClientFallbackStore(seed);
  return seed;
}

function saveClientFallbackStore(state: EditorialPautaStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CLIENT_FALLBACK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const payload = await response.json();
  if (!response.ok) {
    const message =
      payload && typeof payload.error === 'string'
        ? payload.error
        : 'Não foi possível concluir a operação editorial.';
    throw new Error(message);
  }
  return payload as T;
}

export async function fetchEditorialPauta(): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>('/api/editorial/pauta');
    saveClientFallbackStore(data);
    return data;
  } catch {
    return getClientFallbackStore();
  }
}

export async function generateDailyPautaBatch(force: boolean = true): Promise<{
  generatedCount: number;
  state: EditorialPautaStoreState;
  message?: string;
}> {
  try {
    const data = await requestJson<{
      generatedCount: number;
      state: EditorialPautaStoreState;
      message?: string;
    }>('/api/editorial/pauta/generate', {
      method: 'POST',
      body: JSON.stringify({ force }),
    });
    saveClientFallbackStore(data.state);
    return data;
  } catch (err: any) {
    return {
      generatedCount: 0,
      state: getClientFallbackStore(),
      message:
        err?.message || 'Não foi possível atualizar a pauta diária neste momento.',
    };
  }
}

export async function createManualPautaDraft(input: {
  region: EditorialRegion;
  tag: string;
  title: string;
  summary: string;
  source: string;
  readingTime?: string;
  fullContent: string[];
  categories?: NewsEditorialCategory[];
  publishToInsights?: boolean;
  publishToNews?: boolean;
}): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>('/api/editorial/pauta/manual', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    saveClientFallbackStore(data);
    return data;
  } catch {
    const current = getClientFallbackStore();
    const today = new Date().toISOString().slice(0, 10);
    const slug = `${input.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80)}-${today.slice(0, 4)}`;

    const [y, m, d] = today.split('-');
    const ptLoc: DailyInsightLocalized = {
      tag: input.tag.trim(),
      title: input.title.trim(),
      summary: input.summary.trim(),
      source: input.source.trim(),
      readingTime: input.readingTime || '5 min',
      dateAuthor: `${d}/${m}/${y} • Redação DinhEuro`,
      imageAlt: '',
      keywords: [input.tag.trim(), input.region, 'DinhEuro'],
      fullContent: input.fullContent,
    };

    const nextItem: EditorialPautaItem = {
      id: slug,
      isoDate: today,
      batchDate: today,
      region: input.region,
      status: 'draft',
      publishToInsights: input.publishToInsights !== false,
      publishToNews: input.publishToNews !== false,
      categories: input.categories || ['Macro & Bancos Centrais', 'Macro & Câmbio'],
      createdAt: new Date().toISOString(),
      translations: {
        pt: ptLoc,
        en: { ...ptLoc, dateAuthor: `${today} • DinhEuro Editorial` },
        es: { ...ptLoc, dateAuthor: `${d}/${m}/${y} • Redacción DinhEuro` },
      },
    };
    const nextState: EditorialPautaStoreState = {
      ...current,
      items: [nextItem, ...current.items],
    };
    saveClientFallbackStore(nextState);
    return nextState;
  }
}

export async function updatePautaDraft(
  id: string,
  patch: {
    region?: EditorialRegion;
    categories?: NewsEditorialCategory[];
    publishToInsights?: boolean;
    publishToNews?: boolean;
    pt?: Partial<DailyInsightLocalized>;
    en?: Partial<DailyInsightLocalized>;
    es?: Partial<DailyInsightLocalized>;
  }
): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>(
      `/api/editorial/pauta/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(patch),
      }
    );
    saveClientFallbackStore(data);
    return data;
  } catch {
    const current = getClientFallbackStore();
    const nextItems = current.items.map((item) => {
      if (item.id !== id) return item;
      return {
        ...item,
        region: patch.region ?? item.region,
        categories: patch.categories ?? item.categories,
        publishToInsights:
          typeof patch.publishToInsights === 'boolean'
            ? patch.publishToInsights
            : item.publishToInsights,
        publishToNews:
          typeof patch.publishToNews === 'boolean' ? patch.publishToNews : item.publishToNews,
        translations: {
          pt: { ...item.translations.pt, ...(patch.pt || {}) },
          en: { ...item.translations.en, ...(patch.en || {}) },
          es: { ...item.translations.es, ...(patch.es || {}) },
        },
      };
    });
    const nextState: EditorialPautaStoreState = { ...current, items: nextItems };
    saveClientFallbackStore(nextState);
    return nextState;
  }
}

export async function publishPautaItem(
  id: string,
  targets?: { publishToInsights?: boolean; publishToNews?: boolean }
): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>(
      `/api/editorial/pauta/${encodeURIComponent(id)}/publish`,
      {
        method: 'POST',
        body: JSON.stringify(targets || {}),
      }
    );
    saveClientFallbackStore(data);
    return data;
  } catch {
    const current = getClientFallbackStore();
    const nextItems: EditorialPautaItem[] = current.items.map((item) =>
      item.id === id
        ? {
            ...item,
            status: 'published',
            publishToInsights: targets?.publishToInsights ?? item.publishToInsights,
            publishToNews: targets?.publishToNews ?? item.publishToNews,
            publishedAt: new Date().toISOString(),
          }
        : item
    );
    const nextState: EditorialPautaStoreState = { ...current, items: nextItems };
    saveClientFallbackStore(nextState);
    return nextState;
  }
}

export async function unpublishPautaItem(id: string): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>(
      `/api/editorial/pauta/${encodeURIComponent(id)}/unpublish`,
      { method: 'POST' }
    );
    saveClientFallbackStore(data);
    return data;
  } catch {
    const current = getClientFallbackStore();
    const nextItems: EditorialPautaItem[] = current.items.map((item) => {
      if (item.id !== id) return item;
      const copy: EditorialPautaItem = { ...item, status: 'draft' };
      delete copy.publishedAt;
      return copy;
    });
    const nextState: EditorialPautaStoreState = { ...current, items: nextItems };
    saveClientFallbackStore(nextState);
    return nextState;
  }
}

export async function deletePautaItem(id: string): Promise<EditorialPautaStoreState> {
  try {
    const data = await requestJson<EditorialPautaStoreState>(
      `/api/editorial/pauta/${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    saveClientFallbackStore(data);
    return data;
  } catch {
    const current = getClientFallbackStore();
    const nextState: EditorialPautaStoreState = {
      ...current,
      items: current.items.filter((item) => item.id !== id),
    };
    saveClientFallbackStore(nextState);
    return nextState;
  }
}
