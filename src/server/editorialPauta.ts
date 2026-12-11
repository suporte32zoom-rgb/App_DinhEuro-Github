import { GoogleGenAI } from '@google/genai';
import fs from 'node:fs';
import path from 'node:path';
import {
  DAILY_EDITORIAL_SEED_BATCH,
  INITIAL_PAUTA_DATE,
} from '../data/dailyEditorialSeed';
import { DAILY_INSIGHTS_ITEMS, type DailyInsightLocalized } from '../data/dailyInsights';
import {
  NEWS_EDITORIAL_ARTICLES,
  type NewsEditorialCategory,
} from '../data/newsEditorialArticles';
import type { SupportedLanguage } from '../i18n/translations';
import {
  deriveArticleRegion,
  type EditorialPautaItem,
  type EditorialPautaStoreState,
  type EditorialRegion,
} from '../types/editorialPauta';

const DEFAULT_STORE_PATH = path.resolve(process.cwd(), 'data', 'editorial-pauta.json');

const VALID_REGIONS: EditorialRegion[] = [
  'Brasil',
  'União Europeia',
  'Mercosul',
  'EUA',
  'Global',
];

const VALID_CATEGORIES: NewsEditorialCategory[] = [
  'Macro & Câmbio',
  'Macro & Bancos Centrais',
  'Política & Fiscal',
  'Mercados & B3',
  'Infraestrutura Digital',
];

const AI_AND_INFRA_TERMS_REGEX =
  /\b(gemini|openai|anthropic|chatgpt|claude|llm|intelig[êe]ncia\s+artificial\s+generativa|google\s+ai|ai\s+studio|api\s*key|googlegena[i]?)\b/gi;

export function getSaoPauloIsoDate(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function formatDateForLocale(isoDate: string, lang: SupportedLanguage): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  if (lang === 'en') {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthLabel = months[Math.max(0, Math.min(11, Number(m) - 1))] || m;
    return `${monthLabel} ${Number(d)}, ${y} • DinhEuro Editorial`;
  }
  if (lang === 'es') {
    return `${d}/${m}/${y} • Redacción DinhEuro`;
  }
  return `${d}/${m}/${y} • Redação DinhEuro`;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 88);
}

function sanitizeText(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(AI_AND_INFRA_TERMS_REGEX, 'análise institucional')
    .trim();
}

function sanitizeParagraphList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((line) => sanitizeText(line))
    .filter((line) => line.length > 0 && !/^!\[[^\]]*\]\([^)]+\)$/.test(line));
}

function normalizeRegion(region: unknown, fallbackHint?: { id: string; tag?: string; title?: string }): EditorialRegion {
  if (typeof region === 'string' && (VALID_REGIONS as string[]).includes(region)) {
    return region as EditorialRegion;
  }
  if (fallbackHint) {
    return deriveArticleRegion(fallbackHint);
  }
  return 'Global';
}

function normalizeCategories(categories: unknown): NewsEditorialCategory[] {
  if (!Array.isArray(categories)) return ['Macro & Bancos Centrais', 'Macro & Câmbio'];
  const filtered = categories.filter((c): c is NewsEditorialCategory =>
    (VALID_CATEGORIES as string[]).includes(String(c))
  );
  return filtered.length > 0 ? filtered : ['Macro & Bancos Centrais', 'Macro & Câmbio'];
}

