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
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useI18n } from '../i18n/I18nContext';
import type { SupportedLanguage } from '../i18n/translations';
import { VIEWS_TRANSLATIONS } from '../i18n/viewsTranslations';
import { DAILY_INSIGHTS_UI_COPY } from '../data/dailyInsights';
import {
  NEWS_EDITORIAL_ARTICLES,
  type NewsEditorialCategory,
} from '../data/newsEditorialArticles';
import { toInsightSchemaInput } from '../components/DailyInsightsSidebar';
import {
  getInstitutionalDossiersSchemaInputs,
  syncEditorialArticlesSchema,
} from '../utils/seo';
interface EditorialNoteSection {
  heading: string;
  lead: string;
  items: Array<{ label: string; text: string }>;
}

const FEATURED_EDITORIAL_NOTE: Record<
  SupportedLanguage,
  {
    badge: string;
    dateLabel: string;
    title: string;
    subtitle: string;
    intro: string;
    chartAlt: string;
    chartCaption: string;
    sections: EditorialNoteSection[];
    closingNote: string;
  }
> = {
  pt: {
    badge: 'Nota Editorial • Conselho Editorial DinhEuro',
    dateLabel: 'Atualizado em 05 de dezembro de 2026',
    title: 'Nota Editorial — Notícias & Macro | DinhEuro',
    subtitle:
      'Compromisso com a precisão, transparência e independência na cobertura dos mercados globais e do câmbio.',
    intro:
      'A editoria de Notícias & Macro do DinhEuro tem como missão acompanhar, contextualizar e traduzir os principais movimentos da economia brasileira e internacional que impactam diretamente o câmbio, o poder de compra e o planejamento financeiro de pessoas físicas, viajantes e empresas.',
    chartAlt:
      'Panorama Macro e Mercados — Dezembro 2026 do DinhEuro destacando Euro Comercial em R$ 6,18, Taxa Selic (Focus BCB) em 13,75% ao ano, IPCA 2026 (Focus BCB) em 5,17% e PIB Global 2026 (OCDE) em +3,2%',
    chartCaption:
      'Panorama Macro e Mercados — Dezembro 2026 • Fontes: Banco Central do Brasil (Boletim Focus) e OCDE',
    sections: [
      {
        heading: 'O que move os mercados neste fechamento de 2026',
        lead: 'Nossa cobertura acompanha em tempo real os indicadores que definem a formação de preços no mercado financeiro e nas mesas de câmbio:',
        items: [
          {
            label: 'Cenário Doméstico e Política Monetária (Brasil)',
            text: 'Monitoramos semanalmente as projeções do Boletim Focus do Banco Central, que apontam o IPCA de 2026 em 5,17%, a taxa Selic em 13,75% ao ano e o crescimento do PIB em 1,70%, variáveis centrais para o diferencial de juros e para a cotação do Euro Comercial (operando na faixa de R$ 6,16 a R$ 6,18).',
          },
          {
            label: 'Economia Global e Juros Internacionais',
            text: 'Acompanhamos as decisões do Federal Reserve (EUA), do Banco Central Europeu (BCE) e os relatórios multilaterais, como a revisão da OCDE que elevou a projeção de crescimento do PIB global em 2026 para 3,2%, além dos indicadores antecedentes de atividade como o PMI/ISM de serviços nos Estados Unidos (55,8 pontos).',
          },
          {
            label: 'Comércio Exterior e Geopolítica',
            text: 'Cobrimos os desdobramentos das relações comerciais do Brasil com seus principais parceiros, incluindo os debates sobre a Tarifa Externa Comum (TEC) e os acordos bilaterais no Mercosul, bem como os fluxos institucionais em ativos digitais e mercados globais.',
          },
        ],
      },
      {
        heading: 'Diretrizes Editoriais e Fontes Oficiais',
        lead: 'Todo o conteúdo publicado nesta seção segue rigorosos critérios jornalísticos:',
        items: [
          {
            label: 'Fontes Primárias Verificadas',
            text: 'Nossas matérias e painéis de indicadores utilizam exclusivamente dados públicos e institucionais provenientes do Banco Central do Brasil (BCB), IBGE, OCDE, Federal Reserve, Instituto de Gestão de Fornecimento (ISM) e agências internacionais de notícias.',
          },
          {
            label: 'Caráter Informativo',
            text: 'As análises, cotações e comparativos (como a diferença entre Euro Comercial e Euro Turismo) têm finalidade estritamente jornalística e educacional, não constituindo recomendação de compra, venda ou alocação de ativos financeiros.',
          },
          {
            label: 'Atualização Contínua',
            text: 'Os valores de referência e boletins macroeconômicos são revisados periodicamente conforme o calendário oficial de divulgação dos órgãos emissores.',
          },
        ],
      },
    ],
    closingNote:
      'Dúvidas, sugestões de pauta ou correções podem ser encaminhadas diretamente à nossa redação pelos canais institucionais do DinhEuro.',
  },
  en: {
    badge: 'Editorial Note • DinhEuro Editorial Board',
    dateLabel: 'Updated December 05, 2026',
    title: 'Editorial Note — News & Macro | DinhEuro',
    subtitle:
      'Committed to accuracy, transparency, and editorial independence in covering global markets and foreign exchange.',
    intro:
      'DinhEuro’s News & Macro desk is dedicated to tracking, contextualizing, and translating the key developments across Brazil’s economy and international markets that directly shape exchange rates, purchasing power, and financial planning for individuals, travelers, and businesses.',
    chartAlt:
      'DinhEuro Macro & Markets Overview — December 2026 highlighting Commercial Euro at R$ 6.18, Selic Rate (BCB Focus) at 13.75% p.a., 2026 IPCA (BCB Focus) at 5.17%, and 2026 Global GDP (OECD) at +3.2%',
    chartCaption:
      'Macro & Markets Overview — December 2026 • Sources: Central Bank of Brazil (Focus Survey) and OECD',
    sections: [
      {
        heading: 'What Is Driving Markets at Year-End 2026',
        lead: 'Our coverage monitors in real time the indicators shaping price discovery across financial markets and FX trading desks:',
        items: [
          {
            label: 'Domestic Backdrop and Monetary Policy (Brazil)',
            text: 'We track the Central Bank of Brazil’s weekly Focus Survey projections, placing 2026 IPCA inflation at 5.17%, the Selic rate at 13.75% per year, and GDP growth at 1.70%—core inputs for interest-rate differentials and the Commercial Euro rate (trading in the R$ 6.16 to R$ 6.18 range).',
          },
          {
            label: 'Global Economy and International Rates',
            text: 'We follow policy decisions from the U.S. Federal Reserve and the European Central Bank (ECB) alongside multilateral reports—such as the OECD revision lifting 2026 global GDP growth to 3.2%—and leading activity gauges like the U.S. ISM Services PMI (55.8 points).',
          },
          {
            label: 'Foreign Trade and Geopolitics',
            text: 'We cover developments in Brazil’s trade ties with key partners, including debates over the Common External Tariff (CET) and bilateral agreements within Mercosur, as well as institutional flows across digital assets and global markets.',
          },
        ],
      },
      {
        heading: 'Editorial Guidelines and Official Sources',
        lead: 'All content published in this section adheres to strict journalistic standards:',
        items: [
          {
            label: 'Verified Primary Sources',
            text: 'Our reporting and indicator panels rely exclusively on public and institutional records from the Central Bank of Brazil (BCB), IBGE, OECD, Federal Reserve, Institute for Supply Management (ISM), and international wire agencies.',
          },
          {
            label: 'Informational Purpose',
            text: 'Analyses, quotes, and comparisons (such as the distinction between Commercial Euro and Tourism Euro) serve strictly journalistic and educational purposes and do not constitute advice to buy, sell, or allocate financial assets.',
          },
          {
            label: 'Continuous Updates',
            text: 'Reference benchmarks and macroeconomic bulletins are reviewed periodically in line with the official release calendars of issuing institutions.',
          },
        ],
      },
    ],
    closingNote:
      'Questions, editorial tips, or correction requests may be sent directly to our newsroom through DinhEuro’s institutional channels.',
  },
  es: {
    badge: 'Nota Editorial • Consejo Editorial DinhEuro',
    dateLabel: 'Actualizado el 05 de diciembre de 2026',
    title: 'Nota Editorial — Noticias y Macro | DinhEuro',
    subtitle:
      'Compromiso con la precisión, transparencia e independencia en la cobertura de los mercados globales y del tipo de cambio.',
    intro:
      'La sección de Noticias y Macro de DinhEuro tiene como misión seguir, contextualizar y traducir los principales movimientos de la economía brasileña e internacional que impactan directamente en las divisas, el poder adquisitivo y la planificación financiera de personas, viajeros y empresas.',
    chartAlt:
      'Panorama Macro y Mercados — Diciembre 2026 de DinhEuro con Euro Comercial en R$ 6,18, Tasa Selic (Focus BCB) en 13,75% anual, IPCA 2026 (Focus BCB) en 5,17% y PIB Global 2026 (OCDE) en +3,2%',
    chartCaption:
      'Panorama Macro y Mercados — Diciembre 2026 • Fuentes: Banco Central de Brasil (Boletín Focus) y OCDE',
    sections: [
      {
        heading: 'Qué mueve los mercados en este cierre de 2026',
        lead: 'Nuestra cobertura sigue en tiempo real los indicadores que definen la formación de precios en el mercado financiero y en las mesas cambiarias:',
        items: [
          {
            label: 'Escenario Doméstico y Política Monetaria (Brasil)',
            text: 'Monitoreamos semanalmente las proyecciones del Boletín Focus del Banco Central, que sitúan el IPCA de 2026 en 5,17%, la tasa Selic en 13,75% anual y el crecimiento del PIB en 1,70%, variables centrales para el diferencial de tasas y la cotización del Euro Comercial (en el rango de R$ 6,16 a R$ 6,18).',
          },
          {
            label: 'Economía Global y Tasas Internacionales',
            text: 'Seguimos las decisiones de la Reserva Federal (EE. UU.), del Banco Central Europeo (BCE) y los informes multilaterales, como la revisión de la OCDE que elevó al 3,2% el crecimiento del PIB global en 2026, además de indicadores adelantados como el PMI/ISM de servicios en Estados Unidos (55,8 puntos).',
          },
          {
            label: 'Comercio Exterior y Geopolítica',
            text: 'Cubrimos la evolución de las relaciones comerciales de Brasil con sus principales socios, incluidos los debates sobre el Arancel Externo Común (AEC) y los acuerdos bilaterales en el Mercosur, así como los flujos institucionales en activos digitales y mercados globales.',
          },
        ],
      },
      {
        heading: 'Directrices Editoriales y Fuentes Oficiales',
        lead: 'Todo el contenido publicado en esta sección sigue rigurosos criterios periodísticos:',
        items: [
          {
            label: 'Fuentes Primarias Verificadas',
            text: 'Nuestros artículos y paneles de indicadores utilizan exclusivamente datos públicos e institucionales provenientes del Banco Central de Brasil (BCB), IBGE, OCDE, Reserva Federal, Institute for Supply Management (ISM) y agencias internacionales de noticias.',
          },
          {
            label: 'Carácter Informativo',
            text: 'Los análisis, cotizaciones y comparativas (como la diferencia entre Euro Comercial y Euro Turismo) tienen finalidad estrictamente periodística y educativa, sin constituir recomendación de compra, venta o asignación de activos financieros.',
          },
          {
            label: 'Actualización Continua',
            text: 'Los valores de referencia y boletines macroeconómicos se revisan periódicamente según el calendario oficial de publicación de los organismos emisores.',
          },
        ],
      },
    ],
    closingNote:
      'Dudas, sugerencias temáticas o correcciones pueden enviarse directamente a nuestra redacción a través de los canales institucionales de DinhEuro.',
  },
};

