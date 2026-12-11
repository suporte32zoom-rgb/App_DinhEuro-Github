import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Newspaper,
  Clock,
  RefreshCw,
  BookOpen,
  ShieldCheck,
  FileText,
  Calendar,
  Globe2,
  SlidersHorizontal,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useI18n } from '../i18n/I18nContext';
import type { SupportedLanguage } from '../i18n/translations';
import { VIEWS_TRANSLATIONS } from '../i18n/viewsTranslations';
import { DAILY_INSIGHTS_UI_COPY } from '../data/dailyInsights';
import {
  NEWS_EDITORIAL_ARTICLES,
  type NewsEditorialArticle,
  type NewsEditorialCategory,
} from '../data/newsEditorialArticles';
import { toInsightSchemaInput } from '../components/DailyInsightsSidebar';
import { EditorialDraftReviewPanel } from '../components/EditorialDraftReviewPanel';
import { deriveArticleRegion, getLocalizedRegionName } from '../types/editorialPauta';
import {
  getInstitutionalDossiersSchemaInputs,
  syncEditorialArticlesSchema,
} from '../utils/seo';

interface GlobalMarketRow {
  region: string;
  driver: string;
  impact: string;
}

interface EditorialSynthesisItem {
  label: string;
  text: string;
}

const FEATURED_EDITORIAL_NOTE: Record<
  SupportedLanguage,
  {
    badge: string;
    dateLabel: string;
    title: string;
    subtitle: string;
    intro: string[];
    chartAlt: string;
    chartCaption: string;
    mapTitle: string;
    mapHeaders: [string, string, string];
    mapRows: GlobalMarketRow[];
    synthesisTitle: string;
    synthesisItems: EditorialSynthesisItem[];
    closingNote: string;
  }