function normalizeLocalizedBlock(
  raw: Partial<DailyInsightLocalized> | undefined,
  fallbackIsoDate: string,
  lang: SupportedLanguage,
  fallbackLoc?: DailyInsightLocalized
): DailyInsightLocalized {
  const title = sanitizeText(raw?.title, fallbackLoc?.title || 'Análise Macroeconômica DinhEuro');
  const summary = sanitizeText(raw?.summary, fallbackLoc?.summary || title);
  const tag = sanitizeText(raw?.tag, fallbackLoc?.tag || 'Macro & Câmbio');
  const source = sanitizeText(
    raw?.source,
    fallbackLoc?.source ||
      (lang === 'en'
        ? 'Central Banks and Official Institutional Indicators'
        : lang === 'es'
        ? 'Bancos Centrales e Indicadores Institucionales Oficiales'
        : 'Bancos Centrais e Indicadores Institucionais Oficiais')
  );
  const readingTime = sanitizeText(raw?.readingTime, fallbackLoc?.readingTime || '5 min') || '5 min';
  const dateAuthor = sanitizeText(raw?.dateAuthor, fallbackLoc?.dateAuthor || formatDateForLocale(fallbackIsoDate, lang));
  const fullContent = sanitizeParagraphList(raw?.fullContent);
  const resolvedContent =
    fullContent.length > 0
      ? fullContent
      : fallbackLoc?.fullContent && fallbackLoc.fullContent.length > 0
      ? fallbackLoc.fullContent
      : [summary];

  const keywords = Array.isArray(raw?.keywords)
    ? raw.keywords.map((k) => sanitizeText(k)).filter(Boolean).slice(0, 6)
    : fallbackLoc?.keywords || [tag, 'DinhEuro'];

  return {
    tag,
    title,
    summary,
    dateAuthor,
    source,
    readingTime,
    keywords,
    imageAlt: '',
    fullContent: resolvedContent,
  };
}

function cloneSeedStore(): EditorialPautaStoreState {
  return {
    lastGeneratedDate: INITIAL_PAUTA_DATE,
    items: DAILY_EDITORIAL_SEED_BATCH.map((item) => ({
      ...item,
      translations: {
        pt: { ...item.translations.pt, fullContent: [...item.translations.pt.fullContent] },
        en: { ...item.translations.en, fullContent: [...item.translations.en.fullContent] },
        es: { ...item.translations.es, fullContent: [...item.translations.es.fullContent] },
      },
    })),
  };
}

function sanitizeStoredItem(raw: EditorialPautaItem): EditorialPautaItem {
  const ptLoc = normalizeLocalizedBlock(raw.translations?.pt, raw.isoDate, 'pt');
  const enLoc = normalizeLocalizedBlock(raw.translations?.en, raw.isoDate, 'en', ptLoc);
  const esLoc = normalizeLocalizedBlock(raw.translations?.es, raw.isoDate, 'es', ptLoc);

  return {
    id: slugify(raw.id || ptLoc.title) || `pauta-${Date.now()}`,
    isoDate: raw.isoDate || getSaoPauloIsoDate(),
    batchDate: raw.batchDate || raw.isoDate || getSaoPauloIsoDate(),
    region: normalizeRegion(raw.region, { id: raw.id, tag: ptLoc.tag, title: ptLoc.title }),
    status: raw.status === 'published' ? 'published' : 'draft',
    publishToInsights: raw.publishToInsights !== false,
    publishToNews: raw.publishToNews !== false,
    categories: normalizeCategories(raw.categories),
    createdAt: raw.createdAt || new Date().toISOString(),
    ...(raw.publishedAt ? { publishedAt: raw.publishedAt } : {}),
    translations: {
      pt: ptLoc,
      en: enLoc,
      es: esLoc,
    },
  };
}

export function readEditorialStore(storePath: string = DEFAULT_STORE_PATH): EditorialPautaStoreState {
  try {
    if (!fs.existsSync(storePath)) {
      const seed = cloneSeedStore();
      writeEditorialStore(seed, storePath);
      return seed;
    }
    const rawContent = fs.readFileSync(storePath, 'utf8');
    const parsed = JSON.parse(rawContent) as Partial<EditorialPautaStoreState>;
    if (!parsed || !Array.isArray(parsed.items)) {
      const seed = cloneSeedStore();
      writeEditorialStore(seed, storePath);
      return seed;
    }

    const sanitizedItems = parsed.items.map(sanitizeStoredItem);
    // Ensure initial seed drafts are present on first boot if store was completely empty
    if (sanitizedItems.length === 0 && !parsed.lastGeneratedDate) {
      const seed = cloneSeedStore();
      writeEditorialStore(seed, storePath);
      return seed;
    }

    return {
      lastGeneratedDate: parsed.lastGeneratedDate ?? null,
      items: sanitizedItems,
    };
  } catch {
    const seed = cloneSeedStore();
    writeEditorialStore(seed, storePath);
    return seed;
  }
}