export const NewsView: React.FC = () => {
  const { refreshData, openArticle } = useMarket();
  const { lang } = useI18n();
  const tNews = VIEWS_TRANSLATIONS[lang].news;
  const insightsCopy = DAILY_INSIGHTS_UI_COPY[lang];
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [newsSearch, setNewsSearch] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const categories = [
    { id: 'all', label: tNews.allNews },
    { id: 'Macro & Câmbio', label: tNews.catMacroFx },
    { id: 'Macro & Bancos Centrais', label: tNews.catCentralBanks },
    { id: 'Política & Fiscal', label: tNews.catPolicyFiscal },
    { id: 'Mercados & B3', label: tNews.catMarketsB3 },
    { id: 'Infraestrutura Digital', label: tNews.catDigitalInfra },
  ];

  const filteredEditorialArticles = useMemo(() => {
    const searchLower = newsSearch.trim().toLowerCase();

    return NEWS_EDITORIAL_ARTICLES.filter((item) => {
      const matchesCategory =
        filterCategory === 'all' ||
        item.categories.includes(filterCategory as NewsEditorialCategory);

      if (!matchesCategory) return false;
      if (!searchLower) return true;

      const loc = item.translations[lang];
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
  }, [filterCategory, newsSearch, lang]);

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
      note.intro,
      note.dateLabel,
      note.closingNote,
      ...note.sections.flatMap((section) => [
        section.heading,
        section.lead,
        ...section.items.map((item) => `${item.label} ${item.text}`),
      ]),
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

        {/* Action Bar (Search + Refresh) */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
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

      {/* Nota Editorial em Destaque (05/12/2026) no Topo da Lista */}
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

          <figure className="rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 bg-[#F8FAFC] dark:bg-slate-900/60 overflow-hidden p-3 sm:p-4">
            <img
              src="/assets/aistudio/image_8294a02a.png"
              alt={featuredEditorialNote.chartAlt}
              referrerPolicy="no-referrer"
              className="w-full max-w-3xl mx-auto h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-2 pt-2 border-t border-[#E2E8F0] dark:border-slate-800 text-[11px] font-medium text-[#475569] dark:text-slate-400 text-center">
              {featuredEditorialNote.chartCaption}
            </figcaption>
          </figure>

          <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
            {featuredEditorialNote.intro}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {featuredEditorialNote.sections.map((section, sIdx) => (
              <div
                key={sIdx}
                className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 p-4 space-y-3"
              >
                <div className="space-y-1 border-b border-[#E2E8F0] dark:border-slate-800 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                    {section.heading}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                    {section.lead}
                  </p>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {section.items.map((item, iIdx) => (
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
            ))}
          </div>

          <p className="text-xs font-medium text-[#475569] dark:text-slate-400 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
            {featuredEditorialNote.closingNote}
          </p>
        </article>
      )}

      {/* Original Editorial Analyses Grid */}
      {filteredEditorialArticles.length > 0 || showFeaturedEditorialNote ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEditorialArticles.map((editorial) => {
            const loc = editorial.translations[lang];
            return (
              <article
                key={editorial.id}
                onClick={() => openArticle(editorial.id)}
                className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 hover:border-[#003399]/40 dark:hover:border-emerald-500/40 overflow-hidden shadow-xl transition flex flex-col justify-between group cursor-pointer"
              >
                {/* Capa institucional com object-cover */}
                <div
                  data-overlay-dark="true"
                  className="relative h-44 w-full bg-[#002266] dark:bg-[#070d18] border-b border-[#E2E8F0] dark:border-slate-800 overflow-hidden shrink-0"
                >
                  <img
                    src={editorial.imageUrl}
                    alt={loc.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition duration-300"
                  />
                  <div
                    data-overlay-dark="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#002266]/85 via-transparent to-transparent dark:from-[#0d1627]/80"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#002266]/90 dark:bg-[#070d18]/85 text-[#E3F7F2] dark:text-emerald-400 border border-[#009B77]/50 dark:border-emerald-500/30 backdrop-blur-sm">
                    {insightsCopy.sectionBadge}
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#E3F7F2] dark:bg-emerald-500/10 text-[#006B52] dark:text-emerald-400 border border-[#009B77]/30 dark:border-emerald-500/25 truncate">
                        {loc.tag}
                      </span>
                      <span className="text-[10px] font-semibold text-[#475569] dark:text-slate-400 flex items-center gap-1 flex-shrink-0">
                        <Clock className="w-3 h-3 text-[#D99B00] dark:text-amber-400" />
                        <span>{loc.readingTime || '6 min'}</span>
                      </span>
                    </div>

                    <h2 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#003399] dark:group-hover:text-emerald-300 transition leading-snug">
                      {loc.title}
                    </h2>
                    <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed line-clamp-3">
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
