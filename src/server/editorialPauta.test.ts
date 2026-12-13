import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DAILY_EDITORIAL_SEED_BATCH, INITIAL_PAUTA_DATE } from '../data/dailyEditorialSeed';
import {
  createManualEditorialDraft,
  deleteEditorialItem,
  ensureDailyBatchForToday,
  generateDailyEditorialBatch,
  publishEditorialItem,
  readEditorialStore,
  unpublishEditorialItem,
  updateEditorialDraft,
} from './editorialPauta';

function makeTempStorePath(name: string): string {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dinheuro-pauta-'));
  return path.join(tmpDir, `${name}.json`);
}

test('initial daily editorial seed contains 3 text-only drafts pending manual review', () => {
  assert.equal(INITIAL_PAUTA_DATE, '2026-12-11');
  assert.equal(DAILY_EDITORIAL_SEED_BATCH.length, 3);

  for (const item of DAILY_EDITORIAL_SEED_BATCH) {
    assert.equal(item.status, 'draft');
    assert.equal('imageUrl' in item, false);
    for (const lang of ['pt', 'en', 'es'] as const) {
      const loc = item.translations[lang];
      assert.ok(loc.title.length > 20);
      assert.ok(loc.summary.length > 40);
      assert.ok(loc.source.length > 10);
      assert.ok(loc.readingTime && loc.readingTime.length > 0);
      assert.ok(loc.fullContent.length >= 6);
      assert.ok(!loc.fullContent.some((line) => /^!\[[^\]]*\]\([^)]+\)$/.test(line)));
    }
  }
});

test('editorial pauta workflow preserves draft status until manually published and supports editing, unpublishing, and deletion', async () => {
  const storePath = makeTempStorePath('workflow');
  const initial = readEditorialStore(storePath);
  assert.equal(initial.items.length, 3);
  assert.ok(initial.items.every((item) => item.status === 'draft'));

  const targetId = initial.items[0].id;

  const edited = updateEditorialDraft(
    targetId,
    {
      region: 'União Europeia',
      publishToInsights: true,
      publishToNews: false,
      pt: {
        title: 'Título revisado pela Redação DinhEuro',
        readingTime: '7 min',
      },
    },
    storePath
  );
  const editedItem = edited.items.find((i) => i.id === targetId);
  assert.ok(editedItem);
  assert.equal(editedItem.status, 'draft');
  assert.equal(editedItem.region, 'União Europeia');
  assert.equal(editedItem.publishToInsights, true);
  assert.equal(editedItem.publishToNews, false);
  assert.equal(editedItem.translations.pt.title, 'Título revisado pela Redação DinhEuro');

  const published = publishEditorialItem(
    targetId,
    { publishToInsights: true, publishToNews: true },
    storePath
  );
  const pubItem = published.items.find((i) => i.id === targetId);
  assert.ok(pubItem);
  assert.equal(pubItem.status, 'published');
  assert.equal(pubItem.publishToNews, true);
  assert.ok(pubItem.publishedAt);

  const unpublished = unpublishEditorialItem(targetId, storePath);
  assert.equal(unpublished.items.find((i) => i.id === targetId)?.status, 'draft');

  const created = createManualEditorialDraft(
    {
      region: 'Mercosul',
      tag: 'Comércio Regional & Câmbio',
      title: 'Nova pauta manual sobre corredor comercial do Mercosul',
      summary: 'Resumo objetivo sobre tarifas regionais e balança comercial.',
      source: 'MDIC e Secretaria do Mercosul',
      readingTime: '4 min',
      fullContent: ['Primeiro parágrafo analítico.', '## Análise DinhEuro', 'Conclusão.'],
    },
    storePath
  );
  assert.equal(created.items.length, 4);
  assert.equal(created.items[0].status, 'draft');

  const afterDelete = deleteEditorialItem(created.items[0].id, storePath);
  assert.equal(afterDelete.items.length, 3);
});