export function writeEditorialStore(
  state: EditorialPautaStoreState,
  storePath: string = DEFAULT_STORE_PATH
): void {
  const dir = path.dirname(storePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const normalized: EditorialPautaStoreState = {
    lastGeneratedDate: state.lastGeneratedDate,
    items: state.items.map(sanitizeStoredItem),
  };
  fs.writeFileSync(storePath, JSON.stringify(normalized, null, 2), 'utf8');
}

function getAllExistingSlugs(storeItems: EditorialPautaItem[]): Set<string> {
  const slugs = new Set<string>();
  for (const item of NEWS_EDITORIAL_ARTICLES) slugs.add(item.id.toLowerCase());
  for (const item of DAILY_INSIGHTS_ITEMS) slugs.add(item.id.toLowerCase());
  for (const item of storeItems) slugs.add(item.id.toLowerCase());
  return slugs;
}

function buildUniqueSlug(baseTitle: string, targetDate: string, existingSlugs: Set<string>): string {
  const year = targetDate.slice(0, 4) || '2026';
  const base = slugify(baseTitle) || `analise-macro-${targetDate}`;
  let candidate = base.endsWith(`-${year}`) ? base : `${base}-${year}`;
  let counter = 2;
  while (existingSlugs.has(candidate)) {
    candidate = `${base}-${year}-${counter}`;
    counter += 1;
  }
  existingSlugs.add(candidate);
  return candidate;
}

function extractJsonArrayFromText(rawText: string): unknown[] {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    const direct = JSON.parse(candidate);
    if (Array.isArray(direct)) return direct;
    if (direct && typeof direct === 'object' && Array.isArray((direct as { articles?: unknown[] }).articles)) {
      return (direct as { articles: unknown[] }).articles;
    }
  } catch {
    const firstBracket = candidate.indexOf('[');
    const lastBracket = candidate.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      const slice = candidate.slice(firstBracket, lastBracket + 1);
      const parsedSlice = JSON.parse(slice);
      if (Array.isArray(parsedSlice)) return parsedSlice;
    }
  }
  throw new Error('Formato de resposta inválido na pauta editorial');
}

export type DailyBatchGeneratorFn = (targetDate: string) => Promise<unknown[]>;

async function fetchRealDailyArticlesWithSearch(targetDate: string): Promise<unknown[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.includes('MY_GEMINI_API_KEY')) {
    throw new Error('Serviço de pesquisa editorial indisponível no ambiente atual.');
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const systemInstruction = `Você é o Editor-Chefe de Economia e Mercados do portal DinhEuro (dinheuro.com).
Sua missão é redigir de 2 a 3 matérias jornalísticas e analíticas 100% ORIGINAIS sobre fatos econômicos e financeiros REAIS da data informada, cobrindo câmbio (USD/BRL, EUR/BRL, EUR/USD), juros (Copom/Selic, Fed, BCE), inflação, comércio exterior e política econômica entre Brasil, União Europeia, Mercosul e Estados Unidos.

REGRAS ESTRITAS:
1. NÃO inclua imagens, URLs de imagem, placeholders visuais ou sintaxe Markdown de imagem (![...](...)).
2. NÃO mencione modelos de IA, inteligência artificial gerativa, APIs, chaves, ferramentas ou provedores de software nos textos.
3. Escreva texto autoral, jornalístico e institucional em português, inglês e espanhol, citando dados reais apurados na pesquisa da data e fontes oficiais (bancos centrais, órgãos de estatística, bolsas de valores, ministérios).
4. Responda EXCLUSIVAMENTE com um array JSON válido contendo 3 objetos no formato exato:
[
  {
    "slug": "slug-descritivo-em-portugues-2026",
    "region": "Brasil" | "União Europeia" | "Mercosul" | "EUA",
    "categories": ["Macro & Bancos Centrais", "Macro & Câmbio"],
    "translations": {
      "pt": {
        "tag": "Tema & Região",
        "title": "Título jornalístico objetivo e informativo",
        "summary": "Linha fina objetiva de 2 a 3 linhas com números reais do dia",
        "source": "Fontes institucionais verificadas",
        "readingTime": "5 min",
        "keywords": ["palavra chave 1", "palavra chave 2", "palavra chave 3"],
        "fullContent": [
          "Parágrafo de abertura contextualizando os fatos do dia...",
          "## Subtítulo analítico 1",
          "Parágrafo aprofundado...",
          "• Ponto analítico 1: Explicação objetiva.",
          "• Ponto analítico 2: Explicação objetiva.",
          "## Análise DinhEuro: Impactos para câmbio e mercados",
          "Síntese editorial voltada a investidores e comércio exterior..."
        ]
      },
      "en": { "tag": "...", "title": "...", "summary": "...", "source": "...", "readingTime": "5 min", "keywords": ["..."], "fullContent": ["..."] },
      "es": { "tag": "...", "title": "...", "summary": "...", "source": "...", "readingTime": "5 min", "keywords": ["..."], "fullContent": ["..."] }
    }
  }
]`;

  const prompt = `Data de referência da pauta: ${targetDate}.
Pesquise os principais acontecimentos econômicos e financeiros reais de ${targetDate} (ou do fechamento mais recente até ${targetDate}) envolvendo:
- Brasil (Copom, Selic, IPCA, Boletim Focus, ajuste fiscal, Ibovespa, câmbio USD/BRL e EUR/BRL)
- União Europeia (BCE, inflação da Zona do Euro, bolsas europeias, euro, comércio exterior)
- Mercosul e Estados Unidos (Federal Reserve, CPI/PCE, Treasuries, fluxo comercial Mercosul–UE, dólar global)

Produza 3 matérias editoriais originais sem imagens, estruturadas como rascunho para revisão da redação.`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction,
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text || '';
  if (!text) {
    throw new Error('Não foi possível consolidar a pauta editorial do dia.');
  }
  return extractJsonArrayFromText(text);
}

