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
const FEATURED_FISCAL_EDITORIAL_NOTE: Record<
  SupportedLanguage,
  {
    badge: string;
    dateLabel: string;
    title: string;
    chartAlt: string;
    chartCaption: string;
    paragraphs: [string, string, string];
  }
> = {
  pt: {
    badge: 'Nota Editorial • Política & Fiscal',
    dateLabel: '02/12/2026 • Redação DinhEuro',
    title: 'O PIB do 3º Trimestre e o Fim da "Lua de Mel" Econômica',
    chartAlt:
      'Variação do PIB Brasileiro frente ao trimestre anterior (%) segundo o IBGE, destacando 2T21 (-0,7%), 1T26 (1,0%), 2T26 (0,3%) e 3T26 (-0,4%)',
    chartCaption: 'Variação do PIB Brasileiro frente ao trimestre anterior (%) • Fonte: IBGE',
    paragraphs: [
      'A divulgação do Produto Interno Bruto (PIB) referente ao terceiro trimestre de 2026, com uma retração de 0,4% na comparação com o trimestre anterior, não é apenas um número estatístico: é a confirmação de que o país entrou em um ciclo de desaceleração econômica, interrompendo uma sequência de cinco trimestres de crescimento. O dado, que veio abaixo das expectativas e que também revisou para baixo o desempenho do segundo trimestre (de 0,5% para 0,3%), impõe um novo cenário para o debate político e fiscal e coloca em xeque as projeções de um soft landing suave.',
      'Apesar da recente e bem-vinda nomeação de Luiz Carlos Trabuco para o Ministério da Fazenda — que trouxe um alívio momentâneo ao mercado de capitais devido ao seu perfil ortodoxo e ao compromisso com a responsabilidade fiscal —, o fato é que a economia real sente o peso da política monetária restritiva. Com a taxa Selic mantida em 13,75% ao ano, o consumo das famílias e a Formação Bruta de Capital Fixo (investimento produtivo) já apresentam quedas consecutivas, evidenciando o estrangulamento do crédito e a cautela dos agentes econômicos.',
      'Para o DinhEuro, o grande risco agora é a paralisia ou a adoção de medidas contraditórias. O governo se vê obrigado a conciliar a necessidade de um ajuste fiscal crível com a urgência de medidas que estimulem a atividade — sob pena de aprofundar a recessão e, consequentemente, deteriorar ainda mais as contas públicas. O Banco Central terá uma missão difícil na próxima reunião do Copom: equilibrar a inflação persistente com um PIB em contração. No câmbio, a fragilidade doméstica tende a manter o Euro (EUR/BRL) e o Dólar (USD/BRL) em patamares elevados, refletindo o aumento do prêmio de risco. A lua de mel entre o mercado e o novo ministro pode ser curta se os dados econômicos continuarem a surpreender negativamente.',
    ],
  },
  en: {
    badge: 'Editorial Note • Policy & Fiscal',
    dateLabel: 'Dec 02, 2026 • DinhEuro Editorial',
    title: 'Q3 GDP and the End of the Economic "Honeymoon"',
    chartAlt:
      'Brazilian quarterly GDP variation (%) versus the prior quarter per IBGE, highlighting Q2 2021 (-0.7%), Q1 2026 (1.0%), Q2 2026 (0.3%), and Q3 2026 (-0.4%)',
    chartCaption: 'Brazilian GDP Variation vs. Prior Quarter (%) • Source: IBGE',
    paragraphs: [
      'The release of Gross Domestic Product (GDP) figures for the third quarter of 2026, showing a 0.4% contraction compared with the previous quarter, is not merely a statistical print: it confirms that Brazil has entered an economic slowdown cycle, ending a five-quarter expansion streak. The reading, which fell short of consensus expectations and accompanied a downward revision to second-quarter growth (from 0.5% to 0.3%), reshapes the political and fiscal debate while challenging projections of a smooth soft landing.',
      'Despite the recent and welcome appointment of Luiz Carlos Trabuco as Minister of Finance—which brought momentary relief to capital markets given his orthodox profile and commitment to fiscal responsibility—the real economy is visibly feeling the weight of restrictive monetary policy. With the Selic benchmark held at 13.75% per year, household consumption and Gross Fixed Capital Formation (productive investment) have now posted consecutive declines, underscoring tight credit conditions and heightened caution among economic agents.',
      'For DinhEuro, the primary risk ahead is policy paralysis or contradictory measures. The government is compelled to reconcile the need for a credible fiscal adjustment with urgent steps to revive economic activity—or else risk deepening the downturn and further straining public accounts. The Central Bank faces a delicate balancing act at next week’s Copom meeting between persistent inflation and a contracting GDP. In FX markets, domestic fragility tends to keep the Euro (EUR/BRL) and U.S. Dollar (USD/BRL) at elevated levels, reflecting higher risk premia. The honeymoon between financial markets and the incoming minister could prove short-lived if economic indicators continue to disappoint.',
    ],
  },
  es: {
    badge: 'Nota Editorial • Política y Fiscal',
    dateLabel: '02/12/2026 • Redacción DinhEuro',
    title: 'El PIB del 3º Trimestre y el Fin de la "Luna de Miel" Económica',
    chartAlt:
      'Variación del PIB Brasileño frente al trimestre anterior (%) según el IBGE, destacando 2T21 (-0,7%), 1T26 (1,0%), 2T26 (0,3%) y 3T26 (-0,4%)',
    chartCaption: 'Variación del PIB Brasileño frente al trimestre anterior (%) • Fuente: IBGE',
    paragraphs: [
      'La divulgación del Producto Interno Bruto (PIB) correspondiente al tercer trimestre de 2026, con una contracción del 0,4% frente al trimestre anterior, no es un mero dato estadístico: confirma que el país entró en un ciclo de desaceleración económica, interrumpiendo una racha de cinco trimestres consecutivos de crecimiento. La cifra, por debajo de las expectativas y acompañada de una revisión a la baja del segundo trimestre (del 0,5% al 0,3%), impone un nuevo escenario para el debate político y fiscal y pone en entredicho las previsiones de un soft landing suave.',
      'Pese al reciente y bien recibido nombramiento de Luiz Carlos Trabuco al frente del Ministerio de Hacienda —que aportó un alivio momentáneo al mercado de capitales por su perfil ortodoxo y su compromiso con la responsabilidad fiscal—, la economía real acusa el peso de una política monetaria restrictiva. Con la tasa Selic mantenida en el 13,75% anual, el consumo de los hogares y la Formación Bruta de Capital Fijo (inversión productiva) ya acumulan caídas consecutivas, reflejando el estrechamiento del crédito y la cautela de los agentes económicos.',
      'Para DinhEuro, el mayor riesgo ahora radica en la parálisis o en la adopción de medidas contradictorias. El gobierno está obligado a conciliar la exigencia de un ajuste fiscal creíble con la urgencia de estímulos para la actividad, bajo pena de profundizar la recesión y deteriorar aún más las cuentas públicas. El Banco Central afrontará una difícil misión en la próxima reunión del Copom: equilibrar una inflación persistente con un PIB en contracción. En el mercado cambiario, la fragilidad doméstica tiende a sostener al Euro (EUR/BRL) y al Dólar (USD/BRL) en niveles elevados ante una mayor prima de riesgo. La luna de miel entre el mercado y el nuevo ministro podría ser breve si los datos siguen sorprendiendo a la baja.',
    ],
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

  const featuredFiscalNote = FEATURED_FISCAL_EDITORIAL_NOTE[lang];

  const showFeaturedFiscalNote = useMemo(() => {
    const matchesCategory =
      filterCategory === 'all' ||
      filterCategory === 'Macro & Câmbio' ||
      filterCategory === 'Macro & Bancos Centrais' ||
      filterCategory === 'Política & Fiscal';
    if (!matchesCategory) return false;
    const searchLower = newsSearch.trim().toLowerCase();
    if (!searchLower) return true;
    const ptNote = FEATURED_FISCAL_EDITORIAL_NOTE.pt;
    return (
      featuredFiscalNote.title.toLowerCase().includes(searchLower) ||
      featuredFiscalNote.paragraphs.some((p) => p.toLowerCase().includes(searchLower)) ||
      featuredFiscalNote.dateLabel.toLowerCase().includes(searchLower) ||
      ptNote.title.toLowerCase().includes(searchLower) ||
      ptNote.paragraphs.some((p) => p.toLowerCase().includes(searchLower))
    );
  }, [filterCategory, newsSearch, featuredFiscalNote]);

  const totalCount = filteredEditorialArticles.length + (showFeaturedFiscalNote ? 1 : 0);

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

      {/* Nota Editorial em Destaque (02/12/2026) no Topo da Lista */}
      {showFeaturedFiscalNote && (
        <article
          aria-labelledby="featured-fiscal-note-title"
          className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#003399]/25 dark:border-emerald-500/30 p-5 sm:p-6 shadow-md dark:shadow-xl space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-[#E6EEFF] dark:bg-emerald-500/15 text-[#003399] dark:text-emerald-300 border border-[#003399]/20 dark:border-emerald-500/30">
              {featuredFiscalNote.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-[#009B77] dark:text-emerald-400" />
              <span>{featuredFiscalNote.dateLabel}</span>
            </span>
          </div>

          <h2
            id="featured-fiscal-note-title"
            className="text-base sm:text-xl font-extrabold text-[#0F172A] dark:text-white leading-snug tracking-tight"
          >
            {featuredFiscalNote.title}
          </h2>

          <figure className="rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 bg-[#FFFFFF] overflow-hidden p-3 sm:p-4">
            <img
              src="/assets/aistudio/image_abb8fb10.png"
              alt={featuredFiscalNote.chartAlt}
              referrerPolicy="no-referrer"
              className="w-full max-w-3xl mx-auto h-auto object-contain bg-white rounded-lg"
            />
            <figcaption className="mt-2 pt-2 border-t border-[#E2E8F0] text-[11px] font-medium text-[#475569] text-center">
              {featuredFiscalNote.chartCaption}
            </figcaption>
          </figure>

          <div className="space-y-3 text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
            {featuredFiscalNote.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
      )}

      {/* Original Editorial Analyses Grid */}
      {filteredEditorialArticles.length > 0 || showFeaturedFiscalNote ? (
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