> = {
  pt: {
    badge: 'Nota Editorial — Notícias e Macro • Por Redação DinhEuro',
    dateLabel: 'Atualizado em 08 de dezembro de 2026',
    title:
      'Panorama Global dos Mercados: Aperto monetário nos EUA e na Europa, tensão fiscal no Brasil e resiliência asiática marcam a semana',
    subtitle: 'Nota Editorial — Notícias e Macro | Por Redação DinhEuro',
    intro: [
      'O sistema financeiro internacional atravessa uma das semanas mais decisivas do encerramento de 2026, marcada por uma nítida divergência entre os principais blocos econômicos do planeta. Enquanto os bancos centrais das economias desenvolvidas preparam novas rodadas de aperto monetário para conter pressões inflacionárias persistentes, o mercado brasileiro digere os desdobramentos fiscais internos e as praças asiáticas buscam descolamento apoiadas na força da balança comercial chinesa.',
      'Para investidores, empresas de comércio exterior e usuários que acompanham as paridades cambiais no DinhEuro, compreender a interação entre esses quatro eixos é essencial para navegar a volatilidade deste fim de ano:',
    ],
    chartAlt:
      'Panorama Global dos Mercados — 08/12/2026 do DinhEuro comparando Brasil & Fiscal (Ibovespa 166.500 pts, Dólar R$ 5,78, Euro R$ 6,28), EUA & Fed (4,00%–4,25% a.a., Treasury 10Y > 5,01%), Europa & BCE (2,75% a.a., EUR/USD > 1,08) e Ásia & BoJ (China +US$ 90–100 bi/mês, BoJ alta 88%)',
    chartCaption:
      'Panorama Global dos Mercados — 08/12/2026 • Fontes: B3, Banco Central do Brasil, Federal Reserve, BCE, BoJ e Alfândegas da China',
    mapTitle: 'Mapa Global dos Quatro Mercados (08/12/2026)',
    mapHeaders: ['Bloco / Região', 'Vetor Principal da Semana', 'Reflexo nos Índices e no Câmbio'],
    mapRows: [
      {
        region: 'América Latina (Brasil)',
        driver:
          'Digestão da 2ª etapa do ajuste fiscal (teto de gastos de 1,8% e elevação da CSLL dos bancos para 25%) às vésperas do Copom.',
        impact:
          'Ibovespa recua 1,41% (166.500 pts) na 6ª queda seguida; Dólar sobe a R$ 5,78 e Euro encosta em R$ 6,28.',
      },
      {
        region: 'Estados Unidos',
        driver:
          'Abertura da última reunião do Federal Reserve de 2026, com consenso de alta de 0,25 p.p. para a faixa de 4,00%–4,25% a.a.',
        impact:
          'Rendimento do Treasury de 10 anos supera 5,01% a.a. e Índice Dólar (DXY) opera firme em 104,88 pontos.',
      },
      {
        region: 'Europa (Zona do Euro)',
        driver:
          'Aposta de 98% para nova alta de juros pelo Banco Central Europeu (BCE) em 17/12 (de 2,50% para 2,75% a.a.) diante de inflação de 4,0%.',
        impact:
          'Euro/Dólar (EUR/USD) ganha suporte acima de 1,08 e fortalece a moeda única frente às divisas emergentes.',
      },
      {
        region: 'Ásia-Pacífico',
        driver:
          'Resiliência das exportações da China (superávit mensal de US$ 90–100 bi) e aposta de 88% para alta de juros pelo Banco do Japão em 18/12.',
        impact:
          'Bolsas de Tóquio, Xangai, Hong Kong e Seul fecham em alta, descolando da realização no setor de IA em Wall Street.',
      },
    ],
    synthesisTitle: 'Síntese Editorial DinhEuro: o que conecta os quatro mercados?',
    synthesisItems: [
      {
        label: 'O retorno do diferencial de juros como motor do câmbio',
        text: 'Com o Federal Reserve prestes a elevar os juros amanhã (9) e o Banco Central Europeu e o Banco do Japão sinalizando aperto na próxima semana (dias 17 e 18), o custo global do capital entra em 2027 em patamar mais elevado. Esse movimento reduz o apetite por risco em mercados emergentes e cria um piso estrutural mais alto para o Dólar e o Euro frente ao Real.',
      },
      {
        label: 'Prêmio de risco fiscal no Brasil',
        text: 'No front doméstico, a recepção cautelosa ao ritmo de contenção de despesas do novo pacote fiscal e o impacto tributário sobre o setor bancário amplificam a sensibilidade dos ativos brasileiros, exigindo atenção redobrada à decisão do Copom nesta quarta-feira.',
      },
      {
        label: 'O contrapeso comercial da Ásia',
        text: 'O desempenho positivo das praças asiáticas e o robusto superávit comercial chinês atuam como importante amortecedor para as commodities globais, sustentando o fluxo comercial do Brasil com a Ásia e a União Europeia no médio prazo.',
      },
    ],
    closingNote:
      'Acompanhe abaixo as análises detalhadas, indicadores em tempo real e coberturas completas de cada região preparadas pela Redação DinhEuro.',
  },
  en: {
    badge: 'Editorial Note — News & Macro • By DinhEuro Editorial',
    dateLabel: 'Updated December 08, 2026',
    title:
      'Global Markets Panorama: Monetary Tightening in the US and Europe, Fiscal Tension in Brazil, and Asian Resilience Shape the Week',
    subtitle: 'Editorial Note — News & Macro | By DinhEuro Editorial',
    intro: [
      'The international financial system is navigating one of the most decisive weeks at the close of 2026, marked by a sharp divergence across the world’s major economic blocs. While developed-market central banks prepare fresh monetary tightening rounds to tame sticky inflation, Brazilian markets digest domestic fiscal measures and Asian trading floors decouple on the strength of China’s trade balance.',
      'For investors, foreign-trade companies, and DinhEuro users tracking exchange-rate parities, understanding how these four axes interact is essential for navigating year-end volatility:',
    ],
    chartAlt:
      'DinhEuro Global Markets Panorama — Dec 08, 2026 comparing Brazil & Fiscal (Ibovespa 166,500 pts, Dollar R$ 5.78, Euro R$ 6.28), US & Fed (4.00%–4.25% p.a., 10Y Treasury > 5.01%), Europe & ECB (2.75% p.a., EUR/USD > 1.08), and Asia & BoJ (China +US$ 90–100bn/mo, BoJ hike odds 88%)',
    chartCaption:
      'Global Markets Panorama — Dec 08, 2026 • Sources: B3, Central Bank of Brazil, Federal Reserve, ECB, BoJ, and China Customs',
    mapTitle: 'Global Map of the Four Markets (Dec 08, 2026)',
    mapHeaders: ['Bloc / Region', 'Key Weekly Driver', 'Impact on Indices and FX'],
    mapRows: [
      {
        region: 'Latin America (Brazil)',
        driver:
          'Digestion of stage 2 of the fiscal adjustment (1.8% spending cap and bank CSLL tax hike to 25%) on the eve of Copom.',
        impact:
          'Ibovespa drops 1.41% (166,500 pts) in its 6th straight loss; Dollar climbs to R$ 5.78 and Euro nears R$ 6.28.',
      },
      {
        region: 'United States',
        driver:
          'Opening of the Federal Reserve’s final 2026 meeting, with consensus expecting a 25 bps hike to 4.00%–4.25% p.a.',
        impact:
          '10-year Treasury yield tops 5.01% p.a. and the US Dollar Index (DXY) holds firm at 104.88 points.',
      },
      {
        region: 'Europe (Eurozone)',
        driver:
          '98% market odds for another ECB rate hike on Dec 17 (from 2.50% to 2.75% p.a.) amid 4.0% inflation.',
        impact:
          'EUR/USD gains support above 1.08, strengthening the single currency against emerging-market peers.',
      },
      {
        region: 'Asia-Pacific',
        driver:
          'Resilient Chinese exports (monthly surplus of US$ 90–100bn) and 88% odds of a Bank of Japan hike on Dec 18.',
        impact:
          'Tokyo, Shanghai, Hong Kong, and Seoul equities close higher, decoupling from US AI profit-taking.',
      },
    ],
    synthesisTitle: 'DinhEuro Editorial Synthesis: What Connects the Four Markets?',
    synthesisItems: [
      {
        label: 'Interest-rate differentials return as the main FX engine',
        text: 'With the Federal Reserve poised to hike tomorrow (Dec 9) and both the ECB and Bank of Japan signaling tightening next week (Dec 17 and 18), the global cost of capital enters 2027 at a higher baseline. This dampens risk appetite in emerging markets and establishes a firmer structural floor for the Dollar and Euro against the Real.',
      },
      {
        label: 'Brazil’s fiscal risk premium',
        text: 'Domestically, cautious reception to the new fiscal package’s expenditure cap and higher bank taxation amplifies asset sensitivity, placing heightened focus on Wednesday’s Copom rate decision.',
      },
      {
        label: 'Asia’s trade counterweight',
        text: 'Positive momentum across Asian exchanges and China’s hefty trade surplus act as a vital cushion for global commodities, supporting Brazil’s medium-term trade flows with Asia and the European Union.',
      },
    ],
    closingNote:
      'Follow the detailed analyses, live indicators, and full regional coverage prepared by DinhEuro Editorial below.',
  },
  es: {
    badge: 'Nota Editorial — Noticias y Macro • Por Redacción DinhEuro',
    dateLabel: 'Actualizado el 08 de diciembre de 2026',
    title:
      'Panorama Global de los Mercados: Ajuste monetario en EE. UU. y Europa, tensión fiscal en Brasil y resiliencia asiática marcan la semana',
    subtitle: 'Nota Editorial — Noticias y Macro | Por Redacción DinhEuro',
    intro: [
      'El sistema financiero internacional atraviesa una de las semanas más decisivas del cierre de 2026, marcada por una clara divergencia entre los principales bloques económicos del planeta. Mientras los bancos centrales de las economías desarrolladas preparan nuevas rondas de endurecimiento monetario para contener presiones inflacionarias persistentes, el mercado brasileño asimila los efectos fiscales internos y las plazas asiáticas se desacoplan apoyadas en la solidez de la balanza comercial china.',
      'Para inversores, empresas de comercio exterior y usuarios que siguen las paridades cambiarias en DinhEuro, comprender la interacción entre estos cuatro ejes resulta clave para navegar la volatilidad de fin de año:',
    ],
    chartAlt:
      'Panorama Global de los Mercados — 08/12/2026 de DinhEuro comparando Brasil y Fiscal (Ibovespa 166.500 pts, Dólar R$ 5,78, Euro R$ 6,28), EE. UU. y Fed (4,00%–4,25% anual, Treasury 10A > 5,01%), Europa y BCE (2,75% anual, EUR/USD > 1,08) y Asia y BoJ (China +US$ 90–100 mil mill./mes, BoJ alza 88%)',
    chartCaption:
      'Panorama Global de los Mercados — 08/12/2026 • Fuentes: B3, Banco Central de Brasil, Reserva Federal, BCE, BoJ y Aduanas de China',
    mapTitle: 'Mapa Global de los Cuatro Mercados (08/12/2026)',
    mapHeaders: ['Bloque / Región', 'Vector Principal de la Semana', 'Reflejo en Índices y Tipo de Cambio'],
    mapRows: [
      {
        region: 'América Latina (Brasil)',
        driver:
          'Asimilación de la 2ª etapa del ajuste fiscal (techo de gasto del 1,8% y subida de CSLL bancaria al 25%) en la víspera del Copom.',
        impact:
          'Ibovespa retrocede 1,41% (166.500 pts) en su 6ª caída seguida; el Dólar sube a R$ 5,78 y el Euro roza R$ 6,28.',
      },
      {
        region: 'Estados Unidos',
        driver:
          'Apertura de la última reunión de la Reserva Federal de 2026, con consenso de alza de 0,25 p.p. hacia el rango de 4,00%–4,25% anual.',
        impact:
          'El rendimiento del Treasury a 10 años supera el 5,01% anual y el Índice Dólar (DXY) se mantiene firme en 104,88 puntos.',
      },
      {
        region: 'Europa (Zona del Euro)',
        driver:
          'Apuesta del 98% a una nueva subida de tasas del Banco Central Europeo (BCE) el 17/12 (del 2,50% al 2,75% anual) con inflación del 4,0%.',
        impact:
          'El par EUR/USD gana soporte por encima de 1,08 y fortalece la moneda única frente a divisas emergentes.',
      },
      {
        region: 'Asia-Pacífico',
        driver:
          'Resiliencia exportadora de China (superávit mensual de US$ 90–100 mil millones) y apuesta del 88% a un alza del Banco de Japón el 18/12.',
        impact:
          'Tokio, Shanghái, Hong Kong y Seúl cierran al alza, desacoplándose de la toma de beneficios en IA de Wall Street.',
      },
    ],
    synthesisTitle: 'Síntesis Editorial DinhEuro: ¿qué conecta a los cuatro mercados?',
    synthesisItems: [
      {
        label: 'El regreso del diferencial de tasas como motor cambiario',
        text: 'Con la Reserva Federal lista para subir tasas mañana (9) y el Banco Central Europeo y el Banco de Japón señalando ajustes la próxima semana (días 17 y 18), el costo global del capital entra en 2027 en un nivel más alto. Esto modera el apetito por riesgo en emergentes y eleva el piso estructural del Dólar y del Euro frente al Real.',
      },
      {
        label: 'Prima de riesgo fiscal en Brasil',
        text: 'En el frente doméstico, la lectura cautelosa sobre el ritmo de contención del gasto del nuevo paquete fiscal y la carga tributaria sobre la banca amplifican la sensibilidad de los activos brasileños antes de la decisión del Copom este miércoles.',
      },
      {
        label: 'El contrapeso comercial de Asia',
        text: 'El desempeño positivo de las plazas asiáticas y el robusto superávit comercial chino actúan como amortiguador clave para las materias primas globales, sosteniendo el comercio de Brasil con Asia y la Unión Europea a mediano plazo.',
      },
    ],
    closingNote:
      'Siga abajo los análisis detallados, indicadores en tiempo real y coberturas completas de cada región elaborados por la Redacción DinhEuro.',
  },
};