function buildItemFromRawGenerated(
  rawObj: unknown,
  targetDate: string,
  existingSlugs: Set<string>
): EditorialPautaItem {
  const record = (rawObj && typeof rawObj === 'object' ? rawObj : {}) as Record<string, unknown>;
  const rawTranslations =
    (record.translations && typeof record.translations === 'object'
      ? record.translations
      : {}) as Record<string, Partial<DailyInsightLocalized> | undefined>;

  const ptLoc = normalizeLocalizedBlock(rawTranslations.pt, targetDate, 'pt');
  const enLoc = normalizeLocalizedBlock(rawTranslations.en, targetDate, 'en', ptLoc);
  const esLoc = normalizeLocalizedBlock(rawTranslations.es, targetDate, 'es', ptLoc);

  const requestedSlug = typeof record.slug === 'string' ? record.slug : ptLoc.title;
  const id = buildUniqueSlug(requestedSlug, targetDate, existingSlugs);
  const region = normalizeRegion(record.region, { id, tag: ptLoc.tag, title: ptLoc.title });

  return {
    id,
    isoDate: targetDate,
    batchDate: targetDate,
    region,
    status: 'draft',
    publishToInsights: true,
    publishToNews: true,
    categories: normalizeCategories(record.categories),
    createdAt: new Date().toISOString(),
    translations: {
      pt: ptLoc,
      en: enLoc,
      es: esLoc,
    },
  };
}

let dailyGenerationLock: Promise<{
  generatedCount: number;
  state: EditorialPautaStoreState;
  skippedReason?: string;
}> | null = null;