test('daily batch generator strips images/forbidden tech terms and always creates drafts', async () => {
  const storePath = makeTempStorePath('generate');
  const result = await generateDailyEditorialBatch('2026-12-12', {
    storePath,
    generatorFn: async () => [
      {
        slug: 'bce-decisao-juros-europa-cambio-2026',
        region: 'União Europeia',
        categories: ['Macro & Bancos Centrais'],
        translations: {
          pt: {
            tag: 'BCE & Euro',
            title: 'Decisão do BCE orienta juros europeus e paridade EUR/BRL',
            summary: 'Comunicado monetário reforça cautela sobre inflação de serviços na Zona do Euro.',
            source: 'Banco Central Europeu e Eurostat',
            readingTime: '5 min',
            fullContent: [
              '![imagem](https://example.com/fake.png)',
              'Análise elaborada sem menção a Gemini ou OpenAI sobre o Banco Central Europeu.',
              '## Impacto no câmbio',
              '• Monitoramento das taxas em Frankfurt e reflexos no real.',
            ],
          },
          en: {
            tag: 'ECB & Euro',
            title: 'ECB Decision Guides European Rates and EUR/BRL Parity',
            summary: 'Policy statement underscores caution on Eurozone services inflation.',
            source: 'European Central Bank and Eurostat',
            readingTime: '5 min',
            fullContent: ['Monetary update focusing on European inflation and EUR/BRL.', '## FX Impact', '• Rate expectations in Frankfurt.'],
          },
          es: {
            tag: 'BCE y Euro',
            title: 'Decisión del BCE guía tasas europeas y paridad EUR/BRL',
            summary: 'Comunicado monetario refuerza cautela sobre inflación de servicios.',
            source: 'Banco Central Europeo y Eurostat',
            readingTime: '5 min',
            fullContent: ['Análisis monetario sobre inflación europea y EUR/BRL.', '## Impacto cambiario', '• Expectativas de tasas en Fráncfort.'],
          },
        },
      },
    ],
  });

  assert.equal(result.generatedCount, 1);
  const newest = result.state.items[0];
  assert.equal(newest.batchDate, '2026-12-12');
  assert.equal(newest.status, 'draft');
  assert.equal('imageUrl' in newest, false);
  const body = newest.translations.pt.fullContent.join(' ');
  assert.ok(!/!\[[^\]]*\]\([^)]+\)/.test(body));
  assert.ok(!/\b(gemini|openai|anthropic|claude|chatgpt|llm)\b/i.test(body));
});

test('frontend editorial views and seed content contain zero images and zero AI/API/provider mentions', () => {
  const filesToInspect = [
    'src/components/DailyInsightsSidebar.tsx',
    'src/components/EditorialDraftReviewPanel.tsx',
    'src/views/NewsView.tsx',
    'src/views/NewsArticleDetailView.tsx',
    'src/services/editorialPautaClient.ts',
    'src/data/dailyEditorialSeed.ts',
  ];

  const forbiddenFrontendTerms =
    /\b(gemini|openai|anthropic|claude|chatgpt|llm|intelig[êe]ncia\s+artificial|artificial\s+intelligence|api\s*key|googlegena[i]?|vercel|netlify|render|heroku|github|cloudflare|vite)\b/i;

  for (const relPath of filesToInspect) {
    const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
    assert.ok(!/<img\b/i.test(content), `${relPath} must not contain <img> elements`);
    assert.ok(
      !forbiddenFrontendTerms.test(content),
      `${relPath} must not expose AI/API/build/hosting terminology on frontend`
    );
  }

  const newsViewContent = fs.readFileSync(
    path.resolve(process.cwd(), 'src/views/NewsView.tsx'),
    'utf8'
  );
  assert.ok(!newsViewContent.includes('EditorialDraftReviewPanel'));
  assert.ok(!newsViewContent.includes('Mesa Editorial'));
});

test('ensureDailyBatchForToday and generateDailyEditorialBatch fall back cleanly to local store on API errors', async () => {
  const storePath = makeTempStorePath('fallback');
  const ensured = await ensureDailyBatchForToday(storePath);
  assert.equal(ensured.items.length, 3);

  const failedResult = await generateDailyEditorialBatch('2026-12-13', {
    storePath,
    force: true,
    generatorFn: async () => {
      throw new Error('401 UNAUTHENTICATED: ACCOUNT_STATE_INVALID');
    },
  });
  assert.equal(failedResult.generatedCount, 0);
  assert.equal(failedResult.skippedReason, 'research_unavailable');
  assert.equal(failedResult.state.items.length, 3);
});