export const NewsView: React.FC = () => {
  const { refreshData, openArticle, publishedDynamicNews, editorialDrafts } = useMarket();
  const { lang } = useI18n();
  const tNews = VIEWS_TRANSLATIONS[lang].news;
  const insightsCopy = DAILY_INSIGHTS_UI_COPY[lang];
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [newsSearch, setNewsSearch] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showEditorialDesk, setShowEditorialDesk] = useState(false);

  const categories = [
    { id: 'all', label: tNews.allNews },
    { id: 'Macro & Câmbio', label: tNews.catMacroFx },
    { id: 'Macro & Bancos Centrais', label: tNews.catCentralBanks },
    { id: 'Política & Fiscal', label: tNews.catPolicyFiscal },
    { id: 'Mercados & B3', label: tNews.catMarketsB3 },
    { id: 'Infraestrutura Digital', label: tNews.catDigitalInfra },
  ];

  const allEditorialArticles = useMemo(() => {
    const merged: NewsEditorialArticle[] = [];
    const seen = new Set<string>();
    for (const item of [...publishedDynamicNews, ...NEWS_EDITORIAL_ARTICLES]) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      merged.push(item);
    }
    return merged;
  }, [publishedDynamicNews]);

  const filteredEditorialArticles = useMemo(() => {
    const searchLower = newsSearch.trim().toLowerCase();

    return allEditorialArticles.filter((item) => {
      const matchesCategory =
        filterCategory === 'all' ||
        item.categories.includes(filterCategory as NewsEditorialCategory);

      if (!matchesCategory) return false;
      if (!searchLower) return true;

      const loc = item.translations[lang] || item.translations.pt;
      const ptLoc = item.translations.pt;
      return (
        loc.title.toLowerCase().includes(searchLower) ||
        loc.summary.toLowerCase().includes(searchLower) ||
        loc.tag.toLowerCase().includes(searchLower) ||
        loc.source.toLowerCase().includes(searchLower) ||
        (loc.keywords || []).some((k) => k.toLowerCase().includes(searchLower)) ||
        ptLoc.title.toLowerCase().includes(searchLower) ||
        ptLoc.summary.toLowerCase().includes(searchLower)
      );
    });
  }, [allEditorialArticles, filterCategory, newsSearch, lang]);

  useEffect(() => {
    const editorialSchemas = filteredEditorialArticles.map((item) =>
      toInsightSchemaInput(item, lang, '/noticias/')
    );
    const dossierSchemas = getInstitutionalDossiersSchemaInputs(lang);
    syncEditorialArticlesSchema(lang, [...editorialSchemas, ...dossierSchemas], null);
  }, [filteredEditorialArticles, lang]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const featuredEditorialNote = FEATURED_EDITORIAL_NOTE[lang];

  const showFeaturedEditorialNote = useMemo(() => {
    const matchesCategory =
      filterCategory === 'all' ||
      filterCategory === 'Macro & Câmbio' ||
      filterCategory === 'Macro & Bancos Centrais' ||
      filterCategory === 'Política & Fiscal' ||
      filterCategory === 'Mercados & B3';
    if (!matchesCategory) return false;
    const searchLower = newsSearch.trim().toLowerCase();
    if (!searchLower) return true;
    const collectText = (note: (typeof FEATURED_EDITORIAL_NOTE)['pt']) => [
      note.title,
      note.subtitle,
      ...note.intro,
      note.dateLabel,
      note.mapTitle,
      ...note.mapRows.map((row) => `${row.region} ${row.driver} ${row.impact}`),
      note.synthesisTitle,
      ...note.synthesisItems.map((item) => `${item.label} ${item.text}`),
      note.closingNote,
    ];
    return (
      collectText(featuredEditorialNote).some((t) => t.toLowerCase().includes(searchLower)) ||
      collectText(FEATURED_EDITORIAL_NOTE.pt).some((t) => t.toLowerCase().includes(searchLower))
    );
  }, [filterCategory, newsSearch, featuredEditorialNote]);

  const totalCount = filteredEditorialArticles.length + (showFeaturedEditorialNote ? 1 : 0);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] dark:text-white tracking-tight flex items-center gap-2">
              <Newspaper className="w-6 h-6 text-[#003399] dark:text-emerald-400" />
              <span>{tNews.title}</span>
            </h1>
            <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#E3F7F2] dark:bg-emerald-500/15 border border-[#009B77]/35 dark:border-emerald-500/30 text-[#006B52] dark:text-emerald-400 font-bold uppercase tracking-wider">
              <FileText className="w-3 h-3" />
              {tNews.liveBadge}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mt-1.5 max-w-4xl leading-relaxed">
            {tNews.subtitle}
          </p>
        </div>

        {/* Action Bar (Editorial Desk Toggle + Search + Refresh) */}
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setShowEditorialDesk((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex-shrink-0 ${
              showEditorialDesk
                ? 'bg-[#003399] text-white border-[#003399] dark:bg-emerald-600 dark:border-emerald-500'
                : 'bg-[#FFFFFF] dark:bg-slate-900 border-[#CBD5E1] dark:border-slate-700/80 text-[#003399] dark:text-emerald-300 hover:border-[#003399]/60 dark:hover:border-emerald-500/60'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>
              {lang === 'en'
                ? 'Editorial Queue'
                : lang === 'es'
                ? 'Mesa Editorial'
                : 'Mesa Editorial · Pauta'}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-[#E3F7F2] dark:bg-emerald-500/20 text-[#006B52] dark:text-emerald-300 text-[10px] font-extrabold tabular-nums">
              {editorialDrafts.length}
            </span>
          </button>

          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569] dark:text-slate-400" />
            <input
              type="text"
              placeholder={tNews.searchPlaceholder}
              value={newsSearch}
              onChange={(e) => setNewsSearch(e.target.value)}
              className="w-full bg-[#FFFFFF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700/80 rounded-xl pl-9.5 pr-4 py-2 text-xs text-[#0F172A] dark:text-white placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:border-[#003399] dark:focus:border-emerald-500 transition"
            />
          </div>

          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700/80 hover:border-[#003399]/50 dark:hover:border-emerald-500/50 text-[#003399] dark:text-slate-300 hover:text-[#002266] dark:hover:text-white transition cursor-pointer flex-shrink-0"
            title={tNews.refreshTitle}
          >
            <RefreshCw className={`w-4 h-4 text-[#009B77] dark:text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {showEditorialDesk && (
        <EditorialDraftReviewPanel onClose={() => setShowEditorialDesk(false)} />
      )}

      {/* Category Pills (responsive, touch-friendly) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isSelected = filterCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              data-on-dark={isSelected ? 'true' : undefined}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex-shrink-0 select-none ${
                isSelected
                  ? 'bg-[#003399] text-white dark:bg-gradient-to-r dark:from-emerald-600 dark:to-teal-600 shadow-md'
                  : 'bg-[#FFFFFF] dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-[#475569] dark:text-slate-400 hover:text-[#003399] dark:hover:text-white hover:bg-[#E6EEFF] dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Feed Status Summary */}
      <div className="flex items-center justify-between text-xs text-[#475569] dark:text-slate-400 px-1">
        <span className="flex items-center gap-1.5">
          <span>
            {tNews.showingPrefix} <strong>{totalCount}</strong> {tNews.showingSuffix}
          </span>
        </span>
        {(newsSearch || filterCategory !== 'all') && (
          <button
            onClick={() => {
              setNewsSearch('');
              setFilterCategory('all');
            }}
            className="text-[#003399] dark:text-emerald-400 hover:underline cursor-pointer font-semibold"
          >
            {tNews.clearSearch}
          </button>
        )}
      </div>

      {/* Nota Editorial em Destaque (08/12/2026) no Topo da Lista */}
      {showFeaturedEditorialNote && (
        <article
          aria-labelledby="featured-editorial-note-title"
          className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#003399]/25 dark:border-emerald-500/30 p-5 sm:p-6 shadow-md dark:shadow-xl space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-[#E6EEFF] dark:bg-emerald-500/15 text-[#003399] dark:text-emerald-300 border border-[#003399]/20 dark:border-emerald-500/30">
              {featuredEditorialNote.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-[#009B77] dark:text-emerald-400" />
              <span>{featuredEditorialNote.dateLabel}</span>
            </span>
          </div>

          <div className="space-y-2">
            <h2
              id="featured-editorial-note-title"
              className="text-base sm:text-xl font-extrabold text-[#0F172A] dark:text-white leading-snug tracking-tight"
            >
              {featuredEditorialNote.title}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#003399] dark:text-emerald-300 leading-relaxed">
              {featuredEditorialNote.subtitle}
            </p>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
            {featuredEditorialNote.intro.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          {/* Mapa Global dos Quatro Mercados */}
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E2E8F0] dark:border-slate-800 bg-[#E6EEFF]/50 dark:bg-slate-900/90">
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                {featuredEditorialNote.mapTitle}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] dark:border-slate-800 text-[11px] uppercase tracking-wider text-[#475569] dark:text-slate-400 bg-[#FFFFFF] dark:bg-[#0d1627]">
                    <th className="py-2.5 px-4 font-bold">{featuredEditorialNote.mapHeaders[0]}</th>
                    <th className="py-2.5 px-4 font-bold">{featuredEditorialNote.mapHeaders[1]}</th>
                    <th className="py-2.5 px-4 font-bold">{featuredEditorialNote.mapHeaders[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
                  {featuredEditorialNote.mapRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#E6EEFF]/30 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-[#003399] dark:text-emerald-300 whitespace-nowrap align-top">
                        {row.region}
                      </td>
                      <td className="py-3 px-4 text-[#334155] dark:text-slate-300 leading-relaxed align-top">
                        {row.driver}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#0F172A] dark:text-slate-200 leading-relaxed align-top">
                        {row.impact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Síntese Editorial DinhEuro */}
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 p-4 sm:p-5 space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white border-b border-[#E2E8F0] dark:border-slate-800 pb-2">
              {featuredEditorialNote.synthesisTitle}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {featuredEditorialNote.synthesisItems.map((item, iIdx) => (
                <li key={iIdx} className="flex gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#009B77] dark:bg-emerald-400 shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] dark:text-white">{item.label}:</strong>{' '}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs font-medium text-[#475569] dark:text-slate-400 pt-2 border-t border-[#E2E8F0] dark:border-slate-800 italic">
            ({featuredEditorialNote.closingNote})
          </p>
        </article>
      )}

      {/* Original Text-Only Editorial Analyses Grid */}
      {filteredEditorialArticles.length > 0 || showFeaturedEditorialNote ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEditorialArticles.map((editorial) => {
            const loc = editorial.translations[lang] || editorial.translations.pt;
            const regionLabel = getLocalizedRegionName(
              deriveArticleRegion({ id: editorial.id, tag: loc.tag, title: loc.title }),
              lang
            );
            return (
              <article
                key={editorial.id}
                onClick={() => openArticle(editorial.id)}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 hover:border-[#003399]/40 dark:hover:border-emerald-500/40 p-5 sm:p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 group cursor-pointer"
              >
                <div className="space-y-3">
                  {/* Região, Tema e Tempo de leitura */}
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#E6EEFF] dark:bg-[#003399]/35 text-[#003399] dark:text-sky-300 border border-[#003399]/20 dark:border-sky-400/25 shrink-0">
                        <Globe2 className="w-3 h-3 shrink-0" />
                        {regionLabel}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#E3F7F2] dark:bg-emerald-500/10 text-[#006B52] dark:text-emerald-400 border border-[#009B77]/30 dark:border-emerald-500/25 truncate">
                        {loc.tag}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-[#475569] dark:text-slate-400 flex items-center gap-1 flex-shrink-0 tabular-nums">
                      <Clock className="w-3 h-3 text-[#D99B00] dark:text-amber-400" />
                      <span>{loc.readingTime || '5 min'}</span>
                    </span>
                  </div>

                  {/* Título editorial limpo */}
                  <h2 className="text-[15px] sm:text-base font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#003399] dark:group-hover:text-emerald-300 transition leading-snug">
                    {loc.title}
                  </h2>

                  {/* Linha fina / Resumo */}
                  <p className="text-xs sm:text-[13px] text-[#475569] dark:text-slate-400 leading-relaxed line-clamp-4">
                    {loc.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#1E293B] dark:text-slate-300 font-semibold truncate">
                    <span className="w-2 h-2 rounded-full bg-[#009B77] dark:bg-emerald-400 shrink-0"></span>
                    <span className="truncate" title={loc.dateAuthor}>
                      {loc.dateAuthor}
                    </span>
                  </div>

                  <a
                    href={`/noticias/${editorial.id}`}
                    data-on-dark="true"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      openArticle(editorial.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#003399] hover:bg-[#002266] dark:bg-gradient-to-r dark:from-emerald-600 dark:to-teal-600 dark:hover:from-emerald-500 dark:hover:to-teal-500 text-xs font-bold text-white shadow-sm transition active:scale-95 cursor-pointer flex-shrink-0"
                  >
                    <span>{insightsCopy.readMoreLabel}</span>
                    <BookOpen className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 p-8 text-center shadow-lg space-y-3">
          <p className="text-sm font-bold text-[#0F172A] dark:text-white">{tNews.emptyTitle}</p>
          <p className="text-xs text-[#475569] dark:text-slate-400 max-w-md mx-auto">
            {tNews.emptyDesc}
          </p>
          <button
            type="button"
            data-on-dark="true"
            onClick={() => {
              setNewsSearch('');
              setFilterCategory('all');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003399] hover:bg-[#002266] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-xs font-bold text-white transition cursor-pointer"
          >
            {tNews.clearSearch}
          </button>
        </div>
      )}

      {/* Critérios Editoriais e Fontes de Referência */}
      <section
        aria-labelledby="news-editorial-criteria-title"
        className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 shadow-xl space-y-5"
      >
        <div className="space-y-2 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006B52] dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>{tNews.editorialCriteria.eyebrow}</span>
          </div>
          <h2
            id="news-editorial-criteria-title"
            className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight"
          >
            {tNews.editorialCriteria.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed max-w-4xl">
            {tNews.editorialCriteria.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tNews.editorialCriteria.points.map((point, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-800 p-4 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                {point.title}
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                {point.body}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[#E6EEFF]/60 dark:bg-emerald-500/10 border border-[#003399]/20 dark:border-emerald-500/25 px-4 py-3 text-xs font-medium text-[#002266] dark:text-emerald-300">
          {tNews.editorialCriteria.disclaimer}
        </div>
      </section>
    </div>
  );
};