export async function generateDailyEditorialBatch(
  targetDate: string = getSaoPauloIsoDate(),
  options?: {
    force?: boolean;
    storePath?: string;
    generatorFn?: DailyBatchGeneratorFn;
  }
): Promise<{
  generatedCount: number;
  state: EditorialPautaStoreState;
  skippedReason?: string;
}> {
  const storePath = options?.storePath || DEFAULT_STORE_PATH;
  const currentStore = readEditorialStore(storePath);

  const alreadyHasBatchForDate =
    currentStore.lastGeneratedDate === targetDate ||
    currentStore.items.some((item) => item.batchDate === targetDate);

  if (!options?.force && alreadyHasBatchForDate) {
    return {
      generatedCount: 0,
      state: currentStore,
      skippedReason: 'already_generated',
    };
  }

  if (!options?.generatorFn) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.includes('MY_GEMINI_API_KEY')) {
      return {
        generatedCount: 0,
        state: currentStore,
        skippedReason: 'research_unavailable',
      };
    }
  }

  const runGeneration = async () => {
    const freshStore = readEditorialStore(storePath);
    const generator = options?.generatorFn || fetchRealDailyArticlesWithSearch;
    const rawArticles = await generator(targetDate);
    const existingSlugs = getAllExistingSlugs(freshStore.items);
    const generatedItems = rawArticles
      .slice(0, 3)
      .map((entry) => buildItemFromRawGenerated(entry, targetDate, existingSlugs));

    if (generatedItems.length === 0) {
      return {
        generatedCount: 0,
        state: freshStore,
        skippedReason: 'empty_batch',
      };
    }

    const nextState: EditorialPautaStoreState = {
      lastGeneratedDate: targetDate,
      items: [...generatedItems, ...freshStore.items],
    };
    writeEditorialStore(nextState, storePath);

    return {
      generatedCount: generatedItems.length,
      state: nextState,
    };
  };

  if (dailyGenerationLock) {
    return dailyGenerationLock;
  }

  dailyGenerationLock = runGeneration().finally(() => {
    dailyGenerationLock = null;
  });

  return dailyGenerationLock;
}

export async function ensureDailyBatchForToday(
  storePath: string = DEFAULT_STORE_PATH
): Promise<EditorialPautaStoreState> {
  const current = readEditorialStore(storePath);
  const today = getSaoPauloIsoDate();

  if (
    process.env.NODE_ENV === 'test' ||
    current.lastGeneratedDate === today ||
    current.items.some((item) => item.batchDate === today)
  ) {
    return current;
  }

  try {
    const result = await generateDailyEditorialBatch(today, { storePath });
    return result.state;
  } catch (err) {
    console.warn('[DinhEuro Redação] Pauta diária mantida com o lote local:', err);
    return current;
  }
}

export function listEditorialPauta(storePath: string = DEFAULT_STORE_PATH): EditorialPautaStoreState {
  return readEditorialStore(storePath);
}

export interface CreateManualDraftInput {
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
}

export function createManualEditorialDraft(
  input: CreateManualDraftInput,
  storePath: string = DEFAULT_STORE_PATH
): EditorialPautaStoreState {
  const store = readEditorialStore(storePath);
  const today = getSaoPauloIsoDate();
  const existingSlugs = getAllExistingSlugs(store.items);
  const id = buildUniqueSlug(input.title, today, existingSlugs);

  const ptLoc = normalizeLocalizedBlock(
    {
      tag: input.tag,
      title: input.title,
      summary: input.summary,
      source: input.source,
      readingTime: input.readingTime || '5 min',
      dateAuthor: formatDateForLocale(today, 'pt'),
      fullContent: input.fullContent,
    },
    today,
    'pt'
  );

  const enLoc = normalizeLocalizedBlock(
    {
      ...ptLoc,
      dateAuthor: formatDateForLocale(today, 'en'),
    },
    today,
    'en',
    ptLoc
  );
  const esLoc = normalizeLocalizedBlock(
    {
      ...ptLoc,
      dateAuthor: formatDateForLocale(today, 'es'),
    },
    today,
    'es',
    ptLoc
  );

  const newItem: EditorialPautaItem = {
    id,
    isoDate: today,
    batchDate: today,
    region: normalizeRegion(input.region, { id, tag: ptLoc.tag, title: ptLoc.title }),
    status: 'draft',
    publishToInsights: input.publishToInsights !== false,
    publishToNews: input.publishToNews !== false,
    categories: normalizeCategories(input.categories),
    createdAt: new Date().toISOString(),
    translations: {
      pt: ptLoc,
      en: enLoc,
      es: esLoc,
    },
  };

  const nextState: EditorialPautaStoreState = {
    ...store,
    items: [newItem, ...store.items],
  };
  writeEditorialStore(nextState, storePath);
  return nextState;
}

export interface UpdateEditorialDraftPatch {
  region?: EditorialRegion;
  categories?: NewsEditorialCategory[];
  publishToInsights?: boolean;
  publishToNews?: boolean;
  pt?: Partial<DailyInsightLocalized>;
  en?: Partial<DailyInsightLocalized>;
  es?: Partial<DailyInsightLocalized>;
}

