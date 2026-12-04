import React from 'react';
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3,
  Landmark,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FOCUS_RADAR_DATA } from '../i18n/dossiers';

export const FocusRadarPanel: React.FC = () => {
  const { lang } = useI18n();
  const data = FOCUS_RADAR_DATA[lang];

  return (
    <section
      aria-labelledby="focus-radar-heading"
      className="bg-[#FFFFFF] dark:bg-[#0d1627] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 p-4 sm:p-5 shadow-xl space-y-4"
    >
      {/* 2. CABEÇALHO DO COMPONENTE */}
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-3.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Landmark className="w-4 h-4 text-[#003399] dark:text-emerald-400 flex-shrink-0" />
            <h2
              id="focus-radar-heading"
              className="text-sm sm:text-base font-extrabold text-[#0F172A] dark:text-white tracking-tight"
            >
              {data.heading}
            </h2>
          </div>
          <p className="text-[11px] text-[#475569] dark:text-slate-400 leading-snug">
            {data.subheadingPrefix} <strong className="text-[#1E293B] dark:text-slate-300">{data.refDate}</strong> | {data.primarySourceLabel}{' '}
            <strong className="text-[#1E293B] dark:text-slate-300">{data.primarySourceName}</strong>
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6EEFF] dark:bg-emerald-500/15 border border-[#6699CC]/40 dark:border-emerald-500/30 text-[#003399] dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider self-start flex-shrink-0">
          <Activity className="w-3 h-3" />
          <span>{data.badge}</span>
        </span>
      </header>

      {/* 3. BLOCO DE MINI-GRÁFICOS DE TENDÊNCIA (Evolução Temporal 2026) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {data.miniCards.map((card) => (
          <div
            key={card.id}
            className="bg-[#F4F7F9] dark:bg-slate-900/75 rounded-xl border border-[#E2E8F0] dark:border-slate-800/90 p-3 flex flex-col justify-between space-y-2 hover:border-[#003399]/35 dark:hover:border-slate-700 transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#0F172A] dark:text-white truncate">{card.title}</div>
                <div className="text-[10px] text-[#475569] dark:text-slate-400 truncate">{card.subtitle}</div>
              </div>
              <span
                className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#FFFFFF] dark:bg-slate-800 text-[#1E293B] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700/70 flex-shrink-0"
              >
                {card.trendLabel}
              </span>
            </div>

            {/* SVG Curve simulating BCB Focus 2026 trajectory */}
            <div className="relative h-12 w-full">
              <svg
                viewBox="0 0 200 48"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
                role="img"
                aria-label={`${card.title}: ${card.value2026}`}
              >
                <defs>
                  <linearGradient id={card.fillGradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={card.strokeColor} stopOpacity="0.24" />
                    <stop offset="100%" stopColor={card.strokeColor} stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Reference grid lines */}
                <line x1="0" y1="14" x2="200" y2="14" stroke="var(--de-border)" strokeDasharray="3 3" strokeWidth="0.7" />
                <line x1="0" y1="30" x2="200" y2="30" stroke="var(--de-border)" strokeDasharray="3 3" strokeWidth="0.7" />
                {/* Area fill */}
                <path d={card.areaD} fill={`url(#${card.fillGradientId})`} />
                {/* Main trend curve */}
                <path
                  d={card.pathD}
                  fill="none"
                  stroke={card.strokeColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Terminal highlight dot */}
                <circle
                  cx={card.endPoint.x}
                  cy={card.endPoint.y}
                  r="4"
                  fill={card.strokeColor}
                  opacity="0.25"
                />
                <circle
                  cx={card.endPoint.x}
                  cy={card.endPoint.y}
                  r="2.4"
                  fill={card.strokeColor}
                  stroke="var(--de-bg-card)"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="flex items-baseline justify-between pt-1 border-t border-[#E2E8F0] dark:border-slate-800/70">
              <span className="text-[10px] text-[#475569] dark:text-slate-400">{data.median2026Label}</span>
              <span
                className="text-sm font-black font-mono-numbers"
                style={{ color: card.strokeColor }}
              >
                {card.value2026}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. TABELA OFICIAL DE MEDIANAS (2026 A 2029) */}
      <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 overflow-hidden bg-[#FFFFFF] dark:bg-[#070d18]/70">
        <div className="px-3.5 py-2 bg-[#F4F7F9] dark:bg-slate-900/80 border-b border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#003399] dark:text-slate-200 uppercase tracking-wider">
            <BarChart3 className="w-3.5 h-3.5 text-[#009B77] dark:text-emerald-400" />
            <span>{data.tableTitle}</span>
          </div>
          <span className="text-[10px] text-[#475569] dark:text-slate-400 font-mono-numbers">{data.tableTag}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50 text-[10px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider">
                <th className="py-2 px-3">{data.colIndicator}</th>
                <th className="py-2 px-2.5 text-right text-[#006B52] dark:text-emerald-400 whitespace-nowrap">{data.col2026}</th>
                <th className="py-2 px-2.5 text-left whitespace-nowrap">{data.colTrend}</th>
                <th className="py-2 px-2.5 text-right whitespace-nowrap">{data.col2027}</th>
                <th className="py-2 px-2.5 text-right whitespace-nowrap">{data.col2028}</th>
                <th className="py-2 px-3 text-right whitespace-nowrap">{data.col2029}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800/60">
              {data.rows.map((row) => {
                const tone = row.trendTone ?? row.trend;
                const trendColorClass =
                  tone === 'up'
                    ? 'text-[#B45309] dark:text-amber-400'
                    : tone === 'down' || tone === 'improve'
                    ? 'text-[#006B52] dark:text-emerald-400'
                    : 'text-[#475569] dark:text-slate-400';

                return (
                  <tr key={row.indicator} className="hover:bg-[#F4F7F9] dark:hover:bg-slate-800/40 transition">
                    <td className="py-2 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {row.trend === 'up' && (
                          <TrendingUp
                            className={`w-3 h-3 flex-shrink-0 ${
                              tone === 'improve'
                                ? 'text-[#009B77] dark:text-emerald-400'
                                : 'text-[#D99B00] dark:text-amber-400'
                            }`}
                          />
                        )}
                        {row.trend === 'down' && <TrendingDown className="w-3 h-3 text-[#009B77] dark:text-emerald-400 flex-shrink-0" />}
                        {row.trend === 'stable' && <Minus className="w-3 h-3 text-[#003399] dark:text-sky-400 flex-shrink-0" />}
                        <span className="font-bold text-[#0F172A] dark:text-white">{row.indicator}</span>
                        <span className="text-[10px] text-[#475569] dark:text-slate-400">({row.unit})</span>
                      </div>
                    </td>
                    <td
                      className={`py-2 px-2.5 text-right font-mono-numbers font-extrabold whitespace-nowrap ${
                        row.highlight2026 ? 'text-[#006B52] dark:text-emerald-400' : 'text-[#0F172A] dark:text-slate-100'
                      }`}
                    >
                      {row.y2026}
                    </td>
                    <td className={`py-2 px-2.5 text-[11px] font-semibold whitespace-nowrap ${trendColorClass}`}>
                      <span className="inline-flex items-center gap-1">
                        <span>{row.trend === 'up' ? '▲' : row.trend === 'down' ? '▼' : '▬'}</span>
                        <span>{row.trendLabel}</span>
                      </span>
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono-numbers text-[#1E293B] dark:text-slate-300 whitespace-nowrap">
                      {row.y2027}
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono-numbers text-[#1E293B] dark:text-slate-300 whitespace-nowrap">
                      {row.y2028}
                    </td>
                    <td className="py-2 px-3 text-right font-mono-numbers text-[#1E293B] dark:text-slate-300 whitespace-nowrap">
                      {row.y2029}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. TEXTO EDITORIAL ANALÍTICO ORIGINAL (INDEXÁVEL PARA SEO E ADSENSE) */}
      <article className="bg-[#F4F7F9] dark:bg-slate-900/60 rounded-xl border border-[#E2E8F0] dark:border-slate-800/90 p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#D99B00] dark:text-amber-400 flex-shrink-0" />
          <h3 className="text-xs sm:text-sm font-bold text-[#003399] dark:text-white">
            {data.editorialTitle}
          </h3>
        </div>

        <p className="text-xs text-[#1E293B] dark:text-slate-300 leading-relaxed">
          {data.editorialP1}
        </p>

        {data.editorialHighlights && data.editorialHighlights.length > 0 && (
          <ul className="space-y-1.5 pl-1">
            {data.editorialHighlights.map((item) => {
              const colonIdx = item.indexOf(':');
              const hasLabel = colonIdx > 0;
              return (
                <li key={item} className="text-xs text-[#1E293B] dark:text-slate-300 leading-relaxed flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#009B77] dark:bg-emerald-400 flex-shrink-0" />
                  <span>
                    {hasLabel ? (
                      <>
                        <strong className="text-[#0F172A] dark:text-white">{item.slice(0, colonIdx + 1)}</strong>
                        {item.slice(colonIdx + 1)}
                      </>
                    ) : (
                      item
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {data.editorialP2 && (
          <p className="text-xs text-[#1E293B] dark:text-slate-300 leading-relaxed">
            {data.editorialP2}
          </p>
        )}

        <footer className="pt-2 border-t border-[#E2E8F0] dark:border-slate-800/80 flex items-center gap-1.5 text-[10px] text-[#475569] dark:text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-[#009B77] dark:text-emerald-400 flex-shrink-0" />
          <span>{data.footerNote}</span>
        </footer>
      </article>
    </section>
  );
};
