import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  MarketAsset,
  NewsItem,
  UniversalRates,
  INITIAL_ASSETS,
  INITIAL_NEWS,
  fetchCompleteLiveMarketData,
  getStoredFinnhubKey,
  setStoredFinnhubKey,
} from '../services/marketData';
import { normalizeRoutePath, syncCanonicalLink, trackAnalyticsEvent } from '../utils/seo';
import {
  getAssetPriceDecimals,
  roundToDecimals,
  calculateMarketSentimentIndex,
  MarketSentimentResult,
} from '../utils/finance';
import { normalizePriceBounds } from '../utils/marketParsing';
import {
  getPublishedArticleBySlug,
  type PublishedNewsArticle,
} from '../data/newsArticleDirectory';
import type { DailyInsightItem, DailyInsightLocalized } from '../data/dailyInsights';
import type {
  NewsEditorialArticle,
  NewsEditorialCategory,
} from '../data/newsEditorialArticles';
import {
  DAILY_EDITORIAL_SEED_BATCH,
  INITIAL_PAUTA_DATE,
} from '../data/dailyEditorialSeed';
import type { EditorialPautaItem, EditorialRegion } from '../types/editorialPauta';
import {
  createManualPautaDraft,
  deletePautaItem,
  fetchEditorialPauta,
  generateDailyPautaBatch,
  publishPautaItem,
  unpublishPautaItem,
  updatePautaDraft,
} from '../services/editorialPautaClient';

export function extractNewsArticleSlug(pathname: string): string | null {
  const normalized = normalizeRoutePath(pathname);
  if (!normalized.startsWith('/noticias/')) return null;
  const rawSlug = normalized.slice('/noticias/'.length).split('/')[0];
  if (!rawSlug) return null;
  try {
    const decoded = decodeURIComponent(rawSlug).trim();
    return getPublishedArticleBySlug(decoded)?.id ?? null;
  } catch {
    return getPublishedArticleBySlug(rawSlug)?.id ?? null;
  }
}

export interface ResolvedRouteState {
  tab: NavigationTab;
  articleSlug: string | null;
  replacePath: string | null;
}