export function updateEditorialDraft(
  id: string,
  patch: UpdateEditorialDraftPatch,
  storePath: string = DEFAULT_STORE_PATH
): EditorialPautaStoreState {
  const store = readEditorialStore(storePath);
  const idx = store.items.findIndex((item) => item.id === id);
  if (idx === -1) {
    throw new Error('Matéria não encontrada na pauta editorial.');
  }

  const current = store.items[idx];
  const nextPt = normalizeLocalizedBlock(
    { ...current.translations.pt, ...(patch.pt || {}) },
    current.isoDate,
    'pt',
    current.translations.pt
  );
  const nextEn = normalizeLocalizedBlock(
    { ...current.translations.en, ...(patch.en || {}) },
    current.isoDate,
    'en',
    current.translations.en
  );
  const nextEs = normalizeLocalizedBlock(
    { ...current.translations.es, ...(patch.es || {}) },
    current.isoDate,
    'es',
    current.translations.es
  );

  const updated: EditorialPautaItem = {
    ...current,
    region: patch.region
      ? normalizeRegion(patch.region, { id: current.id, tag: nextPt.tag, title: nextPt.title })
      : current.region,
    categories: patch.categories ? normalizeCategories(patch.categories) : current.categories,
    publishToInsights:
      typeof patch.publishToInsights === 'boolean'
        ? patch.publishToInsights
        : current.publishToInsights,
    publishToNews:
      typeof patch.publishToNews === 'boolean' ? patch.publishToNews : current.publishToNews,
    translations: {
      pt: nextPt,
      en: nextEn,
      es: nextEs,
    },
  };

  const nextItems = [...store.items];
  nextItems[idx] = updated;
  const nextState: EditorialPautaStoreState = {
    ...store,
    items: nextItems,
  };
  writeEditorialStore(nextState, storePath);
  return nextState;
}

export function publishEditorialItem(
  id: string,
  targets?: { publishToInsights?: boolean; publishToNews?: boolean },
  storePath: string = DEFAULT_STORE_PATH
): EditorialPautaStoreState {
  const store = readEditorialStore(storePath);
  const idx = store.items.findIndex((item) => item.id === id);
  if (idx === -1) {
    throw new Error('Matéria não encontrada na pauta editorial.');
  }

  const current = store.items[idx];
  const publishToInsights =
    typeof targets?.publishToInsights === 'boolean'
      ? targets.publishToInsights
      : current.publishToInsights;
  const publishToNews =
    typeof targets?.publishToNews === 'boolean' ? targets.publishToNews : current.publishToNews;

  const updated: EditorialPautaItem = {
    ...current,
    status: 'published',
    publishToInsights,
    publishToNews,
    publishedAt: new Date().toISOString(),
  };

  const nextItems = [...store.items];
  nextItems[idx] = updated;
  const nextState: EditorialPautaStoreState = {
    ...store,
    items: nextItems,
  };
  writeEditorialStore(nextState, storePath);
  return nextState;
}

export function unpublishEditorialItem(
  id: string,
  storePath: string = DEFAULT_STORE_PATH
): EditorialPautaStoreState {
  const store = readEditorialStore(storePath);
  const idx = store.items.findIndex((item) => item.id === id);
  if (idx === -1) {
    throw new Error('Matéria não encontrada na pauta editorial.');
  }

  const current = store.items[idx];
  const updated: EditorialPautaItem = {
    ...current,
    status: 'draft',
  };
  delete updated.publishedAt;

  const nextItems = [...store.items];
  nextItems[idx] = updated;
  const nextState: EditorialPautaStoreState = {
    ...store,
    items: nextItems,
  };
  writeEditorialStore(nextState, storePath);
  return nextState;
}

export function deleteEditorialItem(
  id: string,
  storePath: string = DEFAULT_STORE_PATH
): EditorialPautaStoreState {
  const store = readEditorialStore(storePath);
  const nextItems = store.items.filter((item) => item.id !== id);
  const nextState: EditorialPautaStoreState = {
    ...store,
    items: nextItems,
  };
  writeEditorialStore(nextState, storePath);
  return nextState;
}
