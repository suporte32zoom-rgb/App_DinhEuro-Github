import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  Globe2,
  HelpCircle,
  Home,
  ShieldCheck,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useI18n } from '../i18n/I18nContext';
import type { SupportedLanguage } from '../i18n/translations';
import { VIEWS_TRANSLATIONS } from '../i18n/viewsTranslations';
import { DAILY_INSIGHTS_UI_COPY } from '../data/dailyInsights';
import {
  getArticleFaqs,
  getRelatedArticles,
} from '../data/newsArticleDirectory';
import { toInsightSchemaInput } from '../components/DailyInsightsSidebar';
import { deriveArticleRegion, getLocalizedRegionName } from '../types/editorialPauta';
import { syncEditorialArticlesSchema } from '../utils/seo';
import { DashboardView } from './DashboardView';

interface NewsArticleDetailViewProps {
  slug: string;
}

const ARTICLE_PAGE_UI: Record<
  SupportedLanguage,
  {
    homeLabel: string;
    newsSectionLabel: string;
    backToNewsLabel: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSubtitle: string;
    relatedEyebrow: string;
    relatedTitle: string;
    relatedReadMore: string;
    notFoundTitle: string;
    notFoundDesc: string;
    defaultReadTime: string;
  }
> = {
  pt: {
    homeLabel: 'Início',
    newsSectionLabel: 'Notícias e Macros',
    backToNewsLabel: 'Voltar para Notícias e Macros',
    faqEyebrow: 'Esclarecimentos sobre o Tema',
    faqTitle: 'Perguntas Frequentes (FAQ)',
    faqSubtitle:
      'Respostas objetivas sobre os mecanismos econômicos, cambiais e institucionais relacionados a esta reportagem.',
    relatedEyebrow: 'Continue Lendo',
    relatedTitle: 'Assuntos e Notícias Relacionadas',
    relatedReadMore: 'Ler matéria completa',
    notFoundTitle: 'Matéria não encontrada',
    notFoundDesc:
      'A análise solicitada não está disponível neste endereço. Retorne à central de Notícias e Macros para acessar todas as reportagens.',
    defaultReadTime: '5 min',
  },
  en: {
    homeLabel: 'Home',
    newsSectionLabel: 'News & Macro',
    backToNewsLabel: 'Back to News & Macro',
    faqEyebrow: 'Topic Context',
    faqTitle: 'Frequently Asked Questions (FAQ)',
    faqSubtitle:
      'Clear answers explaining the macroeconomic, currency, and institutional mechanisms covered in this report.',
    relatedEyebrow: 'Continue Reading',
    relatedTitle: 'Related Topics & News',
    relatedReadMore: 'Read full article',
    notFoundTitle: 'Article not found',
    notFoundDesc:
      'The requested report could not be located at this path. Return to News & Macro to browse all published analyses.',
    defaultReadTime: '5 min',
  },
  es: {
    homeLabel: 'Inicio',
    newsSectionLabel: 'Noticias y Macro',
    backToNewsLabel: 'Volver a Noticias y Macro',
    faqEyebrow: 'Contexto del Tema',
    faqTitle: 'Preguntas Frecuentes (FAQ)',
    faqSubtitle:
      'Respuestas claras sobre los mecanismos económicos, cambiarios e institucionales vinculados a este informe.',
    relatedEyebrow: 'Seguir Leyendo',
    relatedTitle: 'Temas y Noticias Relacionadas',
    relatedReadMore: 'Leer artículo completo',
    notFoundTitle: 'Artículo no encontrado',
    notFoundDesc:
      'El informe solicitado no está disponible en esta dirección. Regresa a Noticias y Macro para explorar todas las publicaciones.',
    defaultReadTime: '5 min',
  },
};