export function resolveInitialOrPopStateRoute(
  pathname: string,
  hashValue: string = ''
): ResolvedRouteState {
  const path = normalizeRoutePath(pathname);

  const matchedArticleSlug = extractNewsArticleSlug(path);
  if (matchedArticleSlug) {
    return {
      tab: 'noticias',
      articleSlug: matchedArticleSlug,
      replacePath: null,
    };
  }

  if (ROUTE_TAB_MAP[path]) {
    return {
      tab: ROUTE_TAB_MAP[path],
      articleSlug: null,
      replacePath: LEGACY_ROUTE_REDIRECTS[path] ?? null,
    };
  }

  const cleanHash = hashValue ? normalizeRoutePath('/' + hashValue.replace(/^#/, '')) : '';
  if (cleanHash && ROUTE_TAB_MAP[cleanHash]) {
    return {
      tab: ROUTE_TAB_MAP[cleanHash],
      articleSlug: null,
      replacePath: LEGACY_ROUTE_REDIRECTS[cleanHash] ?? TAB_ROUTE_MAP[ROUTE_TAB_MAP[cleanHash]] ?? '/',
    };
  }

  // Fallback para qualquer rota desconhecida ou inexistente (path="*"): redireciona para "/"
  return {
    tab: 'dashboard',
    articleSlug: null,
    replacePath: path !== '/' ? '/' : null,
  };
}

export interface PortfolioPosition {
  id: string;
  symbol: string;
  name: string;
  assetType: 'stock_br' | 'stock_us' | 'crypto' | 'forex';
  quantity: number;
  averageBuyPrice: number;
  currency: string;
  purchaseDate: string;
}

export type NavigationTab =
  | 'dashboard'
  | 'mercados'
  | 'carteiras'
  | 'guia_cambio'
  | 'politica_monetaria'
  | 'renda_fixa'
  | 'noticias'
  | 'corretoras'
  | 'graficos'
  | 'ferramentas'
  | 'academy'
  | 'sobre'
  | 'termos'
  | 'privacidade'
  | 'cookies'
  | 'disclaimer';

export const TAB_ROUTE_MAP: Record<NavigationTab, string> = {
  dashboard: '/',
  mercados: '/mercados',
  carteiras: '/carteiras',
  guia_cambio: '/guia-cambio-remessas',
  politica_monetaria: '/politica-monetaria-juros',
  renda_fixa: '/renda-fixa-derivativos',
  noticias: '/noticias',
  corretoras: '/corretoras',
  graficos: '/graficos',
  ferramentas: '/ferramentas',
  academy: '/academy',
  sobre: '/sobre',
  termos: '/termos-de-uso',
  privacidade: '/politica-de-privacidade',
  cookies: '/politica-de-cookies',
  disclaimer: '/disclaimer',
};

export const LEGACY_ROUTE_REDIRECTS: Record<string, string> = {
  '/day-trade': '/guia-cambio-remessas',
  '/daytrade': '/guia-cambio-remessas',
  '/fluxo-tape-reading': '/politica-monetaria-juros',
  '/tape-reading': '/politica-monetaria-juros',
};

export const ROUTE_TAB_MAP: Record<string, NavigationTab> = {
  '/': 'dashboard',
  '/mercados': 'mercados',
  '/carteiras': 'carteiras',
  '/guia-cambio-remessas': 'guia_cambio',
  '/politica-monetaria-juros': 'politica_monetaria',
  '/day-trade': 'guia_cambio',
  '/daytrade': 'guia_cambio',
  '/fluxo-tape-reading': 'politica_monetaria',
  '/tape-reading': 'politica_monetaria',
  '/renda-fixa-derivativos': 'renda_fixa',
  '/renda-fixa': 'renda_fixa',
  '/noticias': 'noticias',
  '/corretoras': 'corretoras',
  '/graficos': 'graficos',
  '/ferramentas': 'ferramentas',
  '/academy': 'academy',
  '/sobre': 'sobre',
  '/termos-de-uso': 'termos',
  '/termos': 'termos',
  '/politica-de-privacidade': 'privacidade',
  '/privacidade': 'privacidade',
  '/politica-de-cookies': 'cookies',
  '/cookies': 'cookies',
  '/disclaimer': 'disclaimer',
  '/aviso-legal': 'disclaimer',
};

export type ThemeMode = 'dark' | 'light';

export type MarketCategoryFilter =
  | 'all'
  | 'stocks_br'
  | 'stocks_us'
  | 'stocks_eu'
  | 'stocks_asia'
  | 'indices'
  | 'forex'
  | 'crypto'
  | 'commodities';

interface MarketContextType {
  assets: MarketAsset[];
  universalRates: UniversalRates;
  news: NewsItem[];
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  activeArticleSlug: string | null;
  openArticle: (slug: string) => void;
  selectedMarketCategory: MarketCategoryFilter;
  setSelectedMarketCategory: (category: MarketCategoryFilter) => void;
  selectedAcademyTarget: { courseId: string; moduleIndex?: number } | null;
  setSelectedAcademyTarget: (target: { courseId: string; moduleIndex?: number } | null) => void;
  openAcademyCourse: (courseId: string, moduleIndex?: number) => void;
  selectedAsset: MarketAsset | null;
  setSelectedAsset: (asset: MarketAsset | null) => void;
  openAssetDetail: (symbolOrId: string) => void;
  portfolio: PortfolioPosition[];
  addPortfolioPosition: (position: Omit<PortfolioPosition, 'id'>) => void;
  removePortfolioPosition: (id: string) => void;
  finnhubKey: string;
  updateFinnhubKey: (key: string) => void;
  isLiveUpdating: boolean;
  isSyncing: boolean;
  syncStatus: 'syncing' | 'live' | 'offline';
  lastUpdated: Date | null;
  refreshData: () => Promise<void>;
  displayCurrency: 'BRL' | 'EUR' | 'USD';
  setDisplayCurrency: (currency: 'BRL' | 'EUR' | 'USD') => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  apiSourceSummary: string;
  riskAppetite: MarketSentimentResult;
  editorialPautaItems: EditorialPautaItem[];
  editorialDrafts: EditorialPautaItem[];
  publishedDynamicInsights: DailyInsightItem[];
  publishedDynamicNews: NewsEditorialArticle[];
  allPublishedDynamicArticles: PublishedNewsArticle[];
  lastPautaDate: string | null;
  isGeneratingPauta: boolean;
  pautaStatusMessage: string | null;
  findPublishedArticle: (slug: string | null | undefined) => PublishedNewsArticle | null;
  generateDailyPauta: (force?: boolean) => Promise<void>;
  createManualDraft: (input: {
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
  }) => Promise<void>;
  saveEditorialDraft: (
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
  ) => Promise<void>;
  publishEditorialDraft: (
    id: string,
    targets?: { publishToInsights?: boolean; publishToNews?: boolean }
  ) => Promise<void>;
  unpublishEditorialDraft: (id: string) => Promise<void>;
  discardEditorialDraft: (id: string) => Promise<void>;
}

const MarketContext = createContext<MarketContextType | undefined>(undefined);

const PORTFOLIO_STORAGE_KEY = 'dinheuro_user_portfolio_v2';
const RATES_STORAGE_KEY = 'dinheuro_universal_rates';
const LAST_SYNCED_STORAGE_KEY = 'dinheuro_last_synced_at';

// A carteira inicia 100% zerada para que o usuário monte e gerencie suas próprias posições
const INITIAL_DEMO_PORTFOLIO: PortfolioPosition[] = [];

export const MarketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [assets, setAssets] = useState<MarketAsset[]>(() => {
    if (typeof window === 'undefined') return INITIAL_ASSETS;
    try {
      const cached = localStorage.getItem('dinheuro_live_assets_cache');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.some((a) => a.price > 0)) {
          // Sanitização ativa: normaliza decimais, volume de FX e garante Mín <= Preço <= Máx sem valores estáticos
          return parsed.map((item: MarketAsset) => {
            const safePrice = typeof item.price === 'number' && Number.isFinite(item.price) && item.price > 0 ? item.price : 0;
            const dec = getAssetPriceDecimals(safePrice, item.currency, item.category);
            const bounds = normalizePriceBounds(safePrice, item.high24h, item.low24h, dec);
            return {
              ...item,
              price: bounds.price > 0 ? bounds.price : safePrice,
              high24h: bounds.high > 0 ? bounds.high : safePrice,
              low24h: bounds.low > 0 ? bounds.low : safePrice,
              changeValue: roundToDecimals(item.changeValue || 0, dec),
              change24h: roundToDecimals(item.change24h || 0, 2),
              volume: item.category === 'forex' ? '--' : (item.volume && item.volume !== 'N/A' ? item.volume : '--'),
            };
          });
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_ASSETS;
  });
  const [universalRates, setUniversalRates] = useState<UniversalRates>(() => {
    if (typeof window === 'undefined') return { USD: 1.0 };
    try {
      const cached = localStorage.getItem(RATES_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed.BRL === 'number' && Number.isFinite(parsed.BRL) && parsed.BRL > 0) {
          return { USD: 1.0, ...parsed };
        }
      }
    } catch {
      // fallback
    }
    return { USD: 1.0 };
  });
  const [news, setNews] = useState<NewsItem[]>(INITIAL_NEWS);
  // Active Tab & Article Slug State with URL routing support (unknown routes resolve to "/")
  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined') {
      return { tab: 'dashboard' as NavigationTab, articleSlug: null, replacePath: null };
    }
    return resolveInitialOrPopStateRoute(window.location.pathname, window.location.hash);
  }, []);

  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(initialRoute.articleSlug);
  const [activeTab, setActiveTabState] = useState<NavigationTab>(initialRoute.tab);

  const [selectedMarketCategory, setSelectedMarketCategoryState] = useState<MarketCategoryFilter>('all');
  const setSelectedMarketCategory = useCallback((category: MarketCategoryFilter) => {
    setSelectedMarketCategoryState(category);
    trackAnalyticsEvent('filter_market_category', { category });
  }, []);
  const [selectedAcademyTarget, setSelectedAcademyTarget] = useState<{ courseId: string; moduleIndex?: number } | null>(null);
  const [selectedAsset, setSelectedAssetState] = useState<MarketAsset | null>(null);
  const setSelectedAsset = useCallback((asset: MarketAsset | null) => {
    setSelectedAssetState(asset);
    if (asset) {
      trackAnalyticsEvent('view_asset', {
        asset_symbol: asset.symbol,
        asset_category: asset.category,
        asset_currency: asset.currency,
      });
    }
  }, []);
  const [finnhubKey, setFinnhubKey] = useState<string>(getStoredFinnhubKey());
  const [isLiveUpdating, setIsLiveUpdating] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(true);
  const [syncStatus, setSyncStatus] = useState<'syncing' | 'live' | 'offline'>('syncing');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const savedTs = localStorage.getItem(LAST_SYNCED_STORAGE_KEY);
      const cachedAssets = localStorage.getItem('dinheuro_live_assets_cache');
      if (savedTs && cachedAssets) {
        const parsedAssets = JSON.parse(cachedAssets);
        const parsedDate = new Date(savedTs);
        if (
          Array.isArray(parsedAssets) &&
          parsedAssets.some((a) => a.price > 0) &&
          !Number.isNaN(parsedDate.getTime())
        ) {
          return parsedDate;
        }
      }
    } catch {
      // ignore
    }
    return null;
  });
  const [displayCurrency, setDisplayCurrencyState] = useState<'BRL' | 'EUR' | 'USD'>('BRL');
  const setDisplayCurrency = useCallback((currency: 'BRL' | 'EUR' | 'USD') => {
    setDisplayCurrencyState(currency);
    trackAnalyticsEvent('change_display_currency', { currency });
  }, []);
  const [apiSourceSummary, setApiSourceSummary] = useState<string>('Bolsas Mundiais • Câmbio Interbancário • Criptoativos Globais');

  const [editorialPautaItems, setEditorialPautaItems] = useState<EditorialPautaItem[]>(
    DAILY_EDITORIAL_SEED_BATCH
  );
  const [lastPautaDate, setLastPautaDate] = useState<string | null>(INITIAL_PAUTA_DATE);
  const [pautaLoaded, setPautaLoaded] = useState<boolean>(false);
  const [isGeneratingPauta, setIsGeneratingPauta] = useState<boolean>(false);
  const [pautaStatusMessage, setPautaStatusMessage] = useState<string | null>(null);

  const assetsRef = useRef<MarketAsset[]>(assets);
  useEffect(() => {
    assetsRef.current = assets;
  }, [assets]);

  // Theme State: Light is the mandatory opening theme; Dark mode activates only on manual header toggle
  const [theme, setThemeState] = useState<ThemeMode>('light');

  const setTheme = useCallback((newTheme: ThemeMode) => {
    setThemeState(newTheme);
    trackAnalyticsEvent('change_theme', { theme: newTheme });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      trackAnalyticsEvent('change_theme', { theme: next });
      return next;
    });
  }, []);

  // Sync theme with HTML document element and meta theme-color
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    root.style.backgroundColor = theme === 'dark' ? '#0B1320' : '#F8FAFC';
    root.style.color = theme === 'dark' ? '#F8FAFC' : '#0F172A';

    // Update meta theme-color for mobile chrome / safari address bar
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0B1320' : '#F8FAFC');
    }
  }, [theme]);

  // Load portfolio from localStorage
  const [portfolio, setPortfolio] = useState<PortfolioPosition[]>(() => {
    if (typeof window === 'undefined') return INITIAL_DEMO_PORTFOLIO;
    try {
      const saved = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_DEMO_PORTFOLIO;
  });

  // Save portfolio
  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // ignore
    }
  }, [portfolio]);

  // Load daily editorial pauta drafts and published items
  useEffect(() => {
    let active = true;
    fetchEditorialPauta()
      .then((state) => {
        if (!active) return;
        setEditorialPautaItems(state.items);
        setLastPautaDate(state.lastGeneratedDate);
        setPautaLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setPautaLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const editorialDrafts = useMemo(
    () => editorialPautaItems.filter((item) => item.status === 'draft'),
    [editorialPautaItems]
  );

  const publishedDynamicInsights = useMemo<DailyInsightItem[]>(
    () =>
      editorialPautaItems
        .filter((item) => item.status === 'published' && item.publishToInsights)
        .map((item) => ({
          id: item.id,
          isoDate: item.isoDate,
          translations: item.translations,
        })),
    [editorialPautaItems]
  );

  const publishedDynamicNews = useMemo<NewsEditorialArticle[]>(
    () =>
      editorialPautaItems
        .filter((item) => item.status === 'published' && item.publishToNews)
        .map((item) => ({
          id: item.id,
          isoDate: item.isoDate,
          categories: item.categories,
          translations: item.translations,
        })),
    [editorialPautaItems]
  );

  const allPublishedDynamicArticles = useMemo<PublishedNewsArticle[]>(
    () =>
      editorialPautaItems
        .filter((item) => item.status === 'published')
        .map((item) => ({
          id: item.id,
          isoDate: item.isoDate,
          categories: item.categories,
          translations: item.translations,
        })),
    [editorialPautaItems]
  );

  const findPublishedArticle = useCallback(
    (slug: string | null | undefined): PublishedNewsArticle | null => {
      if (!slug) return null;
      const clean = slug.trim().toLowerCase();
      if (!clean) return null;
      const dynamicMatch = allPublishedDynamicArticles.find(
        (item) => item.id.toLowerCase() === clean
      );
      if (dynamicMatch) return dynamicMatch;
      return getPublishedArticleBySlug(clean);
    },
    [allPublishedDynamicArticles]
  );

  // If user opened /noticias/<dynamic-published-slug> directly, restore it once pauta finishes loading
  useEffect(() => {
    if (!pautaLoaded || typeof window === 'undefined') return;
    const path = normalizeRoutePath(window.location.pathname);
    if (!path.startsWith('/noticias/')) return;
    const rawSlug = path.slice('/noticias/'.length).split('/')[0];
    if (!rawSlug) return;
    const matchedDynamic = allPublishedDynamicArticles.find(
      (item) => item.id.toLowerCase() === decodeURIComponent(rawSlug).trim().toLowerCase()
    );
    if (matchedDynamic && activeArticleSlug !== matchedDynamic.id) {
      setActiveTabState('noticias');
      setActiveArticleSlug(matchedDynamic.id);
    }
  }, [pautaLoaded, allPublishedDynamicArticles, activeArticleSlug]);

  // Dynamically synchronize <link rel="canonical"> in <head> and redirect legacy/unknown paths to "/" immediately
  useEffect(() => {
    const routePath =
      activeTab === 'noticias' && activeArticleSlug
        ? `/noticias/${activeArticleSlug}`
        : TAB_ROUTE_MAP[activeTab] || '/';
    syncCanonicalLink(routePath);
    if (typeof window !== 'undefined') {
      const currentPath = normalizeRoutePath(window.location.pathname);
      if (!pautaLoaded && currentPath.startsWith('/noticias/')) {
        return;
      }
      if (
        currentPath.startsWith('/noticias/') &&
        findPublishedArticle(currentPath.slice('/noticias/'.length).split('/')[0])
      ) {
        return;
      }
      const resolved = resolveInitialOrPopStateRoute(window.location.pathname, window.location.hash);
      if (resolved.replacePath && window.location.pathname !== resolved.replacePath) {
        try {
          window.history.replaceState(null, '', resolved.replacePath);
        } catch {
          // ignore in restricted environments
        }
      }
    }
  }, [activeTab, activeArticleSlug, pautaLoaded, findPublishedArticle]);

  // Listen to popstate for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = normalizeRoutePath(window.location.pathname);
      if (path.startsWith('/noticias/')) {
        const rawSlug = path.slice('/noticias/'.length).split('/')[0];
        const dynamicMatch = findPublishedArticle(rawSlug);
        if (dynamicMatch) {
          setActiveTabState('noticias');
          setActiveArticleSlug(dynamicMatch.id);
          return;
        }
      }
      const resolved = resolveInitialOrPopStateRoute(window.location.pathname, window.location.hash);
      if (resolved.replacePath && window.location.pathname !== resolved.replacePath) {
        try {
          window.history.replaceState(null, '', resolved.replacePath);
        } catch {
          // ignore
        }
      }
      setActiveTabState(resolved.tab);
      setActiveArticleSlug(resolved.articleSlug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [findPublishedArticle]);

  const setActiveTab = useCallback((tab: NavigationTab) => {
    setActiveArticleSlug(null);
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      const targetRoute = TAB_ROUTE_MAP[tab] || '/';
      if (normalizeRoutePath(window.location.pathname) !== targetRoute || window.location.pathname !== targetRoute) {
        try {
          window.history.pushState(null, '', targetRoute);
        } catch {
          // ignore in environments with restricted history
        }
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openArticle = useCallback(
    (slug: string) => {
      const matched = findPublishedArticle(slug);
      const resolvedSlug = matched?.id ?? slug.trim();
      if (!resolvedSlug) return;
      setActiveTabState('noticias');
      setActiveArticleSlug(resolvedSlug);
      trackAnalyticsEvent('select_content', {
        content_type: 'article',
        item_id: resolvedSlug,
      });
      if (typeof window !== 'undefined') {
        const targetRoute = `/noticias/${resolvedSlug}`;
        if (normalizeRoutePath(window.location.pathname) !== targetRoute || window.location.pathname !== targetRoute) {
          try {
            window.history.pushState(null, '', targetRoute);
          } catch {
            // ignore in environments with restricted history
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [findPublishedArticle]
  );

  const generateDailyPauta = useCallback(async (force: boolean = true) => {
    setIsGeneratingPauta(true);
    setPautaStatusMessage(null);
    try {
      const res = await generateDailyPautaBatch(force);
      setEditorialPautaItems(res.state.items);
      setLastPautaDate(res.state.lastGeneratedDate);
      if (res.message) {
        setPautaStatusMessage(res.message);
      }
    } finally {
      setIsGeneratingPauta(false);
    }
  }, []);

  const createManualDraft = useCallback(
    async (input: {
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
    }) => {
      const next = await createManualPautaDraft(input);
      setEditorialPautaItems(next.items);
      setLastPautaDate(next.lastGeneratedDate);
      setPautaStatusMessage('Novo rascunho criado e aguardando revisão.');
    },
    []
  );

  const saveEditorialDraft = useCallback(
    async (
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
    ) => {
      const next = await updatePautaDraft(id, patch);
      setEditorialPautaItems(next.items);
      setPautaStatusMessage('Alterações do rascunho salvas.');
    },
    []
  );

  const publishEditorialDraft = useCallback(
    async (id: string, targets?: { publishToInsights?: boolean; publishToNews?: boolean }) => {
      const next = await publishPautaItem(id, targets);
      setEditorialPautaItems(next.items);
      setPautaStatusMessage('Matéria publicada nos blocos selecionados.');
    },
    []
  );

  const unpublishEditorialDraft = useCallback(async (id: string) => {
    const next = await unpublishPautaItem(id);
    setEditorialPautaItems(next.items);
    setPautaStatusMessage('Matéria movida novamente para rascunho.');
  }, []);

  const discardEditorialDraft = useCallback(async (id: string) => {
    const next = await deletePautaItem(id);
    setEditorialPautaItems(next.items);
    setPautaStatusMessage('Item removido da pauta editorial.');
  }, []);

  const openAcademyCourse = useCallback(
    (courseId: string, moduleIndex: number = 0) => {
      setSelectedAcademyTarget({ courseId, moduleIndex });
      trackAnalyticsEvent('open_academy_course', {
        course_id: courseId,
        module_index: moduleIndex,
      });
      setActiveTab('academy');
    },
    [setActiveTab]
  );

  const openAssetDetail = useCallback((symbolOrId: string) => {
    const match = assets.find(
      (a) => a.id.toLowerCase() === symbolOrId.toLowerCase() || a.symbol.toLowerCase() === symbolOrId.toLowerCase()
    );
    if (match) {
      setSelectedAsset(match);
    }
  }, [assets, setSelectedAsset]);

  const addPortfolioPosition = useCallback((position: Omit<PortfolioPosition, 'id'>) => {
    const newPos: PortfolioPosition = {
      ...position,
      id: `pos_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    };
    setPortfolio((prev) => [newPos, ...prev]);
    trackAnalyticsEvent('portfolio_add_position', {
      asset_symbol: position.symbol,
      asset_type: position.assetType,
      currency: position.currency,
    });
  }, []);

  const removePortfolioPosition = useCallback((id: string) => {
    setPortfolio((prev) => prev.filter((p) => p.id !== id));
    trackAnalyticsEvent('portfolio_remove_position', { position_id: id });
  }, []);

  const updateFinnhubKey = useCallback((key: string) => {
    setFinnhubKey(key);
    setStoredFinnhubKey(key);
  }, []);

  // Fetch live market data across configured multi-source feeds
  const refreshData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const snapshot = await fetchCompleteLiveMarketData(assetsRef.current);
      if (snapshot.rates && Object.keys(snapshot.rates).length > 1) {
        setUniversalRates((prev) => {
          const next = { ...prev, ...snapshot.rates };
          if (typeof window !== 'undefined' && snapshot.hasLiveData) {
            try {
              localStorage.setItem(RATES_STORAGE_KEY, JSON.stringify(next));
            } catch {
              // ignore
            }
          }
          return next;
        });
      }
      if (snapshot.updatedAssets && snapshot.updatedAssets.length > 0) {
        setAssets(snapshot.updatedAssets);
      }
      if (snapshot.news && snapshot.news.length > 0) {
        setNews(snapshot.news);
      }
      if (snapshot.sourceSummary) {
        setApiSourceSummary(snapshot.sourceSummary);
      }
      if (snapshot.hasLiveData && snapshot.syncedAt) {
        const syncedDate = new Date(snapshot.syncedAt);
        if (!Number.isNaN(syncedDate.getTime())) {
          setLastUpdated(syncedDate);
          if (typeof window !== 'undefined') {
            try {
              localStorage.setItem(LAST_SYNCED_STORAGE_KEY, syncedDate.toISOString());
            } catch {
              // ignore
            }
          }
        }
        setSyncStatus('live');
      } else {
        setSyncStatus('offline');
      }
    } catch (err) {
      console.warn('[DinhEuro] Erro ao sincronizar mercado em tempo real:', err);
      setSyncStatus('offline');
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Periodic heartbeat every 10 seconds for active real-time market updates
  useEffect(() => {
    refreshData();
    if (!isLiveUpdating) return;

    const interval = setInterval(() => {
      refreshData();
    }, 10000);

    return () => clearInterval(interval);
  }, [refreshData, isLiveUpdating]);

  // Reactive Risk Appetite (0-100) calculated from weighted % variations of global assets in MarketContext
  const riskAppetite = useMemo(
    () => calculateMarketSentimentIndex(assets),
    [assets]
  );

  return (
    <MarketContext.Provider
      value={{
        assets,
        universalRates,
        news,
        activeTab,
        setActiveTab,
        activeArticleSlug,
        openArticle,
        selectedMarketCategory,
        setSelectedMarketCategory,
        selectedAcademyTarget,
        setSelectedAcademyTarget,
        openAcademyCourse,
        selectedAsset,
        setSelectedAsset,
        openAssetDetail,
        portfolio,
        addPortfolioPosition,
        removePortfolioPosition,
        finnhubKey,
        updateFinnhubKey,
        isLiveUpdating,
        isSyncing,
        syncStatus,
        lastUpdated,
        refreshData,
        displayCurrency,
        setDisplayCurrency,
        theme,
        toggleTheme,
        setTheme,
        apiSourceSummary,
        riskAppetite,
        editorialPautaItems,
        editorialDrafts,
        publishedDynamicInsights,
        publishedDynamicNews,
        allPublishedDynamicArticles,
        lastPautaDate,
        isGeneratingPauta,
        pautaStatusMessage,
        findPublishedArticle,
        generateDailyPauta,
        createManualDraft,
        saveEditorialDraft,
        publishEditorialDraft,
        unpublishEditorialDraft,
        discardEditorialDraft,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = (): MarketContextType => {
  const context = useContext(MarketContext);
  if (!context) {
    throw new Error('useMarket must be used within a MarketProvider');
  }
  return context;
};
