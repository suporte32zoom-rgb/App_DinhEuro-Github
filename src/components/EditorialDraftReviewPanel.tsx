import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  FilePlus2,
  Globe2,
  Newspaper,
  RefreshCw,
  RotateCcw,
  Save,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { useI18n } from '../i18n/I18nContext';
import {
  getLocalizedRegionName,
  type EditorialPautaItem,
  type EditorialRegion,
} from '../types/editorialPauta';
import type { NewsEditorialCategory } from '../data/newsEditorialArticles';

interface EditorialDraftReviewPanelProps {
  onClose: () => void;
}

const REGIONS: EditorialRegion[] = [
  'Brasil',
  'União Europeia',
  'Mercosul',
  'EUA',
  'Global',
];

const CATEGORIES: NewsEditorialCategory[] = [
  'Macro & Bancos Centrais',
  'Macro & Câmbio',
  'Política & Fiscal',
  'Mercados & B3',
  'Infraestrutura Digital',
];

export const EditorialDraftReviewPanel: React.FC<EditorialDraftReviewPanelProps> = ({
  onClose,
}) => {
  const { lang } = useI18n();
  const {
    editorialPautaItems,
    editorialDrafts,
    lastPautaDate,
    isGeneratingPauta,
    pautaStatusMessage,
    generateDailyPauta,
    createManualDraft,
    saveEditorialDraft,
    publishEditorialDraft,
    unpublishEditorialDraft,
    discardEditorialDraft,
    openArticle,
  } = useMarket();

  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  // Edit state for active draft
  const [editRegion, setEditRegion] = useState<EditorialRegion>('Brasil');
  const [editTag, setEditTag] = useState('');
  const [editReadingTime, setEditReadingTime] = useState('5 min');
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editSource, setEditSource] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editToInsights, setEditToInsights] = useState(true);
  const [editToNews, setEditToNews] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // New manual draft state
  const [newRegion, setNewRegion] = useState<EditorialRegion>('Brasil');
  const [newTag, setNewTag] = useState('Macro & Câmbio');
  const [newReadingTime, setNewReadingTime] = useState('5 min');
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newSource, setNewSource] = useState('Redação DinhEuro');
  const [newBody, setNewBody] = useState('');
  const [newCategory, setNewCategory] = useState<NewsEditorialCategory>('Macro & Bancos Centrais');
  const [newToInsights, setNewToInsights] = useState(true);
  const [newToNews, setNewToNews] = useState(true);

  const startEditing = (item: EditorialPautaItem) => {
    const loc = item.translations[lang] || item.translations.pt;
    setEditingId(item.id);
    setEditRegion(item.region);
    setEditTag(loc.tag);
    setEditReadingTime(loc.readingTime || '5 min');
    setEditTitle(loc.title);
    setEditSummary(loc.summary);
    setEditSource(loc.source);
    setEditBody(loc.fullContent.join('\n\n'));
    setEditToInsights(item.publishToInsights);
    setEditToNews(item.publishToNews);
    setConfirmDeleteId(null);
  };

  const handleSaveEdit = async (item: EditorialPautaItem) => {
    setIsSaving(true);
    try {
      const paragraphs = editBody
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);

      const patchLoc = {
        tag: editTag.trim() || item.translations[lang].tag,
        readingTime: editReadingTime.trim() || '5 min',
        title: editTitle.trim() || item.translations[lang].title,
        summary: editSummary.trim() || item.translations[lang].summary,
        source: editSource.trim() || item.translations[lang].source,
        fullContent: paragraphs.length > 0 ? paragraphs : item.translations[lang].fullContent,
      };

      await saveEditorialDraft(item.id, {
        region: editRegion,
        publishToInsights: editToInsights,
        publishToNews: editToNews,
        [lang]: patchLoc,
      });
      setEditingId(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    const paragraphs = newBody
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
    setIsSaving(true);
    try {
      await createManualDraft({
        region: newRegion,
        tag: newTag.trim() || 'Macro & Câmbio',
        title: newTitle.trim(),
        summary: newSummary.trim(),
        source: newSource.trim() || 'Redação DinhEuro',
        readingTime: newReadingTime.trim() || '5 min',
        fullContent: paragraphs.length > 0 ? paragraphs : [newSummary.trim()],
        categories: [newCategory],
        publishToInsights: newToInsights,
        publishToNews: newToNews,
      });
      setNewTitle('');
      setNewSummary('');
      setNewBody('');
      setShowNewForm(false);
    } finally {
      setIsSaving(false);
    }
  };

  const visibleItems = editorialPautaItems.filter((item) => {
    if (statusFilter === 'draft') return item.status === 'draft';
    if (statusFilter === 'published') return item.status === 'published';
    return true;
  });

  const publishedCount = editorialPautaItems.filter((item) => item.status === 'published').length;

  return (
    <section
      aria-labelledby="editorial-pauta-panel-title"
      className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0d1627] border border-[#003399]/30 dark:border-emerald-500/35 p-5 sm:p-6 shadow-md space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#E6EEFF] dark:bg-emerald-500/15 text-[#003399] dark:text-emerald-300 border border-[#003399]/20 dark:border-emerald-500/30">
              <Newspaper className="w-3.5 h-3.5" />
              Mesa Editorial • Pauta Diária
            </span>
            {lastPautaDate && (
              <span className="text-[11px] font-medium text-[#475569] dark:text-slate-400">
                Lote de referência: {lastPautaDate}
              </span>
            )}
          </div>
          <h2
            id="editorial-pauta-panel-title"
            className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white tracking-tight"
          >
            Revisão e Publicação Manual de Matérias (Somente Texto)
          </h2>
          <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
            Novas pautas entram sempre em modo <strong>RASCUNHO · PENDENTE DE REVISÃO</strong>. Revise texto, região, linha fina e destinos antes de publicar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => generateDailyPauta(true)}
            disabled={isGeneratingPauta}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4F7F9] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 hover:border-[#003399] dark:hover:border-emerald-500 text-xs font-bold text-[#0F172A] dark:text-slate-100 transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#009B77] dark:text-emerald-400 ${isGeneratingPauta ? 'animate-spin' : ''}`} />
            <span>{isGeneratingPauta ? 'Atualizando Pauta...' : 'Atualizar Pauta do Dia'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowNewForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#003399] hover:bg-[#002266] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-xs font-bold text-white transition cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>Novo Rascunho</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar mesa editorial"
            className="p-2 rounded-xl bg-[#F4F7F9] dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {pautaStatusMessage && (
        <div className="rounded-xl bg-[#E3F7F2] dark:bg-emerald-500/10 border border-[#009B77]/30 dark:border-emerald-500/30 px-4 py-2.5 text-xs font-semibold text-[#006B52] dark:text-emerald-300">
          {pautaStatusMessage}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
            statusFilter === 'all'
              ? 'bg-[#003399] text-white dark:bg-emerald-600'
              : 'bg-[#F4F7F9] dark:bg-slate-900 text-[#475569] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-800'
          }`}
        >
          Todas ({editorialPautaItems.length})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('draft')}
          className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
            statusFilter === 'draft'
              ? 'bg-[#D99B00] text-white'
              : 'bg-[#F4F7F9] dark:bg-slate-900 text-[#475569] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-800'
          }`}
        >
          Rascunhos Pendentes ({editorialDrafts.length})
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter('published')}
          className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
            statusFilter === 'published'
              ? 'bg-[#009B77] text-white'
              : 'bg-[#F4F7F9] dark:bg-slate-900 text-[#475569] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-800'
          }`}
        >
          Publicadas ({publishedCount})
        </button>
      </div>

      {/* Create Manual Draft Form */}
      {showNewForm && (
        <form
          onSubmit={handleCreateManual}
          className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/75 border border-[#CBD5E1] dark:border-slate-700 p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
              Criar Novo Rascunho Editorial
            </h3>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="text-xs font-semibold text-[#475569] dark:text-slate-400 hover:underline cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300">Região</span>
              <select
                value={newRegion}
                onChange={(e) => setNewRegion(e.target.value as EditorialRegion)}
                className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-2 text-xs text-[#0F172A] dark:text-white"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300">Categoria</span>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as NewsEditorialCategory)}
                className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-2 text-xs text-[#0F172A] dark:text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300">Tag / Tema</span>
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-2 text-xs text-[#0F172A] dark:text-white"
                required
              />
            </label>

            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300">Tempo de leitura</span>
              <input
                type="text"
                value={newReadingTime}
                onChange={(e) => setNewReadingTime(e.target.value)}
                className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-2 text-xs text-[#0F172A] dark:text-white"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-[#334155] dark:text-slate-300">Título da Matéria</span>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Ex.: Decisão do BCE mantém juros restritivos e sustenta euro..."
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs text-[#0F172A] dark:text-white"
              required
            />
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-[#334155] dark:text-slate-300">Linha fina / Resumo</span>
            <textarea
              rows={2}
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs text-[#0F172A] dark:text-white"
              required
            />
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-[#334155] dark:text-slate-300">
              Corpo do texto (um parágrafo por linha; use ## para subtítulos e • para tópicos)
            </span>
            <textarea
              rows={6}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs text-[#0F172A] dark:text-white leading-relaxed"
              required
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300">Fontes de referência</span>
              <input
                type="text"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
                className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs text-[#0F172A] dark:text-white"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4 pt-4 text-xs text-[#334155] dark:text-slate-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newToInsights}
                  onChange={(e) => setNewToInsights(e.target.checked)}
                />
                <span>Insights do Dia</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newToNews}
                  onChange={(e) => setNewToNews(e.target.checked)}
                />
                <span>Notícias & Macro</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#009B77] hover:bg-[#007D60] text-xs font-bold text-white transition cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Salvar como Rascunho</span>
            </button>
          </div>
        </form>
      )}

      {/* List of Draft & Published Pauta Items */}
      <div className="space-y-3">
        {visibleItems.length === 0 ? (
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 p-6 text-center text-xs text-[#475569] dark:text-slate-400">
            Nenhuma matéria nesta fila. Clique em &quot;Atualizar Pauta do Dia&quot; ou crie um rascunho manual.
          </div>
        ) : (
          visibleItems.map((item) => {
            const loc = item.translations[lang] || item.translations.pt;
            const isDraft = item.status === 'draft';
            const isEditing = editingId === item.id;
            const isConfirmingDelete = confirmDeleteId === item.id;
            const regionLabel = getLocalizedRegionName(item.region, lang);

            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#F8FAFC] dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-800 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border ${
                        isDraft
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35'
                          : 'bg-[#E3F7F2] dark:bg-emerald-500/15 text-[#006B52] dark:text-emerald-300 border-[#009B77]/35 dark:border-emerald-500/30'
                      }`}
                    >
                      {isDraft ? (
                        <Clock className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {isDraft ? 'RASCUNHO · PENDENTE DE REVISÃO' : 'PUBLICADA'}
                    </span>

                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#E6EEFF] dark:bg-[#003399]/35 text-[#003399] dark:text-sky-300 border border-[#003399]/20 dark:border-sky-400/25">
                      <Globe2 className="w-3 h-3" />
                      {regionLabel}
                    </span>

                    <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-[#334155] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700">
                      {loc.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] text-[#475569] dark:text-slate-400">
                    <span>{loc.dateAuthor}</span>
                    <span>· {loc.readingTime || '5 min'}</span>
                  </div>
                </div>

                {!isEditing ? (
                  <>
                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                        {loc.title}
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                        {loc.summary}
                      </p>
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                        <strong>Fontes:</strong> {loc.source}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#475569] dark:text-slate-300">
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={item.publishToInsights}
                            onChange={(e) =>
                              saveEditorialDraft(item.id, { publishToInsights: e.target.checked })
                            }
                          />
                          <span>Insights do Dia</span>
                        </label>
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={item.publishToNews}
                            onChange={(e) =>
                              saveEditorialDraft(item.id, { publishToNews: e.target.checked })
                            }
                          />
                          <span>Notícias & Macro</span>
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:border-[#003399] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Revisar Texto</span>
                        </button>

                        {isDraft ? (
                          <button
                            type="button"
                            onClick={() =>
                              publishEditorialDraft(item.id, {
                                publishToInsights: item.publishToInsights,
                                publishToNews: item.publishToNews,
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#009B77] hover:bg-[#007D60] text-xs font-bold text-white transition cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Publicar</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => openArticle(item.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#003399] hover:bg-[#002266] text-xs font-bold text-white transition cursor-pointer"
                            >
                              <span>Abrir Matéria</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => unpublishEditorialDraft(item.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold text-[#475569] dark:text-slate-300 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Voltar p/ Rascunho</span>
                            </button>
                          </>
                        )}

                        {!isConfirmingDelete ? (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Descartar</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                discardEditorialDraft(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-xs font-bold text-white cursor-pointer"
                            >
                              Confirmar
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-semibold text-[#475569] dark:text-slate-300 cursor-pointer"
                            >
                              Não
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="space-y-1 text-xs">
                        <span className="font-semibold text-[#334155] dark:text-slate-300">Região</span>
                        <select
                          value={editRegion}
                          onChange={(e) => setEditRegion(e.target.value as EditorialRegion)}
                          className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs text-[#0F172A] dark:text-white"
                        >
                          {REGIONS.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1 text-xs">
                        <span className="font-semibold text-[#334155] dark:text-slate-300">Tag / Tema</span>
                        <input
                          type="text"
                          value={editTag}
                          onChange={(e) => setEditTag(e.target.value)}
                          className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs text-[#0F172A] dark:text-white"
                        />
                      </label>
                      <label className="space-y-1 text-xs">
                        <span className="font-semibold text-[#334155] dark:text-slate-300">Tempo de leitura</span>
                        <input
                          type="text"
                          value={editReadingTime}
                          onChange={(e) => setEditReadingTime(e.target.value)}
                          className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs text-[#0F172A] dark:text-white"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-[#334155] dark:text-slate-300">Título</span>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs text-[#0F172A] dark:text-white"
                      />
                    </label>

                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-[#334155] dark:text-slate-300">Linha fina / Resumo</span>
                      <textarea
                        rows={2}
                        value={editSummary}
                        onChange={(e) => setEditSummary(e.target.value)}
                        className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs text-[#0F172A] dark:text-white"
                      />
                    </label>

                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-[#334155] dark:text-slate-300">Fontes</span>
                      <input
                        type="text"
                        value={editSource}
                        onChange={(e) => setEditSource(e.target.value)}
                        className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-1.5 text-xs text-[#0F172A] dark:text-white"
                      />
                    </label>

                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-[#334155] dark:text-slate-300">
                        Texto completo (parágrafos separados por linha; ## subtítulo; • tópico)
                      </span>
                      <textarea
                        rows={8}
                        value={editBody}
                        onChange={(e) => setEditBody(e.target.value)}
                        className="w-full rounded-lg bg-white dark:bg-slate-950 border border-[#CBD5E1] dark:border-slate-700 px-3 py-2 text-xs text-[#0F172A] dark:text-white leading-relaxed"
                      />
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-4 text-xs text-[#334155] dark:text-slate-300">
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editToInsights}
                            onChange={(e) => setEditToInsights(e.target.checked)}
                          />
                          <span>Insights do Dia</span>
                        </label>
                        <label className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editToNews}
                            onChange={(e) => setEditToNews(e.target.checked)}
                          />
                          <span>Notícias & Macro</span>
                        </label>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold text-[#475569] dark:text-slate-300 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => handleSaveEdit(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#003399] hover:bg-[#002266] text-xs font-bold text-white cursor-pointer disabled:opacity-60"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Salvar Rascunho</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