export const NewsArticleDetailView: React.FC<NewsArticleDetailViewProps> = ({ slug }) => {
  const { setActiveTab, openArticle, findPublishedArticle, allPublishedDynamicArticles } =
    useMarket();
  const { lang } = useI18n();
  const ui = ARTICLE_PAGE_UI[lang];
  const insightsCopy = DAILY_INSIGHTS_UI_COPY[lang];
  const tNews = VIEWS_TRANSLATIONS[lang].news;

  const article = useMemo(() => findPublishedArticle(slug), [findPublishedArticle, slug]);
  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const baseRelated = getRelatedArticles(article.id, lang, 3);
    const dynamicCandidates = allPublishedDynamicArticles.filter((d) => d.id !== article.id);
    if (dynamicCandidates.length === 0) return baseRelated;
    const merged = [...dynamicCandidates, ...baseRelated];
    const seen = new Set<string>();
    return merged.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    }).slice(0, 3);
  }, [article, lang, allPublishedDynamicArticles]);
  const faqs = useMemo(
    () => (article ? getArticleFaqs(article, lang) : []),
    [article, lang]
  );

  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
  });

  useEffect(() => {
    setOpenFaqIndices({ 0: true, 1: true, 2: true, 3: true });
  }, [slug]);

  useEffect(() => {
    if (!article) {
      setActiveTab('dashboard');
      return;
    }
    const focused = toInsightSchemaInput(article, lang, '/noticias/');
    syncEditorialArticlesSchema(lang, [focused], focused);
  }, [article, lang, setActiveTab]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (!article) {
    return <DashboardView />;
  }

  const loc = article.translations[lang] || article.translations.pt;
  const articleRegion = getLocalizedRegionName(
    deriveArticleRegion({ id: article.id, tag: loc.tag, title: loc.title }),
    lang
  );
  const normalizedSource = (loc.source || '')
    .replace(
      /^\s*(?:fontes?\s+de\s+refer[êe]ncia|reference\s+sources?|fuentes?\s+de\s+referencia)\s*:\s*/i,
      ''
    )
    .trim();

  return (
    <div className="max-w-5xl mx-auto pb-12 space-y-8 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Clear Back Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#475569] dark:text-slate-400"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('dashboard');
            }}
            className="inline-flex items-center gap-1 hover:text-[#003399] dark:hover:text-emerald-400 transition font-medium"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.homeLabel}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
          <a
            href="/noticias"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('noticias');
            }}
            className="hover:text-[#003399] dark:hover:text-emerald-400 transition font-medium whitespace-nowrap"
          >
            {ui.newsSectionLabel}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" aria-hidden="true" />
          <span className="text-[#0F172A] dark:text-slate-200 font-semibold truncate max-w-[220px] sm:max-w-xs">
            {articleRegion} · {loc.tag}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => setActiveTab('noticias')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#FFFFFF] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 hover:border-[#003399] dark:hover:border-emerald-500 text-xs font-bold text-[#003399] dark:text-emerald-400 hover:bg-[#E6EEFF]/60 dark:hover:bg-slate-800 transition cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>{ui.backToNewsLabel}</span>
        </button>
      </div>

      {/* Main Dedicated Full-Page Editorial Article (Text-Only Clean Typography) */}
      <article
        aria-labelledby="dedicated-article-title"
        className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 shadow-sm overflow-hidden"
      >
        <div className="p-5 sm:p-8 lg:p-10 space-y-6">
          {/* Editorial Region, Category & Metadata Header */}
          <header className="space-y-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#E6EEFF] dark:bg-[#003399]/35 text-[#003399] dark:text-sky-300 border border-[#003399]/20 dark:border-sky-400/25">
                <Globe2 className="w-3.5 h-3.5 shrink-0" />
                {articleRegion}
              </span>
              <span className="uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#E3F7F2] dark:bg-emerald-500/10 text-[#006B52] dark:text-emerald-400 border border-[#009B77]/30 dark:border-emerald-500/25">
                {loc.tag}
              </span>
              <span className="text-[#CBD5E1] dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="text-[#003399] dark:text-slate-300">
                {insightsCopy.sectionBadge}
              </span>
            </div>

            <h1
              id="dedicated-article-title"
              className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] dark:text-white leading-tight tracking-tight [text-wrap:balance]"
            >
              {loc.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#475569] dark:text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[#1E293B] dark:text-slate-200 font-medium">
                <Calendar className="w-4 h-4 text-[#009B77] dark:text-emerald-400 shrink-0" />
                <span>{loc.dateAuthor}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#1E293B] dark:text-slate-200 font-medium tabular-nums">
                <Clock className="w-4 h-4 text-[#D99B00] dark:text-amber-400 shrink-0" />
                <span>{loc.readingTime || ui.defaultReadTime}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-400">
                <Building2 className="w-4 h-4 text-[#003399] dark:text-cyan-400 shrink-0" />
                <span>
                  <strong className="text-[#0F172A] dark:text-slate-200 font-semibold">
                    {insightsCopy.sourceLabel}:
                  </strong>{' '}
                  {normalizedSource}
                </span>
              </span>
            </div>
          </header>

          {/* Reading Column */}
          <div className="max-w-3xl mx-auto space-y-6 pt-1">
            {/* Highlighted Executive Lead / Summary */}
            <div className="rounded-xl bg-[#F4F7F9] dark:bg-slate-900/75 border border-[#E2E8F0] dark:border-slate-800 p-5 sm:p-6">
              <p className="text-sm sm:text-base font-semibold text-[#002266] dark:text-emerald-100/95 leading-relaxed">
                {loc.summary}
              </p>
            </div>

            {/* Full Article Body */}
            <div className="space-y-5">
              {loc.fullContent.map((block, idx) => {
                if (block.startsWith('## ')) {
                  return (
                    <h2
                      key={idx}
                      className="text-lg sm:text-xl font-extrabold text-[#003399] dark:text-white pt-3 tracking-tight [text-wrap:balance]"
                    >
                      {block.slice(3)}
                    </h2>
                  );
                }

                if (/^!\[[^\]]*\]\([^)]+\)$/.test(block)) {
                  return null;
                }

                if (block.trim().startsWith('|') && block.includes('\n|')) {
                  const lines = block
                    .split('\n')
                    .map((l) => l.trim())
                    .filter((l) => l.startsWith('|'));
                  const parseRow = (line: string) =>
                    line
                      .replace(/^\|/, '')
                      .replace(/\|$/, '')
                      .split('|')
                      .map((cell) => cell.trim());

                  const headers = lines[0] ? parseRow(lines[0]) : [];
                  const dataRows = lines
                    .slice(1)
                    .filter((line) => !/^\|[\s:-]+\|/.test(line.replace(/\|[\s:-]+/g, '|---')))
                    .map(parseRow);

                  if (headers.length > 0 && dataRows.length > 0) {
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 overflow-hidden my-2"
                      >
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-[#E2E8F0] dark:border-slate-800 text-[11px] uppercase tracking-wider text-[#475569] dark:text-slate-400 bg-[#FFFFFF] dark:bg-[#0d1627]">
                                {headers.map((header, hIdx) => (
                                  <th key={hIdx} className="py-2.5 px-4 font-bold whitespace-nowrap">
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
                              {dataRows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[#E6EEFF]/30 dark:hover:bg-slate-800/40 transition-colors"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`py-3 px-4 align-top leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-bold text-[#0F172A] dark:text-white whitespace-nowrap'
                                          : cIdx === 1
                                          ? 'font-mono font-bold text-[#003399] dark:text-emerald-300 whitespace-nowrap'
                                          : cIdx === 2
                                          ? 'font-semibold text-[#0F172A] dark:text-slate-200 whitespace-nowrap tabular-nums'
                                          : cIdx === 3
                                          ? `font-bold whitespace-nowrap tabular-nums ${
                                              cell.startsWith('-')
                                                ? 'text-[#DC2626] dark:text-rose-400'
                                                : 'text-[#006B52] dark:text-emerald-400'
                                            }`
                                          : 'text-[#334155] dark:text-slate-300'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  }
                }

                if (block.startsWith('• ')) {
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 pl-1 sm:pl-2 text-[15px] sm:text-base text-[#1E293B] dark:text-slate-200 leading-[1.75]"
                    >
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#009B77] dark:bg-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{block.slice(2)}</span>
                    </div>
                  );
                }

                return (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base text-[#1E293B] dark:text-slate-200 leading-[1.75]"
                  >
                    {block}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* Topic-Relevant FAQ Section */}
      <section
        aria-labelledby="article-faq-title"
        className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 p-5 sm:p-8 shadow-sm space-y-5"
      >
        <div className="space-y-1.5 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006B52] dark:text-emerald-400">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{ui.faqEyebrow}</span>
          </div>
          <h2
            id="article-faq-title"
            className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight"
          >
            {ui.faqTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed max-w-3xl">
            {ui.faqSubtitle}
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
          {faqs.map((faq, idx) => {
            const isOpen = !!openFaqIndices[idx];
            return (
              <div key={idx} className="py-4 first:pt-1 last:pb-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#003399] dark:group-hover:text-emerald-400 transition leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#475569] dark:text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Topics & News Cards */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-title"
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#006B52] dark:text-emerald-400">
                {ui.relatedEyebrow}
              </span>
              <h2
                id="related-articles-title"
                className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight"
              >
                {ui.relatedTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('noticias')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003399] dark:text-emerald-400 hover:underline cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.backToNewsLabel}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => {
              const relLoc = rel.translations[lang] || rel.translations.pt;
              const relRegion = getLocalizedRegionName(
                deriveArticleRegion({ id: rel.id, tag: relLoc.tag, title: relLoc.title }),
                lang
              );
              return (
                <a
                  key={rel.id}
                  href={`/noticias/${rel.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openArticle(rel.id);
                  }}
                  className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 hover:border-[#003399]/40 dark:hover:border-emerald-500/40 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#E6EEFF] dark:bg-[#003399]/35 text-[#003399] dark:text-sky-300 shrink-0">
                          {relRegion}
                        </span>
                        <span className="font-bold uppercase tracking-wider text-[#006B52] dark:text-emerald-400 truncate">
                          {relLoc.tag}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[#475569] dark:text-slate-400 shrink-0 tabular-nums">
                        <Clock className="w-3 h-3 text-[#D99B00] dark:text-amber-400" />
                        {relLoc.readingTime || ui.defaultReadTime}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-white group-hover:text-[#003399] dark:group-hover:text-emerald-300 transition leading-snug line-clamp-2">
                      {relLoc.title}
                    </h3>

                    <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed line-clamp-3">
                      {relLoc.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#475569] dark:text-slate-400 truncate">
                      {relLoc.dateAuthor}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#003399] dark:text-emerald-400 shrink-0 whitespace-nowrap">
                      <span>{ui.relatedReadMore}</span>
                      <BookOpen className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Complementary Editorial Block Consistent with Notícias & Macros */}
      <section
        aria-labelledby="article-editorial-criteria-title"
        className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="space-y-2 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006B52] dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{tNews.editorialCriteria.eyebrow}</span>
          </div>
          <h2
            id="article-editorial-criteria-title"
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
