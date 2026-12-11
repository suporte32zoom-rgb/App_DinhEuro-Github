import React, { useEffect, useMemo } from 'react';
import {
  Newspaper,
  ChevronRight,
  Clock,
  BookOpen,
  Globe2,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import {
  DAILY_INSIGHTS_ITEMS,
  DAILY_INSIGHTS_UI_COPY,
  MAX_DAILY_INSIGHTS,
  DailyInsightItem,
} from '../data/dailyInsights';
import {
  CANONICAL_ORIGIN,
  getInstitutionalDossiersSchemaInputs,
  syncEditorialArticlesSchema,
  type EditorialArticleSchemaInput,
} from '../utils/seo';
import { useMarket } from '../context/MarketContext';
import { deriveArticleRegion, getLocalizedRegionName } from '../types/editorialPauta';

function extractIsoDate(dateAuthor: string, fallbackIso?: string): string {
  if (fallbackIso) return fallbackIso;
  const brMatch = dateAuthor.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (brMatch) {
    return `${brMatch[3]}-${brMatch[2]}-${brMatch[1]}`;
  }
  const ptWrittenMatch = dateAuthor.match(/(\d{1,2})\s+de\s+novembro\s+de\s+(\d{4})/i);
  if (ptWrittenMatch) {
    return `${ptWrittenMatch[2]}-11-${ptWrittenMatch[1].padStart(2, '0')}`;
  }
  const esWrittenMatch = dateAuthor.match(/(\d{1,2})\s+de\s+noviembre\s+de\s+(\d{4})/i);
  if (esWrittenMatch) {
    return `${esWrittenMatch[2]}-11-${esWrittenMatch[1].padStart(2, '0')}`;
  }
  const enMatch = dateAuthor.match(/Nov\s+(\d{1,2}),\s+(\d{4})/i);
  if (enMatch) {
    return `${enMatch[2]}-11-${enMatch[1].padStart(2, '0')}`;
  }
  return '2026-11-17';
}

export function toInsightSchemaInput(
  item: DailyInsightItem,
  lang: 'pt' | 'en' | 'es',
  basePath: string = '/noticias/'
): EditorialArticleSchemaInput {
  const loc = item.translations[lang];
  return {
    id: item.id,
    schemaType: 'NewsArticle',
    headline: loc.title,
    description: loc.summary,
    articleSection: loc.tag,
    datePublished: extractIsoDate(loc.dateAuthor, item.isoDate),
    authorName: loc.source || 'Redação DinhEuro',
    imageUrl: item.imageUrl,
    url: `${CANONICAL_ORIGIN}${basePath}${item.id}`,
    articleBody: loc.fullContent
      .filter((line) => !/^!\[[^\]]*\]\([^)]+\)$/.test(line))
      .map((line) => (line.startsWith('## ') ? line.slice(3) : line))
      .join('\n\n'),
    keywords:
      loc.keywords && loc.keywords.length > 0
        ? loc.keywords
        : [loc.tag, 'DinhEuro', 'Insights do Dia'],
  };
}

interface DailyInsightsSidebarProps {
  variant?: 'desktop' | 'mobile';
}

export const DailyInsightsSidebar: React.FC<DailyInsightsSidebarProps> = ({
  variant = 'desktop',
}) => {
  const { lang } = useI18n();
  const { openArticle, publishedDynamicInsights } = useMarket();
  const copy = DAILY_INSIGHTS_UI_COPY[lang];

  const items = useMemo(() => {
    const merged: DailyInsightItem[] = [];
    const seen = new Set<string>();
    for (const item of [...publishedDynamicInsights, ...DAILY_INSIGHTS_ITEMS]) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      merged.push(item);
      if (merged.length >= MAX_DAILY_INSIGHTS) break;
    }
    return merged;
  }, [publishedDynamicInsights]);

  const isMobileVariant = variant === 'mobile';
  const headingId = isMobileVariant ? 'daily-insights-heading-mobile' : 'daily-insights-heading';

  useEffect(() => {
    if (isMobileVariant) return;
    const insightSchemas = items.map((item) => toInsightSchemaInput(item, lang, '/noticias/'));
    const dossierSchemas = getInstitutionalDossiersSchemaInputs(lang);
    syncEditorialArticlesSchema(lang, [...insightSchemas, ...dossierSchemas], null);
  }, [lang, items, isMobileVariant]);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={`${
        isMobileVariant ? 'block lg:hidden' : 'hidden lg:block lg:mt-6'
      } bg-[#FFFFFF] dark:bg-[#0d1627] rounded-xl border border-[#E2E8F0] dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-4`}
    >
      {/* Header alinhado ao padrão visual da sidebar */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-[#003399] dark:text-emerald-400" />
          <h2
            id={headingId}
            className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white uppercase tracking-wider"
          >
            {copy.sectionTitle}
          </h2>
        </div>
        <span className="text-[10px] font-semibold text-[#006B52] dark:text-emerald-400 bg-[#E3F7F2] dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-[#009B77]/25 dark:border-emerald-500/20">
          {copy.sectionBadge}
        </span>
      </div>

      {/* Lista editorial somente texto com badge de região/tema, data e tempo de leitura */}
      <div className="space-y-2.5">
        {items.map((item) => {
          const loc = item.translations[lang] || item.translations.pt;
          const regionLabel = getLocalizedRegionName(
            deriveArticleRegion({ id: item.id, tag: loc.tag, title: loc.title }),
            lang
          );
          return (
            <a
              key={item.id}
              href={`/noticias/${item.id}`}
              aria-label={`${copy.sectionTitle}: ${loc.title}`}
              onClick={(e) => {
                e.preventDefault();
                openArticle(item.id);
              }}
              className="w-full text-left block p-3.5 rounded-xl bg-[#F4F7F9] dark:bg-slate-900/60 hover:bg-[#E6EEFF]/60 dark:hover:bg-slate-800/90 border border-[#E2E8F0] dark:border-slate-800/70 hover:border-[#003399]/40 dark:hover:border-emerald-500/40 transition cursor-pointer group space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#003399] dark:text-sky-300 bg-[#E6EEFF] dark:bg-[#003399]/35 px-1.5 py-0.5 rounded border border-[#003399]/20 dark:border-sky-400/25 shrink-0">
                    <Globe2 className="w-2.5 h-2.5 shrink-0" />
                    {regionLabel}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#006B52] dark:text-emerald-400 bg-[#E3F7F2] dark:bg-emerald-500/10 px-1.5 py-0.5 rounded border border-[#009B77]/25 dark:border-emerald-500/20 truncate">
                    {loc.tag}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#475569] dark:text-slate-400 shrink-0 tabular-nums">
                  <Clock className="w-3 h-3 text-[#D99B00] dark:text-amber-400" />
                  {loc.readingTime || '5 min'}
                </span>
              </div>

              <h3 className="text-xs sm:text-[13px] font-bold text-[#0F172A] dark:text-slate-100 group-hover:text-[#003399] dark:group-hover:text-white leading-snug line-clamp-2">
                {loc.title}
              </h3>

              <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px] text-[#475569] dark:text-slate-400">
                <span className="truncate">{loc.dateAuthor}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#003399] dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          );
        })}
      </div>

      <p className="text-[10px] text-[#475569] dark:text-slate-500 pt-1 border-t border-[#E2E8F0] dark:border-slate-800/70 flex items-center gap-1.5">
        <BookOpen className="w-3 h-3 text-[#009B77] dark:text-emerald-400/80 shrink-0" />
        <span>{copy.editorialNote}</span>
      </p>
    </section>
  );
};
