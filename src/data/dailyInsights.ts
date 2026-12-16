import type { SupportedLanguage } from '../i18n/translations';

export interface DailyInsightLocalized {
  tag: string;
  title: string;
  seoTitle?: string;
  summary: string;
  seoDescription?: string;
  dateAuthor: string;
  source: string;
  imageAlt: string;
  readingTime?: string;
  keywords?: string[];
  fullContent: string[];
}

export interface DailyInsightItem {
  id: string;
  isoDate?: string;
  imageUrl?: string;
  translations: Record<SupportedLanguage, DailyInsightLocalized>;
}

export const MAX_DAILY_INSIGHTS = 12;

export const DAILY_INSIGHTS_UI_COPY: Record<
  SupportedLanguage,
  {
    sectionTitle: string;
    sectionBadge: string;
    readMoreLabel: string;
    sourceLabel: string;
    closeModalLabel: string;
    editorialNote: string;
  }
> = {
  pt: {
    sectionTitle: 'Insights do Dia',
    sectionBadge: 'Editorial DinhEuro',
    readMoreLabel: 'Ler síntese',
    sourceLabel: 'Fonte de referência',
    closeModalLabel: 'Fechar leitura',
    editorialNote: 'Sínteses analíticas sobre câmbio, bolsas e comércio exterior • Redação DinhEuro',
  },
  en: {
    sectionTitle: 'Daily Insights',
    sectionBadge: 'DinhEuro Editorial',
    readMoreLabel: 'Read synthesis',
    sourceLabel: 'Reference source',
    closeModalLabel: 'Close article',
    editorialNote: 'Analytical briefs on FX, global equities, and foreign trade • DinhEuro Editorial',
  },
  es: {
    sectionTitle: 'Insights del Día',
    sectionBadge: 'Editorial DinhEuro',
    readMoreLabel: 'Leer síntesis',
    sourceLabel: 'Fuente de referencia',
    closeModalLabel: 'Cerrar lectura',
    editorialNote: 'Síntesis analíticas sobre divisas, bolsas y comercio exterior • Redacción DinhEuro',
  },
};

export const DAILY_INSIGHTS_ITEMS: DailyInsightItem[] = [
  {
    id: 'mercado-europa-stoxx-600-quinta-queda-libra-minima-2026',
    isoDate: '2026-12-16',
    translations: {
      pt: {
        tag: 'Mercados Internacionais & Europa',
        title:
          'Mercado da Europa hoje: STOXX 600 caminha para quinta queda e libra atinge mínima de 20 meses',
        seoTitle: 'STOXX 600 caminha para quinta queda e libra cai em 20 meses',
        summary:
          'As bolsas europeias caminham para sua quinta queda consecutiva nesta quarta-feira (16), com o índice pan-europeu STOXX 600 recuando cerca de 0,6% e operando nas mínimas de quase três semanas. O movimento reflete a desaceleração da atividade econômica na Zona do Euro, dúvidas sobre o retorno dos investimentos em inteligência artificial e a cautela antes das decisões de política monetária, enquanto os títulos curtos avançam e a libra esterlina atinge a mínima em 20 meses após dados de inflação no Reino Unido.',
        seoDescription:
          'Bolsas europeias recuam com desaceleração na Zona do Euro e dúvidas sobre IA; títulos curtos avançam ante o BCE e libra atinge mínima de 20 meses.',
        dateAuthor: '16/12/2026 • Redação DinhEuro',
        source:
          'Fechamento parcial do STOXX 600, indicadores de atividade da Zona do Euro, Banco Central Europeu (BCE) e Banco da Inglaterra (BoE)',
        readingTime: '5 min',
        keywords: [
          'stoxx 600 quinta queda europa',
          'zona do euro atividade dezembro 2026',
          'titulos curtos bce juros europa',
          'libra esterlina minima 20 meses boe',
          'mercados europeus inteligencia artificial',
        ],
        imageAlt: '',
        fullContent: [
          'Os mercados financeiros da Europa atravessam uma quarta-feira (16) marcada pela aversão ao risco, com o índice pan-europeu STOXX 600 recuando cerca de 0,6% e caminhando para a quinta queda consecutiva diante de dúvidas sobre investimentos em IA e cautela pré-bancos centrais.',
          '## Zona do Euro desacelera e impulsiona títulos curtos',
          'Dados divulgados hoje confirmam perda de tração na economia da Zona do Euro em dezembro, levando os títulos soberanos curtos a avançarem diante da reavaliação sobre o espaço do Banco Central Europeu (BCE) para manter juros restritivos.',
          '## Libra esterlina atinge mínima de 20 meses',
          'Após dados de inflação estável no Reino Unido, investidores reforçaram apostas de postura mais branda do Banco da Inglaterra (BoE), levando a libra à menor cotação em 20 meses.',
        ],
      },
      en: {
        tag: 'International Markets & Europe',
        title:
          'European Markets Today: STOXX 600 Heads for Fifth Straight Drop as Pound Hits 20-Month Low',
        seoTitle: 'STOXX 600 Eyes Fifth Straight Loss as Pound Hits 20-Month Low',
        summary:
          'European equities are heading for a fifth straight loss this Wednesday (December 16), with the pan-European STOXX 600 down roughly 0.6% near three-week lows. The pullback reflects slowing Eurozone business activity, doubts over returns on AI investments, and caution ahead of central bank rate decisions, while short-dated bonds advance and sterling hits a 20-month low after UK inflation data.',
        seoDescription:
          'European equities slide on Eurozone slowdown and AI return concerns, short-dated sovereign bonds rally ahead of the ECB, and sterling hits a 20-month low.',
        dateAuthor: 'Dec 16, 2026 • DinhEuro Editorial',
        source:
          'Pan-European STOXX 600 trading, Eurozone activity data, European Central Bank (ECB), and Bank of England (BoE)',
        readingTime: '5 min',
        keywords: [
          'stoxx 600 fifth straight decline',
          'eurozone economic slowdown december 2026',
          'short dated european bonds ecb',
          'british pound 20 month low boe',
          'european markets ai caution',
        ],
        imageAlt: '',
        fullContent: [
          'European financial markets face heightened risk aversion on Wednesday (December 16), as the STOXX 600 drops roughly 0.6% toward a fifth consecutive decline amid AI valuation scrutiny and central bank caution.',
          '## Eurozone Slowdown Lifts Short-Dated Bonds',
          'Fresh December data confirmed softer business momentum across the Eurozone, driving gains in short-dated sovereign bonds as traders reassess how restrictive the European Central Bank (ECB) can remain.',
          '## Sterling Drops to 20-Month Low on Flat UK Inflation',
          'Steady UK inflation readings boosted expectations that the Bank of England (BoE) may adopt a softer policy stance ahead, sending the pound to its weakest level in 20 months.',
        ],
      },
      es: {
        tag: 'Mercados Internacionales y Europa',
        title:
          'Mercados de Europa hoy: el STOXX 600 se encamina a su quinta caída y la libra toca mínimos de 20 meses',
        seoTitle: 'STOXX 600 suma cinco caídas y la libra toca mínimo de 20 meses',
        summary:
          'Las bolsas europeas se encaminan a su quinta caída consecutiva este miércoles (16), con el índice paneuropeo STOXX 600 retrocediendo cerca de un 0,6% en mínimos de casi tres semanas. El movimiento refleja la desaceleración económica de la Eurozona, dudas sobre el retorno de la inversión en IA y cautela ante los bancos centrales, mientras suben los bonos cortos y la libra esterlina cae a mínimos de 20 meses tras datos de inflación en Reino Unido.',
        seoDescription:
          'Las bolsas europeas retroceden por desaceleración de la Eurozona y cautela en IA; bonos cortos suben ante el BCE y la libra esterlina cae a mínimos de 20 meses.',
        dateAuthor: '16/12/2026 • Redacción DinhEuro',
        source:
          'Cotización del índice STOXX 600, datos de actividad de la Eurozona, Banco Central Europeo (BCE) y Banco de Inglaterra (BoE)',
        readingTime: '5 min',
        keywords: [
          'stoxx 600 quinta caida europa',
          'eurozona desaceleracion diciembre 2026',
          'bonos cortos europeos bce',
          'libra esterlina minimo 20 meses boe',
          'mercados europeos inteligencia artificial',
        ],
        imageAlt: '',
        fullContent: [
          'Los mercados financieros europeos transitan un miércoles (16) marcado por la aversión al riesgo, con el STOXX 600 cediendo cerca de un 0,6% hacia su quinta pérdida seguida por dudas sobre IA y cautela monetaria.',
          '## Desaceleración en la Eurozona impulsa bonos cortos',
          'Los datos de diciembre confirmaron menor dinamismo económico en la Eurozona, favoreciendo a la deuda soberana de corto plazo ante la revisión de expectativas para el Banco Central Europeo (BCE).',
          '## La libra esterlina cae a mínimos de 20 meses',
          'Tras lecturas de inflación estable en Reino Unido, el mercado aumentó apuestas por un tono más flexible del Banco de Inglaterra (BoE), llevando a la libra a su menor nivel en 20 meses.',
        ],
      },
    },
  },
  {
    id: 'mercado-eua-futuros-tecnologia-treasuries-ouro-3700-2026',
    isoDate: '2026-12-16',
    translations: {
      pt: {
        tag: 'Mercados Globais & Wall Street',
        title:
          'Mercado dos EUA hoje: futuros avançam com tecnologia, Treasuries estabilizam e ouro testa US$ 3.700',
        seoTitle: 'Futuros dos EUA sobem com tecnologia e ouro testa US$ 3.700',
        summary:
          'Os índices futuros dos Estados Unidos operam em alta nesta manhã, impulsionados pela recuperação das ações de tecnologia após perdas recentes em Wall Street. Enquanto os rendimentos dos Treasuries se estabilizam antes da divulgação dos dados de vendas no varejo, o ouro avança e volta a testar a resistência próxima de US$ 3.700 por onça-troy, apoiado pela busca por proteção e pela realização de lucros no dólar.',
        seoDescription:
          'Índices futuros de Wall Street avançam com tecnologia, rendimentos dos Treasuries se estabilizam antes do varejo e ouro testa US$ 3.700 por onça-troy.',
        dateAuthor: '16/12/2026 • Redação DinhEuro',
        source:
          'Mercados futuros de Nova York (Nasdaq 100, S&P 500 e Dow Jones), Tesouro dos EUA e cotações internacionais do ouro',
        readingTime: '5 min',
        keywords: [
          'futuros eua nasdaq sp500 tecnologia',
          'treasuries vendas no varejo fed',
          'ouro testa 3700 onca troy',
          'wall street dezembro 2026 dolar',
          'mercados globais safe haven',
        ],
        imageAlt: '',
        fullContent: [
          'O mercado financeiro norte-americano iniciou a quarta-feira (16) em compasso de ajuste e cautela seletiva. Os contratos futuros ligados a Nasdaq 100, S&P 500 e Dow Jones operam em alta, liderados pela recuperação das ações de tecnologia e semicondutores.',
          '## Treasuries estáveis antes das vendas no varejo',
          'Os rendimentos dos títulos do Tesouro dos EUA operam próximos da estabilidade enquanto investidores aguardam o relatório oficial de vendas no varejo, indicador central para calibrar as expectativas em torno dos juros do Federal Reserve.',
          '## Ouro testa resistência próxima a US$ 3.700',
          'No mercado de commodities metálicas, o ouro avança apoiado pela busca por proteção (safe haven) e pela realização de lucros no dólar, embora encontre resistência diante dos juros reais elevados nos Estados Unidos.',
        ],
      },
      en: {
        tag: 'Global Markets & Wall Street',
        title:
          'U.S. Markets Today: Futures Rise on Tech Recovery, Treasuries Steady, and Gold Tests $3,700',
        seoTitle: 'U.S. Futures Rise on Tech Rebound While Gold Tests $3,700',
        summary:
          'U.S. stock index futures trade higher this morning, lifted by a rebound in technology shares following recent Wall Street losses. While Treasury yields stabilize ahead of retail sales data, gold advances to retest resistance near US$ 3,700 per troy ounce, supported by safe-haven demand and profit-taking in the U.S. dollar.',
        seoDescription:
          'Wall Street futures gain on technology shares, U.S. Treasury yields steady ahead of retail sales data, and spot gold tests US$ 3,700 per troy ounce.',
        dateAuthor: 'Dec 16, 2026 • DinhEuro Editorial',
        source:
          'New York equity futures (Nasdaq 100, S&P 500, and Dow Jones), U.S. Treasury market, and global bullion benchmarks',
        readingTime: '5 min',
        keywords: [
          'us stock futures nasdaq sp500 tech',
          'treasury yields retail sales fed',
          'gold tests 3700 troy ounce',
          'wall street december 2026 dollar',
          'global markets safe haven',
        ],
        imageAlt: '',
        fullContent: [
          'U.S. financial markets opened Wednesday (December 16) in selective consolidation mode, with futures tied to the Nasdaq 100, S&P 500, and Dow Jones trading higher on a rebound across technology and semiconductor shares.',
          '## Treasury Yields Hold Steady Ahead of Retail Sales',
          'U.S. Treasury yields are hovering near flat levels as bond investors await official retail sales figures—a key gauge of consumer resilience and future Federal Reserve policy.',
          '## Gold Retests US$ 3,700 Resistance',
          'Bullion prices moved higher toward US$ 3,700 per troy ounce on safe-haven demand and mild dollar profit-taking, though upside remains tempered by elevated real interest rates in the United States.',
        ],
      },
      es: {
        tag: 'Mercados Globales y Wall Street',
        title:
          'Mercados de EE. UU. hoy: futuros avanzan con tecnología, Treasuries se estabilizan y el oro prueba US$ 3.700',
        seoTitle: 'Futuros de EE. UU. suben con tecnología y oro prueba US$ 3.700',
        summary:
          'Los futuros bursátiles de Estados Unidos operan al alza esta mañana, impulsados por la recuperación de las acciones tecnológicas tras pérdidas recientes en Wall Street. Mientras los rendimientos de los Treasuries se estabilizan antes de las ventas minoristas, el oro avanza y vuelve a probar la resistencia cercana a US$ 3.700 por onza troy.',
        seoDescription:
          'Los futuros de Wall Street avanzan con acciones tecnológicas, los Treasuries se estabilizan antes de ventas minoristas y el oro prueba US$ 3.700 por onza troy.',
        dateAuthor: '16/12/2026 • Redacción DinhEuro',
        source:
          'Futuros de Nueva York (Nasdaq 100, S&P 500 y Dow Jones), Tesoro de EE. UU. y cotizaciones internacionales del oro',
        readingTime: '5 min',
        keywords: [
          'futuros eeuu nasdaq sp500 tecnologia',
          'treasuries ventas minoristas fed',
          'oro prueba 3700 onza troy',
          'wall street diciembre 2026 dolar',
          'mercados globales refugio',
        ],
        imageAlt: '',
        fullContent: [
          'El mercado financiero estadounidense inició el miércoles (16) con ajustes selectivos, con los futuros del Nasdaq 100, S&P 500 y Dow Jones en alza gracias al repunte técnico de tecnología y semiconductores.',
          '## Treasuries estables antes de ventas minoristas',
          'Los rendimientos de los bonos del Tesoro estadounidense operan próximos a la estabilidad mientras los operadores aguardan el dato oficial de ventas minoristas para calibrar las tasas de la Reserva Federal.',
          '## El oro vuelve a probar los US$ 3.700',
          'El metal precioso avanza apoyado en la búsqueda de refugio y la toma de ganancias en el dólar, aunque las tasas reales altas en EE. UU. moderan subidas más rápidas.',
        ],
      },
    },
  },
  {
    id: 'banco-central-chile-eleva-juros-4-75-pressoes-inflacionarias-2026',
    isoDate: '2026-12-16',
    translations: {
      pt: {
        tag: 'Economia Internacional & América Latina',
        title:
          'Banco Central do Chile eleva taxa básica de juros para 4,75% ao ano diante de pressões inflacionárias',
        seoTitle: 'Banco Central do Chile sobe juros para 4,75% ao ano com inflação',
        summary:
          'O conselho do Banco Central do Chile elevou sua taxa básica de juros (Tasa de Política Monetaria — TPM) em 25 pontos-base, levando o juro referencial do país para 4,75% ao ano. A decisão responde à persistência das pressões inflacionárias nas economias andinas e veio acompanhada da publicação do Relatório de Política Monetária (IPoM) de dezembro, que atualizou as projeções de inflação e crescimento econômico para o Chile.',
        seoDescription:
          'Banco Central do Chile eleva a taxa básica TPM em 25 bps para 4,75% ao ano e publica o IPoM de dezembro com projeções para inflação, câmbio e América Latina.',
        dateAuthor: '16/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Chile (Comunicado TPM e Relatório IPoM de dezembro de 2026) e Banco Central do Brasil',
        readingTime: '5 min',
        keywords: [
          'banco central do chile juros 4 75',
          'tpm chile dezembro 2026 ipom',
          'inflacao economia andina peso chileno cobre',
          'politica monetaria america latina selic',
          'economia internacional dezembro 2026',
        ],
        imageAlt: '',
        fullContent: [
          'O Banco Central do Chile (BCCh) confirmou as expectativas do mercado financeiro latino-americano e anunciou o aumento de 0,25 ponto percentual (25 pontos-base) na taxa básica de juros do país, que passou de 4,50% para 4,75% ao ano.',
          '## Por que o Banco Central do Chile subiu os juros para 4,75%?',
          'A decisão reflete a persistência inflacionária em energia, tarifas e serviços, além de pressões cambiais ligadas aos juros elevados nos Estados Unidos e à volatilidade do cobre, dificultando a convergência à meta oficial de 3,0%.',
          '## Relatório IPoM e impacto na América Latina e no Brasil',
          'Junto do Relatório de Política Monetária (IPoM) de dezembro, a alta chilena reforça a postura prudente dos bancos centrais latino-americanos — incluindo o Banco Central do Brasil com a Selic em 13,75% — diante de inflação resiliente e cautela fiscal.',
        ],
      },
      en: {
        tag: 'International Economy & Latin America',
        title:
          'Central Bank of Chile Raises Policy Rate to 4.75% per Year Amid Inflationary Pressures',
        seoTitle: 'Central Bank of Chile Hikes Rate to 4.75% Amid Inflation Pressure',
        summary:
          'The Central Bank of Chile’s board raised its Monetary Policy Rate (TPM) by 25 basis points to 4.75% per year. The move addresses persistent inflation across Andean economies and coincided with the release of December’s Monetary Policy Report (IPoM), updating inflation and growth projections for Chile.',
        seoDescription:
          'Central Bank of Chile raises its benchmark TPM rate by 25 bps to 4.75% per year and releases its December Monetary Policy Report (IPoM) updating inflation outlooks.',
        dateAuthor: 'Dec 16, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Chile (TPM Statement and December 2026 IPoM Report) and Central Bank of Brazil',
        readingTime: '5 min',
        keywords: [
          'central bank of chile rate 4 75',
          'chile tpm december 2026 ipom',
          'andean inflation chilean peso copper',
          'latin america monetary policy selic',
          'international economy december 2026',
        ],
        imageAlt: '',
        fullContent: [
          'The Central Bank of Chile (BCCh) met Latin American market expectations by raising its benchmark policy rate by 25 basis points, lifting it from 4.50% to 4.75% per year.',
          '## Why Chile’s Central Bank Lifted Rates to 4.75%',
          'Persistent pass-through from energy, regulated tariffs, and services kept consumer inflation above pace for the 3.0% target, while high U.S. interest rates and copper volatility required a wider rate differential to support the Chilean peso.',
          '## December IPoM and Regional Implications for Brazil',
          'Accompanied by the December Monetary Policy Report (IPoM), the hike underscores cautious monetary stewardship across Latin America—including Brazil’s Selic at 13.75%—limiting room for aggressive cuts in early 2027.',
        ],
      },
      es: {
        tag: 'Economía Internacional y América Latina',
        title:
          'Banco Central de Chile eleva la tasa de interés de referencia a 4,75% anual ante presiones inflacionarias',
        seoTitle: 'Banco Central de Chile sube tasa a 4,75% anual por inflación',
        summary:
          'El consejo del Banco Central de Chile elevó su Tasa de Política Monetaria (TPM) en 25 puntos base, llevándola al 4,75% anual. La medida responde a la persistencia de presiones inflacionarias en las economías andinas y coincidió con la publicación del Informe de Política Monetaria (IPoM) de diciembre, que actualizó las proyecciones de inflación y crecimiento.',
        seoDescription:
          'El Banco Central de Chile eleva su tasa TPM en 25 pb hasta 4,75% anual y publica el IPoM de diciembre con proyecciones de inflación y crecimiento regional.',
        dateAuthor: '16/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Chile (Comunicado TPM e Informe IPoM de diciembre de 2026) y Banco Central de Brasil',
        readingTime: '5 min',
        keywords: [
          'banco central de chile tasa 4 75',
          'tpm chile diciembre 2026 ipom',
          'inflacion andina peso chileno cobre',
          'politica monetaria america latina selic',
          'economia internacional diciembre 2026',
        ],
        imageAlt: '',
        fullContent: [
          'El Banco Central de Chile (BCCh) confirmó las expectativas del mercado financiero latinoamericano al anunciar un alza de 25 puntos base en su tasa de referencia, pasando de 4,50% a 4,75% anual.',
          '## Por qué el Banco Central de Chile subió la tasa al 4,75%',
          'El traspaso de costos en energía, tarifas reguladas y servicios mantuvo el IPC por encima del ritmo deseado hacia la meta del 3,0%, mientras tasas altas en EE. UU. y la volatilidad del cobre exigieron mayor diferencial para el peso chileno.',
          '## Informe IPoM de diciembre e impacto en América Latina y Brasil',
          'Junto al IPoM de diciembre, la decisión chilena refuerza la cautela de los bancos centrales latinoamericanos —incluida la Selic brasileña en 13,75%— ante una inflación resiliente al inicio de 2027.',
        ],
      },
    },
  },
  {
    id: 'ibovespa-recua-162-mil-pontos-ata-copom-commodities-2026',
    isoDate: '2026-12-16',
    translations: {
      pt: {
        tag: 'Mercados & Política Monetária',
        title:
          'Ibovespa recua 0,66% aos 162.465 pontos com ata do Copom e pressão sobre commodities',
        seoTitle: 'Ibovespa recua aos 162.465 pontos após ata do Copom e commodities',
        summary:
          'O Ibovespa encerrou em queda de 0,66%, fechando aos 162.465 pontos e engatando sua quarta perda consecutiva na B3. O recuo foi puxado pela desvalorização das ações de grandes bancos e de empresas ligadas a commodities, como o petróleo, após a divulgação da ata do Copom, na qual o Banco Central reforçou a manutenção da taxa Selic em 13,75% ao ano por um período prolongado.',
        seoDescription:
          'Ibovespa fecha em queda de 0,66% aos 162.465 pontos após ata do Copom reforçar Selic a 13,75% ao ano e queda do petróleo pressionar commodities.',
        dateAuthor: '16/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Brasil (Ata do Copom), B3 (Brasil, Bolsa, Balcão) e mercado internacional de commodities',
        readingTime: '5 min',
        keywords: [
          'ibovespa recua 162465 pontos',
          'ata do copom selic 13 75',
          'grandes bancos b3 juros altos',
          'petroleo commodities ibovespa',
          'cautela fiscal banco central brasil',
        ],
        imageAlt: '',
        fullContent: [
          'O mercado financeiro brasileiro encerrou a última sessão sob forte aversão ao risco, acumulando quatro pregões seguidos no campo negativo. O Ibovespa recuou 0,66%, encerrando aos 162.465 pontos.',
          '## O recado da ata do Copom: Selic em 13,75% ao ano por mais tempo',
          'Na ata da última reunião, o Banco Central adotou tom firme ao avaliar o balanço de riscos para a inflação, reforçando a manutenção da taxa Selic em 13,75% ao ano diante de incertezas fiscais e do cenário externo desafiador.',
          '## Pressão sobre grandes bancos, petróleo e commodities',
          'Com juros restritivos elevando o custo do crédito e o risco de inadimplência, os grandes bancos registraram realização de lucros, enquanto a queda do petróleo internacional pesou sobre as exportadoras de commodities na B3.',
        ],
      },
      en: {
        tag: 'Markets & Monetary Policy',
        title:
          'Ibovespa Falls 0.66% to 162,465 Points on Copom Minutes and Commodity Pressure',
        seoTitle: 'Ibovespa Drops to 162,465 Points on Copom Minutes and Commodities',
        summary:
          'Brazil’s Ibovespa declined 0.66% to close at 162,465 points, marking its fourth consecutive loss on the B3. Selling was led by major banks and commodity exporters such as oil producers after the Central Bank’s Copom minutes reinforced keeping the Selic policy rate at 13.75% per year for an extended period.',
        seoDescription:
          'Ibovespa falls 0.66% to 162,465 points after Copom minutes reinforce Selic at 13.75% and weaker crude oil prices weigh on B3 commodity shares.',
        dateAuthor: 'Dec 16, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Brazil (Copom Minutes), B3 Exchange, and international commodity markets',
        readingTime: '5 min',
        keywords: [
          'ibovespa 162465 points',
          'copom minutes selic 13 75',
          'brazilian banks high interest rates',
          'oil commodities b3 pressure',
          'brazil fiscal uncertainty central bank',
        ],
        imageAlt: '',
        fullContent: [
          'Brazilian equities ended the latest session under heightened risk aversion, logging a fourth straight decline as the benchmark Ibovespa fell 0.66% to close at 162,465 points.',
          '## Copom Minutes Signal Selic at 13.75% for Longer',
          'In the minutes of its latest policy meeting, the Central Bank of Brazil struck a firm tone on inflation risks, underscoring the need to hold the Selic benchmark rate at 13.75% amid fiscal uncertainty and challenging global financial conditions.',
          '## Major Banks and Oil Exporters Lead B3 Losses',
          'Prolonged restrictive rates raise credit costs and delinquency risks, weighing on major bank shares, while softer international crude oil prices dragged down commodity exporters on the São Paulo exchange.',
        ],
      },
      es: {
        tag: 'Mercados y Política Monetaria',
        title:
          'El Ibovespa retrocede 0,66% hasta los 162.465 puntos tras acta del Copom y presión en commodities',
        seoTitle: 'El Ibovespa cae a 162.465 puntos tras acta del Copom y commodities',
        summary:
          'El Ibovespa cerró con una baja del 0,66%, en los 162.465 puntos, acumulando su cuarta caída consecutiva en la B3. El retroceso fue impulsado por grandes bancos y exportadoras de materias primas, como el petróleo, tras el acta del Copom en la que el Banco Central reafirmó la tasa Selic en 13,75% anual por un período prolongado.',
        seoDescription:
          'El Ibovespa cae 0,66% a 162.465 puntos tras el acta del Copom con la Selic en 13,75% y el retroceso del petróleo en el mercado global.',
        dateAuthor: '16/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Brasil (Acta del Copom), B3 (Bolsa de Brasil) y mercados internacionales de materias primas',
        readingTime: '5 min',
        keywords: [
          'ibovespa cae 162465 puntos',
          'acta copom selic 13 75',
          'bancos brasil tasas altas b3',
          'petroleo commodities ibovespa',
          'cautela fiscal banco central brasil',
        ],
        imageAlt: '',
        fullContent: [
          'El mercado financiero brasileño cerró la última sesión con fuerte aversión al riesgo, acumulando cuatro jornadas seguidas en terreno negativo, con el Ibovespa cayendo 0,66% hasta los 162.465 puntos.',
          '## Mensaje del acta del Copom: Selic en 13,75% anual por más tiempo',
          'En el acta de su última reunión, el Banco Central adoptó un tono firme frente a los riesgos inflacionarios, reforzando la permanencia de la tasa Selic en 13,75% ante la incertidumbre fiscal y un entorno externo exigente.',
          '## Presión sobre grandes bancos y sector petrolero en la B3',
          'Las tasas restrictivas encarecen el crédito y elevan el riesgo de morosidad, afectando a las entidades bancarias, mientras el retroceso del crudo presionó a las exportadoras de commodities.',
        ],
      },
    },
  },
  {
    id: 'ibovespa-queda-165-mil-pontos-vale-minerio-ferro',
    isoDate: '2026-12-14',
    translations: {
      pt: {
        tag: 'Mercados & Bolsa Brasileira',
        title:
          'Ibovespa opera em queda abaixo dos 165 mil pontos pressionado por Vale e minério de ferro',
        seoTitle: 'Ibovespa cai abaixo dos 165 mil pontos com Vale e minério de ferro',
        summary:
          'O Ibovespa opera em queda nesta segunda-feira (14), trabalhando abaixo do patamar psicológico dos 165 mil pontos. O desempenho negativo da bolsa brasileira reflete a forte desvalorização das ações da Vale (VALE3) e das siderúrgicas, que acompanham o terceiro recuo seguido dos contratos futuros do minério de ferro na China, além da cautela persistente com o setor petrolífero e o cenário fiscal doméstico.',
        seoDescription:
          'Ibovespa opera em queda abaixo dos 165 mil pontos nesta segunda-feira (14), pressionado pelo recuo da Vale, baixa do minério de ferro na China e setor petrolífero.',
        dateAuthor: '14/12/2026 • Redação DinhEuro',
        source:
          'B3 (Brasil, Bolsa, Balcão), Bolsa de Commodities de Dalian (DCE), Bolsa de Cingapura (SGX), Congresso Nacional e Federal Reserve',
        readingTime: '5 min',
        keywords: [
          'ibovespa queda 165 mil pontos',
          'vale vale3 minerio de ferro dalian cingapura',
          'csna3 usim5 siderurgicas b3',
          'petrobras petr4 prio3 petroleo',
          'ajuste fiscal pec dolar 5 75',
        ],
        imageAlt: '',
        fullContent: [
          'O principal índice da bolsa de valores brasileira (B3) iniciou a semana sob pressão vendedora. Nos primeiros negócios desta segunda-feira (14), o Ibovespa recuava cerca de 0,18%, operando aos 164.877 pontos e perdendo o suporte dos 165 mil pontos registrado no fechamento anterior.',
          '## Queda do minério de ferro na China derruba Vale e siderúrgicas',
          'Os contratos futuros do minério de ferro recuaram pelo terceiro pregão consecutivo em Dalian (-3,05%, a 619 iuanes ou US$ 92,65/t) e Cingapura (-2,24%, a US$ 85,55/t, menor patamar desde novembro de 2022), puxando para baixo Vale (VALE3, -1,72% a R$ 56,99), CSN (CSNA3, -3,53% a R$ 2,73) e Usiminas (USIM5, -1,33% a R$ 4,46).',
          '## Petróleo e agenda fiscal mantêm cautela na B3',
          'Além do recuo das mineradoras, incertezas no petróleo sobre oferta global em 2027 limitam Petrobras (PETR4) e Prio (PRIO3), enquanto o mercado acompanha a tramitação do ajuste fiscal no Congresso e o dólar na faixa de R$ 5,75.',
        ],
      },
      en: {
        tag: 'Markets & Brazilian Equities',
        title:
          'Ibovespa Trades Lower Below 165,000 Points Pressured by Vale and Iron Ore',
        seoTitle: 'Ibovespa Drops Below 165,000 Points on Vale and Iron Ore Decline',
        summary:
          'Brazil’s benchmark Ibovespa trades lower this Monday (December 14), slipping below the psychological 165,000-point mark. Weakness across São Paulo equities reflects sharp declines in Vale (VALE3) and steelmakers following a third straight drop in Chinese iron ore futures, alongside caution over oil producers and domestic fiscal policy.',
        seoDescription:
          'Ibovespa trades lower below 165,000 points on Monday (Dec 14), pressured by Vale losses, falling iron ore futures in China, and oil-sector caution.',
        dateAuthor: 'Dec 14, 2026 • DinhEuro Editorial',
        source:
          'B3 Exchange, Dalian Commodity Exchange (DCE), Singapore Exchange (SGX), National Congress of Brazil, and Federal Reserve',
        readingTime: '5 min',
        keywords: [
          'ibovespa below 165000 points',
          'vale vale3 iron ore dalian singapore',
          'csna3 usim5 brazilian steelmakers b3',
          'petrobras petr4 prio3 oil sector',
          'brazil fiscal adjustment usd brl 5 75',
        ],
        imageAlt: '',
        fullContent: [
          'Brazil’s main equity benchmark (B3) opened the week under selling pressure. In early Monday trading (December 14), the Ibovespa fell roughly 0.18% to 164,877 points, slipping below the 165,000-point support level held at the prior close.',
          '## Iron Ore Slide in China Pulls Down Vale and Steelmakers',
          'Iron ore futures declined for a third straight session in Dalian (-3.05% to 619 yuan, roughly US$ 92.65/t) and Singapore (-2.24% to US$ 85.55/t, the lowest level since November 2022), dragging Vale (VALE3, -1.72% to R$ 56.99), CSN (CSNA3, -3.53% to R$ 2.73), and Usiminas (USIM5, -1.33% to R$ 4.46).',
          '## Oil Sector and Fiscal Agenda Keep B3 Cautious',
          'Alongside mining losses, mixed crude signals around 2027 global supply weigh on Petrobras (PETR4) and Prio (PRIO3), while investors track fiscal adjustment votes in Congress and USD/BRL near R$ 5.75.',
        ],
      },
      es: {
        tag: 'Mercados y Bolsa Brasileña',
        title:
          'El Ibovespa opera a la baja bajo los 165 mil puntos presionado por Vale y el mineral de hierro',
        seoTitle: 'El Ibovespa cae bajo los 165 mil puntos por Vale y mineral de hierro',
        summary:
          'El Ibovespa opera con pérdidas este lunes (14), por debajo del umbral psicológico de los 165 mil puntos. El desempeño negativo refleja la caída de Vale (VALE3) y las siderúrgicas tras el tercer retroceso seguido del mineral de hierro en China, junto con la cautela sobre el sector petrolero y el escenario fiscal interno.',
        seoDescription:
          'El Ibovespa opera a la baja bajo los 165 mil puntos este lunes (14), presionado por el retroceso de Vale, la caída del mineral de hierro en China y el sector petrolero.',
        dateAuthor: '14/12/2026 • Redacción DinhEuro',
        source:
          'B3 (Bolsa de Brasil), Bolsa de Materias Primas de Dalian (DCE), Bolsa de Singapur (SGX), Congreso Nacional y Reserva Federal',
        readingTime: '5 min',
        keywords: [
          'ibovespa cae bajo 165 mil puntos',
          'vale vale3 mineral de hierro dalian singapur',
          'csna3 usim5 siderurgicas b3',
          'petrobras petr4 prio3 petroleo',
          'ajuste fiscal brasil dolar 5 75',
        ],
        imageAlt: '',
        fullContent: [
          'El principal índice bursátil de Brasil (B3) inició la semana bajo presión vendedora. En las primeras operaciones de este lunes (14), el Ibovespa cedía cerca de 0,18% hasta los 164.877 puntos, perdiendo el soporte de los 165 mil puntos del cierre previo.',
          '## La caída del mineral de hierro en China arrastra a Vale y siderúrgicas',
          'Los futuros del mineral de hierro retrocedieron por tercera sesión seguida en Dalian (-3,05% a 619 yuanes, unos US$ 92,65/t) y Singapur (-2,24% a US$ 85,55/t, mínimo desde noviembre de 2022), golpeando a Vale (VALE3, -1,72% a R$ 56,99), CSN (CSNA3, -3,53% a R$ 2,73) y Usiminas (USIM5, -1,33% a R$ 4,46).',
          '## Presión petrolera y cautela fiscal en la B3',
          'Además del retroceso minero, las proyecciones de oferta global de crudo para 2027 limitan a Petrobras (PETR4) y Prio (PRIO3), mientras el mercado sigue el ajuste fiscal en el Congreso y el dólar en torno a R$ 5,75.',
        ],
      },
    },
  },
  {
    id: 'volatilidade-ia-semicondutores-wall-street-nasdaq-broadcom-micron-nvidia-2026',
    isoDate: '2026-12-13',
    translations: {
      pt: {
        tag: 'Mercados Globais & Tecnologia',
        title:
          'Volatilidade no setor de inteligência artificial e semicondutores domina Wall Street; Nasdaq sobe 1,1%',
        summary:
          'Após forte pressão provocada pelo atraso no relatório trimestral da Nvidia, alertas de multas por controles de exportação e pausas em entregas para data centers, o setor reagiu na sexta-feira (11) com altas de 8,72% na Broadcom e 6,62% na Micron, impulsionando o Nasdaq em 1,09% aos 23.587,96 pontos.',
        dateAuthor: '13/12/2026 • Redação DinhEuro',
        source:
          'Securities and Exchange Commission (SEC), resultados corporativos (Broadcom e Nvidia), Federal Reserve e fechamento do Nasdaq',
        readingTime: '6 min',
        keywords: [
          'volatilidade ia semicondutores wall street 2026',
          'nasdaq sobe 1 1 por cento broadcom micron',
          'nvidia relatorio 10 q sec controles exportacao',
          'pausas data centers sudeste asiatico chips',
          'balanco micron 17 dezembro ppi eua 2026',
        ],
        imageAlt: '',
        fullContent: [
          'A semana em Wall Street foi marcada por intensa oscilação entre realização de lucros, riscos regulatórios e resiliência da demanda por infraestrutura de dados. O atraso no protocolo do Formulário 10-Q da Nvidia junto à SEC, somado ao alerta sobre controles internos de divulgação ineficazes e investigação envolvendo exportações para Taiwan, pressionou o segmento entre segunda e quinta-feira.',
          '## Pausas em data centers e juros do Fed ampliam cautela',
          'Remessas de servidores com aceleradores de inteligência artificial para mercados do Sudeste Asiático — como Singapura, Malásia, Tailândia e Indonésia — passaram por suspensões preventivas e revisões alfandegárias de até oito semanas. Em paralelo, a taxa básica do Federal Reserve em 4,25% ao ano reforçou o debate sobre o retorno financeiro dos investimentos bilionários em IA.',
          '## Rali de recuperação em Broadcom, Micron e ASML sustenta o Nasdaq',
          'Na sexta-feira (11), o Nasdaq Composite avançou 1,09% aos 23.587,96 pontos (fechando a semana ainda em -2,48%), liderado por Broadcom (+8,72%, após faturar US$ 22,3 bilhões em ASICs de IA no 4º trimestre e elevar projeções para 2027), Micron (+6,62%), ASML (+5,30%) e Nvidia (~+1,6%). Na agenda à frente, investidores monitoram o balanço da Micron em 17 de dezembro e novos dados do PPI.',
        ],
      },
      en: {
        tag: 'Global Markets & Technology',
        title:
          'AI and Semiconductor Volatility Dominates Wall Street; Nasdaq Gains 1.1%',
        summary:
          'Following steep pressure from Nvidia’s delayed Form 10-Q filing, export-control penalty warnings, and data-center shipment pauses, chipmakers rebounded on Friday (December 11) with Broadcom surging 8.72% and Micron rising 6.62%, lifting the Nasdaq Composite 1.09% to 23,587.96.',
        dateAuthor: 'Dec 13, 2026 • DinhEuro Editorial',
        source:
          'U.S. Securities and Exchange Commission (SEC), Broadcom and Nvidia corporate filings, Federal Reserve, and Nasdaq market close',
        readingTime: '6 min',
        keywords: [
          'ai semiconductor volatility wall street 2026',
          'nasdaq rises 1 1 broadcom micron rally',
          'nvidia 10 q delay sec export control taiwan',
          'southeast asia data center server pauses',
          'micron earnings december 17 us ppi 2026',
        ],
        imageAlt: '',
        fullContent: [
          'Wall Street experienced sharp swings between profit-taking, regulatory risks, and resilient compute-infrastructure demand. Pressure built earlier in the week after Nvidia delayed its quarterly Form 10-Q filing with the SEC, disclosed ineffective internal disclosure controls, and flagged potential U.S. penalties linked to an export-control inquiry involving a customer in Taiwan.',
          '## Data-Center Delays Meet Restrictive Fed Rates',
          'To comply with U.S. licensing oversight, AI-server shipments bound for Southeast Asian hubs—including Singapore, Malaysia, Thailand, and Indonesia—faced preventive pauses and customs reviews lasting up to eight weeks. Combined with the Federal Reserve’s 4.25% policy rate, markets closely scrutinized payback timelines on massive AI capital expenditure.',
          '## Broadcom and Micron Lead Friday’s 1.1% Nasdaq Rebound',
          'Despite a 2.48% weekly decline, the Nasdaq Composite rose 1.09% on Friday (December 11) to 23,587.96 points as Broadcom jumped 8.72% on US$ 22.3 billion in Q4 AI custom-chip revenue and stronger FY2027 guidance, alongside Micron (+6.62%), ASML (+5.30%), and Nvidia (~+1.6%). Attention now turns to Micron’s December 17 earnings report and upcoming U.S. PPI data.',
        ],
      },
      es: {
        tag: 'Mercados Globales y Tecnología',
        title:
          'La volatilidad en inteligencia artificial y semiconductores domina Wall Street; el Nasdaq sube un 1,1%',
        summary:
          'Tras la presión causada por el retraso del informe trimestral de Nvidia, alertas de sanciones por controles de exportación y pausas en envíos a centros de datos, el sector rebotó el viernes (11) con alzas del 8,72% en Broadcom y 6,62% en Micron, impulsando al Nasdaq un 1,09% hasta 23.587,96 puntos.',
        dateAuthor: '13/12/2026 • Redacción DinhEuro',
        source:
          'Comisión de Bolsa y Valores de EE. UU. (SEC), reportes de Broadcom y Nvidia, Reserva Federal y cierre del Nasdaq',
        readingTime: '6 min',
        keywords: [
          'volatilidad ia semiconductores wall street 2026',
          'nasdaq sube 1 1 broadcom micron asml',
          'nvidia informe 10 q sec controles exportacion',
          'pausas centros de datos sudeste asiatico',
          'resultados micron 17 diciembre ppi eeuu',
        ],
        imageAlt: '',
        fullContent: [
          'La semana bursátil en Nueva York estuvo marcada por fuertes vaivenes entre toma de ganancias, riesgos regulatorios y sólida demanda de infraestructura digital. Las caídas iniciales respondieron al retraso de Nvidia en la presentación de su Formulario 10-Q ante la SEC, advertencias sobre controles internos ineficaces y pesquisas sobre envíos restringidos vinculados a Taiwán.',
          '## Pausas logísticas y tasa de la Fed en 4,25%',
          'Con el fin de verificar licencias de exportación, despachos de servidores con aceleradores de IA hacia Singapur, Malasia, Tailandia e Indonesia enfrentaron pausas preventivas y revisiones aduaneras de hasta ocho semanas. Junto con la tasa de referencia de la Reserva Federal en 4,25%, el escenario reabrió el debate sobre el retorno financiero de las inversiones en IA.',
          '## Broadcom y Micron lideran el rebote del Nasdaq',
          'Aunque cerró la semana con retroceso del 2,48%, el Nasdaq Composite avanzó un 1,09% el viernes (11) hasta 23.587,96 puntos gracias a Broadcom (+8,72%, tras facturar US$ 22,3 mil millones en chips de IA en el cuarto trimestre y elevar su guía 2027), Micron (+6,62%), ASML (+5,30%) y Nvidia (~+1,6%). El mercado aguarda ahora los resultados de Micron el 17 de diciembre y el índice PPI.',
        ],
      },
    },
  },
  {
    id: 'cpi-eua-novembro-dxy-stoxx-600-expectativa-bce-2026',
    isoDate: '2026-12-11',
    translations: {
      pt: {
        tag: 'EUA, União Europeia & Câmbio',
        title:
          'Núcleo da inflação nos EUA acelera a 2,9%, leva dólar acima de 105,7 pontos e derruba bolsas europeias antes do BCE',
        summary:
          'Embora o recuo nos preços de combustíveis tenha puxado variação mensal de -0,1% no CPI americano de novembro, a taxa cheia permaneceu em 3,7% ao ano e o núcleo subiu para 2,9%; diante das projeções mais duras do Fed para 2027, o índice DXY superou 105,7 pontos e o STOXX 600 caiu cerca de 2%, aos 634,46 pontos.',
        dateAuthor: '11/12/2026 • Redação DinhEuro',
        source:
          'Departamento do Trabalho dos EUA (BLS), Federal Reserve (FOMC), Banco Central Europeu e fechamento europeu',
        readingTime: '6 min',
        keywords: [
          'cpi eua novembro 2026 nucleo 2 9',
          'indice dolar dxy acima de 105 7',
          'stoxx 600 cai 2 por cento 634 46 pontos',
          'federal reserve projecao 4 6 2027',
          'banco central europeu juro 25 pontos base',
        ],
        imageAlt: '',
        fullContent: [
          'A divulgação do Índice de Preços ao Consumidor (CPI) dos Estados Unidos referente a novembro recolocou o diferencial global de juros no centro da formação de preços desta sexta-feira (11). Apesar da queda mensal de 0,1% na leitura cheia — primeira retração mensal em cinco meses, impulsionada pelo alívio na gasolina e na energia —, o acumulado em 12 meses seguiu estacionado em 3,7% e o núcleo da inflação avançou para 2,9%, refletindo persistência em habitação e serviços.',
          '## Projeções do Fed sustentam dólar forte e pressionam ativos europeus',
          'O dado ganha peso adicional por suceder a elevação unânime de 0,25 ponto percentual promovida pelo Comitê Federal de Mercado Aberto (FOMC) em 9 de dezembro, que levou a taxa básica americana para 4,00%–4,25% e elevou a mediana projetada para 4,6% no fim de 2027. Com essa combinação, o índice DXY superou os 105,7 pontos enquanto o rendimento dos Treasuries de 10 anos recuou para perto de 4,93%.',
          '## Europa em modo defensivo antes da última reunião do BCE em 2026',
          'Na Zona do Euro, o índice STOXX Europe 600 recuou aproximadamente 2%, para 634,46 pontos, mínima de duas semanas com forte realização nos setores de energia e bancos. Às vésperas da decisão final do Banco Central Europeu em 2026, o mercado precifica novo aumento de 25 pontos-base e projeta início de cortes somente mais adiante, em 2028.',
        ],
      },
      en: {
        tag: 'USA, European Union & FX',
        title:
          'U.S. Core Inflation Ticks Up to 2.9%, Lifting Dollar Past 105.7 and Dragging European Stocks Ahead of the ECB',
        summary:
          'While lower gasoline prices pulled November headline U.S. CPI down 0.1% on the month, annual inflation held at 3.7% and core prices climbed to 2.9%; paired with firmer 2027 Federal Reserve rate projections, the DXY topped 105.7 as Europe’s STOXX 600 fell roughly 2% to 634.46 points.',
        dateAuthor: 'Dec 11, 2026 • DinhEuro Editorial',
        source:
          'U.S. Bureau of Labor Statistics (BLS), Federal Reserve (FOMC), European Central Bank, and European market close',
        readingTime: '6 min',
        keywords: [
          'us cpi november 2026 core 2 9 percent',
          'dollar index dxy above 105 7',
          'stoxx 600 drops 2 percent 634 46 points',
          'federal reserve 2027 dot plot 4 6',
          'ecb december rate decision europe',
        ],
        imageAlt: '',
        fullContent: [
          'November’s U.S. Consumer Price Index (CPI) release placed global interest-rate differentials squarely back at the center of currency and equity pricing on Friday (December 11). Even though cheaper gasoline drove a 0.1% monthly headline dip—the first monthly decline in five months—annual CPI stayed flat at 3.7% while annual core inflation edged up to 2.9% on sticky shelter and services costs.',
          '## Fed Guidance Anchors Dollar Strength and Reprices Risk',
          'The inflation report landed immediately after the Federal Open Market Committee’s December 9 unanimous 25 bps hike to 4.00%–4.25% and updated projections lifting the end-2027 median policy rate to 4.6%. Together, those signals pushed the U.S. Dollar Index (DXY) past 105.7 while 10-year Treasury yields eased toward 4.93%.',
          '## European Markets Pull Back Ahead of Year-End ECB Decision',
          'Across Europe, the STOXX Europe 600 tumbled roughly 2% to a two-week low of 634.46 points, paced by energy and banking losses. Ahead of the European Central Bank’s final 2026 meeting, traders largely price a 25 bps increase alongside cautious guidance that pushes potential rate cuts out toward 2028.',
        ],
      },
      es: {
        tag: 'EE. UU., Unión Europea y Divisas',
        title:
          'La inflación subyacente en EE. UU. sube al 2,9%, impulsa al dólar sobre 105,7 puntos y golpea a las bolsas europeas antes del BCE',
        summary:
          'Aunque la caída energética generó una variación mensual de -0,1% en el IPC estadounidense de noviembre, la tasa anual siguió en 3,7% y el núcleo escaló a 2,9%; junto con la guía más restrictiva de la Fed para 2027, el DXY superó los 105,7 puntos y el STOXX 600 cedió un 2% hasta 634,46 puntos.',
        dateAuthor: '11/12/2026 • Redacción DinhEuro',
        source:
          'Oficina de Estadísticas Laborales de EE. UU. (BLS), Reserva Federal (FOMC), Banco Central Europeo y cierre europeo',
        readingTime: '6 min',
        keywords: [
          'ipc eeuu noviembre 2026 subyacente 2 9',
          'indice dolar dxy sobre 105 7',
          'stoxx 600 cae 2 por ciento 634 46 puntos',
          'reserva federal proyeccion 4 6 2027',
          'banco central europeo tasas diciembre 2026',
        ],
        imageAlt: '',
        fullContent: [
          'La publicación del Índice de Precios al Consumidor (IPC) de noviembre en Estados Unidos volvió a situar los diferenciales globales de tasas en el centro del mercado este viernes (11). Pese a que los menores precios de combustibles provocaron una baja mensual de 0,1% —primer retroceso en cinco meses—, la tasa interanual siguió en 3,7% y el componente subyacente avanzó al 2,9% por presiones en vivienda y servicios.',
          '## Guía de la Fed fortalece al dólar y reordena la liquidez',
          'El dato llegó tras la subida unánime de 25 puntos básicos decidida por el FOMC el 9 de diciembre hasta el rango de 4,00%–4,25%, acompañada de proyecciones que sitúan la mediana de fines de 2027 en 4,6%. Ese conjunto llevó al índice DXY por encima de 105,7 puntos mientras el rendimiento del Treasury a 10 años cedía hacia el 4,93%.',
          '## Europa retrocede en la antesala de la última cita del BCE',
          'En Europa, el índice STOXX Europe 600 retrocedió alrededor de un 2%, hasta 634,46 puntos, mínimos de dos semanas liderados por pérdidas en energía y banca. Antes de la última reunión de 2026 del Banco Central Europeo, el mercado descuenta un alza de 25 puntos básicos y un ciclo prolongado sin recortes hasta 2028.',
        ],
      },
    },
  },
  {
    id: 'real-pressionado-selic-13-75-ipca-novembro-corredor-ue-mercosul-2026',
    isoDate: '2026-12-11',
    translations: {
      pt: {
        tag: 'Brasil, Mercosul & Política Econômica',
        title:
          'Câmbio no Brasil oscila entre R$ 5,72 e R$ 5,78 com IPCA de novembro a 0,36%, Selic a 13,75% e avanço de 18% no comércio UE–Mercosul',
        summary:
          'Aceleração da inflação mensal para 0,36% e expectativas próximas de 5,1%–5,2% sustentam a Selic em 13,75% enquanto o dólar opera entre R$ 5,72 e R$ 5,78; no comércio exterior, os primeiros cinco meses do acordo provisório União Europeia–Mercosul registram expansão bilateral de cerca de 18%.',
        dateAuthor: '11/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Brasil (Copom e Focus), IBGE, B3 e Conselho Comercial União Europeia–Mercosul',
        readingTime: '6 min',
        keywords: [
          'dolar real 5 72 5 78 dezembro 2026',
          'ipca novembro 0 36 selic 13 75',
          'ibovespa 166 5 mil pontos ajuste fiscal',
          'acordo ue mercosul comercio cresce 18 por cento',
          'forum empresarial ue mercosul uruguai 2026',
        ],
        imageAlt: '',
        fullContent: [
          'O mercado financeiro brasileiro encerra a semana sob duplo escrutínio: de um lado, a combinação entre IPCA de novembro em 0,36% — acelerando frente aos 0,14% de outubro — e a manutenção da taxa Selic em 13,75% ao ano pelo Copom; de outro, a tramitação das medidas fiscais no Congresso e o dólar comercial pressionado na faixa de R$ 5,72 a R$ 5,78.',
          '## Política monetária neutra diante de atividade mais fraca e inflação resistente',
          'Embora indicadores recentes como o IBC-Br apontem moderação na atividade doméstica, as expectativas anuais em torno de 5,1% a 5,2% mantêm a autoridade monetária vigilante. Na B3, o Ibovespa operou na região de 166,5 mil pontos acompanhando esse equilíbrio entre juros restritivos e agenda orçamentária.',
          '## Corredor União Europeia–Mercosul ganha tração comercial no fim de 2026',
          'Como contraponto positivo às tensões financeiras, o balanço inicial do Acordo Comercial Interino entre União Europeia e Mercosul — em aplicação provisória desde maio — apontou crescimento próximo de 18% no comércio bilateral nos primeiros cinco meses, tema central do Fórum Empresarial realizado no Uruguai no início de dezembro.',
        ],
      },
      en: {
        tag: 'Brazil, Mercosur & Economic Policy',
        title:
          'Brazilian Real Trades in R$ 5.72–5.78 Band Amid 0.36% November IPCA, 13.75% Selic, and 18% EU–Mercosur Trade Growth',
        summary:
          'Monthly inflation accelerating to 0.36% and 2026 forecasts near 5.1%–5.2% keep Brazil’s Selic benchmark at 13.75% while USD/BRL hovers between R$ 5.72 and R$ 5.78; externally, the first five months of provisional EU–Mercosur implementation deliver roughly 18% bilateral trade expansion.',
        dateAuthor: 'Dec 11, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Brazil (Copom & Focus), IBGE, B3, and EU–Mercosur Trade Council',
        readingTime: '6 min',
        keywords: [
          'usd brl 5 72 5 78 december 2026',
          'brazil ipca november 0 36 selic 13 75',
          'ibovespa 166500 points fiscal framework',
          'eu mercosur trade growth 18 percent',
          'eu mercosur business forum uruguay 2026',
        ],
        imageAlt: '',
        fullContent: [
          'Brazilian financial markets closed the week balancing twin domestic and external pressures: November’s IPCA consumer inflation accelerating to 0.36% from October’s 0.14% alongside Copom holding the Selic policy rate at 13.75%, while Congress weighs fiscal framework adjustments and USD/BRL trades in the R$ 5.72–5.78 range.',
          '## Vigilant Monetary Policy Meets Fiscal Sensitivity',
          'Even as activity gauges such as the IBC-Br reflect softer domestic momentum, annual 2026 inflation projections running near 5.1%–5.2% leave little room for near-term rate relief. On the B3, the Ibovespa traded near 166,500 points as investors tracked fiscal negotiations alongside global dollar strength.',
          '## EU–Mercosur Trade Corridor Provides External Momentum',
          'Offsetting short-term currency headwinds, initial data presented after the early-December EU–Mercosur Business Forum in Uruguay showed bilateral trade expanding roughly 18% during the first five months of the interim agreement’s provisional application, reinforcing long-term transatlantic trade flows.',
        ],
      },
      es: {
        tag: 'Brasil, Mercosur y Política Económica',
        title:
          'El real brasileño oscila entre R$ 5,72 y R$ 5,78 con IPCA de noviembre del 0,36%, Selic en 13,75% y alza del 18% en el comercio UE–Mercosur',
        summary:
          'La aceleración inflacionaria mensual al 0,36% y expectativas en torno al 5,1%–5,2% sostienen la tasa Selic en 13,75% mientras el dólar cotiza entre R$ 5,72 y R$ 5,78; en el frente externo, los primeros cinco meses del acuerdo provisional UE–Mercosur arrojan un avance comercial cercano al 18%.',
        dateAuthor: '11/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Brasil (Copom y Focus), IBGE, B3 y Consejo Comercial UE–Mercosur',
        readingTime: '6 min',
        keywords: [
          'dolar real 5 72 5 78 diciembre 2026',
          'ipca noviembre 0 36 selic 13 75 brasil',
          'ibovespa 166500 puntos ajuste fiscal',
          'acuerdo ue mercosur comercio crece 18 por ciento',
          'foro empresarial ue mercosur uruguay 2026',
        ],
        imageAlt: '',
        fullContent: [
          'El mercado financiero brasileño cierra la semana equilibrando la aceleración del IPCA de noviembre al 0,36% —frente al 0,14% de octubre— con la decisión del Copom de mantener la tasa Selic en 13,75% anual, mientras el Congreso debate ajustes fiscales y el dólar comercial se negocia entre R$ 5,72 y R$ 5,78.',
          '## Cautela monetaria ante menor actividad e inflación persistente',
          'Pese a señales de moderación en el indicador de actividad IBC-Br, las previsiones anuales cercanas al 5,1%–5,2% mantienen a la autoridad monetaria en posición vigilante. En la B3, el Ibovespa operó en torno a los 166.500 puntos atento a la evolución fiscal y a la fortaleza externa del dólar.',
          '## Impulso comercial en el eje Unión Europea–Mercosur',
          'Como contrapeso estructural, el balance inicial tras el Foro Empresarial UE–Mercosur celebrado a comienzos de diciembre en Uruguay destacó un crecimiento bilateral cercano al 18% en los primeros cinco meses de aplicación provisional del acuerdo comercial, fortaleciendo las perspectivas exportadoras de la región.',
        ],
      },
    },
  },
  {
    id: 'mercados-america-latina-copom-selic-ibovespa-mexico-colombia-2026',
    isoDate: '2026-12-09',
    imageUrl: '/assets/aistudio/image_54e38a1a.png',
    translations: {
      pt: {
        tag: 'América Latina, Copom & PIB',
        title:
          'Mercados da América Latina: Copom mantém Selic em 13,75%, Ibovespa encerra sequência de quedas e México revisa PIB para cima',
        summary:
          'Banco Central do Brasil sinaliza juros altos por período prolongado diante de incertezas fiscais, enquanto bolsa brasileira sobe 0,23% aos 168.112 pontos; no cenário regional, México projeta avanço de 1,9% em 2026 e alonga dívida até 2047, ao passo que Colômbia enfrenta retração de 0,8% e alertas climáticos do El Niño.',
        dateAuthor: '09/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Brasil (Copom), B3, Banco do México, Ministério das Finanças do México e indicadores andinos',
        readingTime: '5 min',
        keywords: [
          'copom mantem selic 13 75 dezembro 2026',
          'ibovespa sobe 0 23 aos 168112 pontos',
          'mexico revisa pib 1 9 troca divida 2047',
          'colombia contracao 0 8 el nino inflacao',
          'mercados america latina dezembro 2026',
        ],
        imageAlt:
          'Mesa de análise financeira da América Latina com bandeiras do Brasil, México, Colômbia, Chile e Peru diante de telas de mercado',
        fullContent: [
          'O fechamento desta quarta-feira (9) nos mercados da América Latina expôs velocidades distintas entre os principais países da região diante de juros restritivos e debates fiscais.',
          '## Brasil: Selic mantida em 13,75% e alívio pontual no Ibovespa',
          'Na última reunião de 2026, o Copom manteve a Selic em 13,75% ao ano e adotou tom duro ao elevar projeções de inflação, citando incertezas em torno do ajuste fiscal. Na B3, o Ibovespa interrompeu seis pregões de baixa e subiu 0,23%, aos 168.112 pontos.',
          '## México reforça resiliência e Colômbia sente desaceleração e El Niño',
          'O México revisou a projeção do PIB de 2026 para 1,9% e concluiu uma troca de dívida de US$ 10 bilhões até 2047, enquanto a Colômbia registrou contração de 0,8% no terceiro trimestre sob alerta de pressões do fenômeno El Niño.',
        ],
      },
      en: {
        tag: 'Latin America, Copom & GDP',
        title:
          'Latin American Markets: Brazil’s Copom Holds Selic at 13.75%, Ibovespa Snaps Losing Streak, and Mexico Lifts GDP Forecast',
        summary:
          'Brazil’s central bank signals rates will stay elevated longer amid fiscal uncertainty while the local equity benchmark ticks up 0.23% to 168,112 points; regionally, Mexico projects 1.9% growth in 2026 and extends debt maturities to 2047 as Colombia posts a 0.8% contraction and El Niño risks.',
        dateAuthor: 'Dec 09, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Brazil (Copom), B3, Bank of Mexico, Mexico Finance Ministry, and Andean macro data',
        readingTime: '5 min',
        keywords: [
          'brazil copom holds selic 13 75 december 2026',
          'ibovespa rises 0 23 to 168112 points',
          'mexico lifts gdp forecast 1 9 debt swap 2047',
          'colombia contraction 0 8 el nino inflation',
          'latin america financial markets december 2026',
        ],
        imageAlt:
          'Latin American financial research desk with flags of Brazil, Mexico, Colombia, Chile, and Peru in front of trading monitors',
        fullContent: [
          'Wednesday’s close (December 9) across Latin American markets highlighted diverging economic trajectories under tight monetary policy and fiscal debate.',
          '## Brazil: Selic Held at 13.75% and Mild Ibovespa Relief',
          'At its final policy meeting of 2026, Brazil’s Copom held the Selic rate at 13.75% and raised inflation projections amid fiscal uncertainty, while the Ibovespa snapped a six-day losing streak with a 0.23% gain to 168,112 points.',
          '## Mexico Lifts Growth Outlook as Colombia Faces Contraction and El Niño',
          'Mexico raised its 2026 GDP forecast to 1.9% alongside a US$ 10 billion debt swap extending maturities to 2047, whereas Colombia posted a 0.8% quarterly contraction amid growing El Niño inflation risks.',
        ],
      },
      es: {
        tag: 'América Latina, Copom y PIB',
        title:
          'Mercados de América Latina: el Copom mantiene la Selic en 13,75%, el Ibovespa corta racha bajista y México revisa el PIB al alza',
        summary:
          'El Banco Central de Brasil anticipa tasas altas por más tiempo ante dudas fiscales mientras la bolsa sube 0,23% a 168.112 puntos; en la región, México proyecta crecer 1,9% en 2026 y extiende deuda hasta 2047, mientras Colombia sufre una caída del 0,8% y alertas por El Niño.',
        dateAuthor: '09/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Brasil (Copom), B3, Banco de México, Secretaría de Hacienda de México e indicadores andinos',
        readingTime: '5 min',
        keywords: [
          'copom mantiene selic 13 75 diciembre 2026',
          'ibovespa sube 0 23 a 168112 puntos',
          'mexico revisa pib 1 9 canje deuda 2047',
          'colombia contraccion 0 8 el nino inflacion',
          'mercados america latina diciembre 2026',
        ],
        imageAlt:
          'Mesa de análisis financiero de América Latina con banderas de Brasil, México, Colombia, Chile y Perú frente a monitores bursátiles',
        fullContent: [
          'El cierre de este miércoles (9) en los mercados latinoamericanos dejó en evidencia ritmos económicos divergentes bajo políticas monetarias restrictivas y debates fiscales.',
          '## Brasil: Selic en 13,75% y alivio puntual en el Ibovespa',
          'En su última reunión de 2026, el Copom mantuvo la Selic en 13,75% anual y elevó sus proyecciones de inflación por la incertidumbre fiscal, mientras el Ibovespa rompió seis caídas seguidas al subir 0,23% hasta 168.112 puntos.',
          '## México mejora previsión de PIB y Colombia enfrenta contracción y El Niño',
          'México elevó su previsión del PIB 2026 al 1,9% y ejecutó un canje de deuda por US$ 10.000 millones hasta 2047, mientras Colombia retrocedió un 0,8% en el tercer trimestre bajo alertas climáticas de El Niño.',
        ],
      },
    },
  },
  {
    id: 'fed-eleva-juros-4-25-sinaliza-2027-wall-street-estabilidade-2026',
    isoDate: '2026-12-09',
    imageUrl: '/assets/aistudio/image_c0437350.png',
    translations: {
      pt: {
        tag: 'Fed, Wall Street & Treasuries',
        title:
          'Fed eleva juros para faixa de 4% a 4,25% e sinaliza novos apertos em 2027, mas Wall Street fecha perto da estabilidade',
        summary:
          'Na segunda alta do ano, FOMC liderado por Kevin Warsh projeta ao menos mais duas elevações em 2027 para conter a inflação; bolsas recuperam perdas após coletiva com impulso dos semicondutores, enquanto rendimento dos Treasuries de 10 anos recua para 4,94%.',
        dateAuthor: '09/12/2026 • Redação DinhEuro',
        source:
          'Federal Reserve (FOMC), Tesouro dos Estados Unidos e fechamento de Wall Street',
        readingTime: '5 min',
        keywords: [
          'fed eleva juros 4 a 4 25 kevin warsh 2027',
          'wall street sp 500 dow jones nasdaq semicondutores',
          'nvidia broadcom etf ishares semiconductor',
          'treasury 10 anos 4 94 por cento pontos base',
          'politica monetaria eua dezembro 2026',
        ],
        imageAlt:
          'Fachada da Bolsa de Valores de Nova York em Wall Street com bandeiras dos Estados Unidos ao fim do pregão',
        fullContent: [
          'O FOMC do Federal Reserve confirmou nesta quarta-feira (9) a segunda alta de juros do ano nos EUA (+0,25 p.p.), levando a taxa básica para 4% a 4,25% ao ano e sinalizando ao menos mais duas elevações em 2027.',
          '## Wall Street vira após coletiva com força dos semicondutores',
          'Após as ponderações de Kevin Warsh na coletiva, S&P 500 e Dow Jones zeraram as perdas iniciais e fecharam perto da estabilidade, enquanto o Nasdaq fechou em leve alta impulsionado pelo setor de semicondutores (+3%), com Nvidia (+2,3%) e Broadcom (+1,4%).',
          '## Renda fixa: rendimento dos Treasuries de 10 anos recua para 4,94%',
          'Na renda fixa, o rendimento do Treasury de 10 anos recuou cerca de 7 pontos-base para 4,94%, sinalizando leitura equilibrada da curva sem escalada desordenada das taxas.',
        ],
      },
      en: {
        tag: 'Fed, Wall Street & Treasuries',
        title:
          'Fed Hikes Rates to 4%–4.25% Range and Signals More Tightening in 2027, Yet Wall Street Closes Near Flat',
        summary:
          'In its second hike of the year, the Kevin Warsh-led FOMC projects at least two additional increases in 2027 to curb inflation; equities recover early losses after the press conference on semiconductor gains as 10-year Treasury yields slip to 4.94%.',
        dateAuthor: 'Dec 09, 2026 • DinhEuro Editorial',
        source:
          'Federal Reserve (FOMC), U.S. Department of the Treasury, and Wall Street closing data',
        readingTime: '5 min',
        keywords: [
          'fed hikes rates 4 to 4 25 kevin warsh 2027',
          'wall street sp 500 dow jones nasdaq semiconductors',
          'nvidia broadcom ishares semiconductor etf',
          '10 year treasury yield 4 94 percent basis points',
          'us monetary policy december 2026',
        ],
        imageAlt:
          'Facade of the New York Stock Exchange on Wall Street draped with U.S. flags at the end of the trading session',
        fullContent: [
          'The Federal Reserve’s FOMC delivered its second interest-rate increase of 2026 on Wednesday (December 9), lifting the benchmark range by 0.25 percentage points to 4%–4.25% while signaling at least two more hikes in 2027.',
          '## Wall Street Rebounds on Semiconductor Strength',
          'Following Chair Kevin Warsh’s press conference, the S&P 500 and Dow Jones erased early declines to finish nearly flat, while the Nasdaq edged higher as the semiconductor ETF rallied over 3%, led by Nvidia (+2.3%) and Broadcom (+1.4%).',
          '## 10-Year Treasury Yield Slides to 4.94%',
          'In bond markets, the 10-year U.S. Treasury yield fell roughly 7 basis points to 4.94%, signaling balanced market digestion of Warsh’s inflation stance without disorderly rate repricing.',
        ],
      },
      es: {
        tag: 'Fed, Wall Street y Treasuries',
        title:
          'La Fed sube tasas al rango del 4% al 4,25% y señala nuevos ajustes en 2027, pero Wall Street cierra casi estable',
        summary:
          'En su segunda alza del año, el FOMC liderado por Kevin Warsh proyecta al menos dos subidas más en 2027 para contener la inflación; las bolsas recuperan pérdidas tras la conferencia impulsadas por semiconductores mientras el Treasury a 10 años cede a 4,94%.',
        dateAuthor: '09/12/2026 • Redacción DinhEuro',
        source:
          'Reserva Federal (FOMC), Tesoro de Estados Unidos y cierre de Wall Street',
        readingTime: '5 min',
        keywords: [
          'fed sube tasas 4 a 4 25 kevin warsh 2027',
          'wall street sp 500 dow jones nasdaq semiconductores',
          'nvidia broadcom etf ishares semiconductor',
          'treasury 10 anos 4 94 por ciento puntos basicos',
          'politica monetaria eeuu diciembre 2026',
        ],
        imageAlt:
          'Fachada de la Bolsa de Valores de Nueva York en Wall Street con banderas de Estados Unidos al cierre de la jornada',
        fullContent: [
          'El FOMC de la Reserva Federal confirmó este miércoles (9) la segunda subida de tasas del año en EE. UU. (+0,25 p.p.), llevando el rango básico al 4%–4,25% anual y proyectando al menos dos alzas adicionales en 2027.',
          '## Wall Street gira tras la conferencia con impulso de semiconductores',
          'Después de las declaraciones de Kevin Warsh, el S&P 500 y el Dow Jones borraron las caídas iniciales para cerrar casi estables, mientras el Nasdaq avanzó ligeramente apoyado en semiconductores (+3%), con Nvidia (+2,3%) y Broadcom (+1,4%).',
          '## El rendimiento del Treasury a 10 años retrocede a 4,94%',
          'En renta fija, el bono del Tesoro estadounidense a 10 años cedió unos 7 puntos básicos hasta 4,94%, reflejando una lectura equilibrada de la curva tras la rueda de prensa.',
        ],
      },
    },
  },
  {
    id: 'super-quarta-america-latina-fed-copom-cambio-bolsa-2026',
    isoDate: '2026-12-09',
    imageUrl: '/assets/aistudio/image_42402745.png',
    translations: {
      pt: {
        tag: 'América Latina, Câmbio & Juros',
        title:
          'Super Quarta coloca América Latina em alerta com decisões simultâneas do Fed e do Copom, câmbio pressionado e rotação na bolsa',
        summary:
          'Enquanto o mercado espera Selic mantida em 13,75% ao ano e possível nova alta de juros nos Estados Unidos, o avanço do dólar desafia operações de carry trade; no Brasil, Ibovespa recua abaixo dos 168 mil pontos em meio à migração de carteiras para México e Peru e alertas sobre dívida soberana na região.',
        dateAuthor: '09/12/2026 • Redação DinhEuro',
        source:
          'Federal Reserve (FOMC), Banco Central do Brasil (Copom), B3 e análises institucionais da América Latina',
        readingTime: '5 min',
        keywords: [
          'super quarta america latina fed copom selic 13 75',
          'carry trade deutsche bank peso mexicano real colombiano',
          'ibovespa 167726 pontos morgan stanley itau bba mexico peru',
          'divida soberana rating brasil mexico colombia bolivia uruguai',
          'cambio emergentes dezembro 2026',
        ],
        imageAlt:
          'Auditório financeiro com painel Mercados da América Latina e bandeiras do Brasil, México, Colômbia, Chile, Peru e Uruguai sobre a mesa',
        fullContent: [
          'Os mercados da América Latina acompanham nesta quarta-feira (9) a Super Quarta com decisões simultâneas do Federal Reserve nos EUA e do Copom no Brasil, onde a Selic deve ser mantida em 13,75% ao ano para conter expectativas de inflação.',
          '## Câmbio sob pressão e rotação na bolsa regional',
          'Com juros altos por mais tempo nos EUA desafiando o carry trade, o Deutsche Bank projeta pressão adicional sobre real brasileiro, peso mexicano e peso colombiano em 2027. Na B3, o Ibovespa recuou 0,68% aos 167.726 pontos diante de realocação recomendada por casas como Morgan Stanley e Itaú BBA para México e Peru.',
          '## Alerta sobre dívida soberana',
          'Agências de rating destacam que, apesar do saldo estável em 2026, o avanço da dívida pública em Brasil, México, Colômbia, Bolívia e Uruguai exige consolidação fiscal crível.',
        ],
      },
      en: {
        tag: 'Latin America, FX & Rates',
        title:
          'Super Wednesday Puts Latin America on Alert With Simultaneous Fed and Copom Decisions, FX Pressure and Equity Rotation',
        summary:
          'As markets expect Brazil’s Selic rate held at 13.75% per year alongside a potential US rate hike, a firmer dollar challenges carry trades; in Brazil, the Ibovespa slips below 168,000 points amid portfolio rotation toward Mexico and Peru and sovereign-debt warnings.',
        dateAuthor: 'Dec 09, 2026 • DinhEuro Editorial',
        source:
          'Federal Reserve (FOMC), Central Bank of Brazil (Copom), B3 Exchange, and Latin American institutional research',
        readingTime: '5 min',
        keywords: [
          'super wednesday latin america fed copom selic 13 75',
          'carry trade deutsche bank mexican peso brazilian real colombian peso',
          'ibovespa 167726 points morgan stanley itau bba mexico peru',
          'sovereign debt rating brazil mexico colombia bolivia uruguay',
          'emerging market fx december 2026',
        ],
        imageAlt:
          'Financial conference room displaying a Latin American Markets macroeconomic screen with flags of Brazil, Mexico, Colombia, Chile, Peru, and Uruguay',
        fullContent: [
          'Latin American markets face "Super Wednesday" (December 9) under close watch as the US Federal Reserve and Brazil’s Copom deliver simultaneous rate decisions, with the Selic expected to hold at 13.75% per year to anchor inflation expectations.',
          '## FX Pressure and Regional Equity Rotation',
          'Higher-for-longer US rates challenge emerging-market carry trades, with Deutsche Bank projecting further depreciation risks across the Mexican peso, Brazilian real, and Colombian peso in 2027. In São Paulo, the Ibovespa slid 0.68% to 167,726 points as strategists including Morgan Stanley and Itaú BBA trimmed Brazil exposure in favor of Mexico and Peru.',
          '## Sovereign Debt Warning Across the Region',
          'Credit rating agencies caution that rising public-debt trajectories in Brazil, Mexico, Colombia, Bolivia, and Uruguay demand credible fiscal consolidation to sustain investor confidence.',
        ],
      },
      es: {
        tag: 'América Latina, Divisas y Tasas',
        title:
          'Súper Miércoles pone a América Latina en alerta con decisiones simultáneas de la Fed y el Copom, presión cambiaria y rotación bursátil',
        summary:
          'Mientras el mercado prevé la tasa Selic en 13,75% anual y una posible alza de tasas en EE. UU., el avance del dólar desafía el carry trade; en Brasil, el Ibovespa cae bajo 168 mil puntos ante rotación hacia México y Perú y alertas sobre deuda soberana.',
        dateAuthor: '09/12/2026 • Redacción DinhEuro',
        source:
          'Reserva Federal (FOMC), Banco Central de Brasil (Copom), B3 y análisis institucionales de América Latina',
        readingTime: '5 min',
        keywords: [
          'super miercoles america latina fed copom selic 13 75',
          'carry trade deutsche bank peso mexicano real brasileno colombiano',
          'ibovespa 167726 puntos morgan stanley itau bba mexico peru',
          'deuda soberana rating brasil mexico colombia bolivia uruguay',
          'tipo de cambio emergentes diciembre 2026',
        ],
        imageAlt:
          'Sala financiera con presentación sobre Mercados de América Latina y banderas de Brasil, México, Colombia, Chile, Perú y Uruguay sobre la mesa',
        fullContent: [
          'Los mercados latinoamericanos afrontan este Súper Miércoles (9) con máxima cautela ante decisiones simultáneas de la Reserva Federal en EE. UU. y del Copom en Brasil, donde la Selic se mantendría en 13,75% anual para contener presiones inflacionarias.',
          '## Presión cambiaria y rotación bursátil regional',
          'Tasas altas por más tiempo en EE. UU. desafían el carry trade regional, y Deutsche Bank prevé presiones adicionales sobre el peso mexicano, el real brasileño y el peso colombiano en 2027. El Ibovespa cayó un 0,68% a 167.726 puntos mientras firmas como Morgan Stanley e Itaú BBA priorizan México y Perú.',
          '## Alerta sobre deuda soberana',
          'Las agencias calificadoras advierten que el aumento de la deuda pública en Brasil, México, Colombia, Bolivia y Uruguay exige consolidación fiscal creíble en los próximos trimestres.',
        ],
      },
    },
  },
  {
    id: 'giro-europa-bolsas-cautela-monetaria-diversify-eu-melrose-nexans-2026',
    isoDate: '2026-12-09',
    imageUrl: '/assets/aistudio/image_fd0a1161.png',
    translations: {
      pt: {
        tag: 'Europa, Indústria & Comércio',
        title:
          'Giro Europa: Bolsas avançam sob cautela monetária enquanto Bruxelas mira a China e fusões agitam o setor industrial',
        summary:
          'Índice pan-europeu STOXX 600 sobe cerca de 0,4% antes das decisões de juros do Fed e do BCE; Comissão Europeia lança o pacote Diversify EU para reduzir dependência comercial de Pequim, enquanto Melrose Industries dispara mais de 20% e Nexans tomba na bolsa de Paris.',
        dateAuthor: '09/12/2026 • Redação DinhEuro',
        source:
          'Mercados financeiros europeus, Comissão Europeia e comunicados corporativos',
        readingTime: '5 min',
        keywords: [
          'giro europa stoxx 600 fed bce dezembro 2026',
          'diversify eu bruxelas china interruptor emergencia tarifas',
          'melrose industries advent bain capital 8 79 bilhoes',
          'nexans viakable 4 4 bilhoes emissao acoes paris',
          'setor industrial defesa bancos viagens europa',
        ],
        imageAlt:
          'Mesa de operações financeiras europeia em edifício envidraçado com vista panorâmica para o centro financeiro de Frankfurt',
        fullContent: [
          'Os mercados acionários da Europa operam em terreno positivo nesta quarta-feira (9), com o STOXX 600 avançando cerca de 0,4% apoiado por defesa, bancos e viagens, em clima de prudência antes das decisões do Federal Reserve e do Banco Central Europeu (BCE).',
          '## Bruxelas endurece defesa comercial com o pacote Diversify EU',
          'A Comissão Europeia lançou o pacote Diversify EU com um mecanismo de reação rápida ("interruptor de emergência") que permite impor tarifas, cotas ou barreiras de importação contra a China sem aval prévio dos Estados-membros.',
          '## Movimentações corporativas: extremos opostos entre Londres e Paris',
          'A britânica Melrose Industries saltou mais de 20% após proposta condicional de £ 8,79 bilhões liderada por Advent International e Bain Capital, enquanto a francesa Nexans recuou mais de 20% em Paris após anunciar a compra da mexicana Viakable por US$ 4,4 bilhões com emissão de cerca de € 2,1 bilhões em novas ações.',
        ],
      },
      en: {
        tag: 'Europe, Industry & Trade',
        title:
          'Europe Wrap: Equities Edge Higher Amid Rate Caution as Brussels Targets China and M&A Shakes Industrials',
        summary:
          'Pan-European STOXX 600 climbs roughly 0.4% ahead of Fed and ECB rate decisions; European Commission unveils the Diversify EU package to cut trade reliance on Beijing, while Melrose Industries surges over 20% and Nexans slides in Paris.',
        dateAuthor: 'Dec 09, 2026 • DinhEuro Editorial',
        source:
          'European equity markets, European Commission, and corporate filings',
        readingTime: '5 min',
        keywords: [
          'europe markets stoxx 600 fed ecb december 2026',
          'diversify eu brussels china emergency switch tariffs',
          'melrose industries advent bain capital 8 79 billion',
          'nexans viakable 4 4 billion share issuance paris',
          'european defense banks travel industrial stocks',
        ],
        imageAlt:
          'European financial trading floor inside a glass tower overlooking the Frankfurt financial district skyline',
        fullContent: [
          'European equities traded higher on Wednesday (December 9), with the pan-European STOXX 600 up roughly 0.4% on gains across defense, banks, and travel amid measured caution ahead of monetary-policy decisions by the Federal Reserve and the European Central Bank (ECB).',
          '## Brussels Tightens Trade Defense With Diversify EU',
          'The European Commission unveiled its Diversify EU economic security package featuring an "emergency switch" mechanism enabling Brussels to impose tariffs, quotas, or import barriers rapidly to counter Chinese trade dependencies without prior member-state approval.',
          '## Corporate Moves: Opposite Extremes Between London and Paris',
          'UK-based Melrose Industries jumped more than 20% on a conditional £8.79 billion takeover proposal from Advent International and Bain Capital, whereas French cable maker Nexans slumped over 20% in Paris after unveiling a US$ 4.4 billion acquisition of Mexico’s Viakable backed by roughly €2.1 billion in new equity.',
        ],
      },
      es: {
        tag: 'Europa, Industria y Comercio',
        title:
          'Giro Europa: Bolsas avanzan bajo cautela monetaria mientras Bruselas apunta a China y fusiones agitan al sector industrial',
        summary:
          'El índice paneuropeo STOXX 600 sube cerca de 0,4% antes de las decisiones de tasas de la Fed y del BCE; la Comisión Europea lanza el paquete Diversify EU para reducir la dependencia comercial de Pekín, mientras Melrose Industries se dispara más de 20% y Nexans cae en París.',
        dateAuthor: '09/12/2026 • Redacción DinhEuro',
        source:
          'Mercados financieros europeos, Comisión Europea y comunicados corporativos',
        readingTime: '5 min',
        keywords: [
          'giro europa stoxx 600 fed bce diciembre 2026',
          'diversify eu bruselas china interruptor emergencia aranceles',
          'melrose industries advent bain capital 8 79 mil millones',
          'nexans viakable 4 4 mil millones emision acciones paris',
          'sector industrial defensa bancos viajes europa',
        ],
        imageAlt:
          'Sala de operaciones financieras europea en un edificio acristalado con vista panorámica al distrito financiero de Fráncfort',
        fullContent: [
          'Las bolsas europeas operan al alza este miércoles (9), con el STOXX 600 avanzando cerca de un 0,4% impulsado por defensa, bancos y viajes, en un clima de prudencia previo a las decisiones de la Reserva Federal y del Banco Central Europeo (BCE).',
          '## Bruselas endurece su defensa comercial con Diversify EU',
          'La Comisión Europea presentó el paquete Diversify EU con un mecanismo de reacción rápida ("interruptor de emergencia") que faculta a Bruselas para aplicar aranceles, cuotas o barreras de importación frente a China sin aval previo de los Estados miembros.',
          '## Movimientos corporativos opuestos entre Londres y París',
          'La británica Melrose Industries se disparó más de un 20% tras una oferta condicional de £8.790 millones de Advent International y Bain Capital, mientras que la francesa Nexans se desplomó más de un 20% en París al anunciar la compra de la mexicana Viakable por US$ 4.400 millones con emisión de €2.100 millones en nuevas acciones.',
        ],
      },
    },
  },
  {
    id: 'fed-decide-juros-pressao-casa-branca-alta-2026',
    isoDate: '2026-12-09',
    imageUrl: '/assets/aistudio/image_ed38d41e.png',
    translations: {
      pt: {
        tag: 'Bancos Centrais & EUA',
        title:
          'Sob pressão da Casa Branca, Fed decide juros hoje com mercado apostando em alta de 0,25 p.p. para conter inflação',
        summary:
          'Na última reunião do FOMC em 2026, autoridade monetária liderada por Kevin Warsh busca manter o controle sobre a inflação diante de cobranças públicas do presidente Donald Trump por cortes nas taxas; investidores aguardam novas projeções econômicas e sinais sobre os juros em 2027.',
        dateAuthor: '09/12/2026 • Redação DinhEuro',
        source:
          'Federal Reserve (FOMC), Tesouro dos Estados Unidos e cobertura econômica de Nova York',
        readingTime: '5 min',
        keywords: [
          'fed decide juros hoje kevin warsh donald trump 2026',
          'fomc alta 0 25 ponto percentual inflacao eua',
          'projecoes economicas 2027 treasuries dolar wall street',
          'autonomia tecnica federal reserve casa branca',
          'renda fixa eua politica monetaria dezembro 2026',
        ],
        imageAlt:
          'Analistas em mesa de operações financeiras monitorando gráficos de mercados, cotações em tempo real e transmissão sobre a decisão do Federal Reserve',
        fullContent: [
          'O Comitê Federal de Mercado Aberto (FOMC) do Federal Reserve anuncia nesta quarta-feira (9) sua última decisão de política monetária de 2026 no centro das atenções de Wall Street. O mercado norte-americano precifica amplamente uma alta de 0,25 ponto percentual nos juros para conter a inflação persistente.',
          '## O que o mercado dos Estados Unidos observa hoje',
          'À frente do banco central, Kevin Warsh conduz a reunião sob críticas públicas do presidente Donald Trump por cortes nas taxas. Além do ajuste imediato, investidores examinam as projeções econômicas trimestrais para o ritmo dos juros em 2027, a coletiva de imprensa de Warsh e o equilíbrio da autonomia técnica do Fed.',
          '## Impactos nos títulos do Tesouro e nos ativos norte-americanos',
          'Com projeções potencialmente mais conservadoras para 2027, os rendimentos dos Treasuries e o Dólar permanecem sensíveis a qualquer tom mais duro (hawkish) na coletiva, guiando o apetite por risco em Nova York na reta final de 2026.',
        ],
      },
      en: {
        tag: 'Central Banks & US',
        title:
          'Under White House Pressure, Fed Decides Rates Today With Markets Pricing a 0.25 p.p. Hike to Curb Inflation',
        summary:
          'At the final FOMC meeting of 2026, the monetary authority led by Kevin Warsh seeks to keep inflation anchored despite public calls from President Donald Trump for rate cuts; investors await fresh economic projections and signals for 2027.',
        dateAuthor: 'Dec 09, 2026 • DinhEuro Editorial',
        source:
          'Federal Reserve (FOMC), U.S. Department of the Treasury, and New York market coverage',
        readingTime: '5 min',
        keywords: [
          'fed rate decision today kevin warsh donald trump 2026',
          'fomc 25 bps hike us inflation control',
          'economic projections 2027 treasuries us dollar wall street',
          'federal reserve independence white house pressure',
          'us fixed income monetary policy december 2026',
        ],
        imageAlt:
          'Financial analysts at a trading desk monitoring multi-screen market charts, real-time quotes, and live broadcast coverage of the Federal Reserve decision',
        fullContent: [
          'The Federal Open Market Committee (FOMC) announces its final 2026 monetary-policy decision this Wednesday (December 9) at the center of Wall Street’s attention. U.S. markets broadly price in a 0.25-percentage-point rate hike as the central bank moves to contain persistent inflation.',
          '## What U.S. Markets Are Watching Today',
          'Fed Chair Kevin Warsh leads the meeting amid public criticism from President Donald Trump demanding rate cuts. Alongside the headline rate decision, investors are focusing on quarterly economic projections for 2027, Warsh’s press conference, and how the Fed preserves its technical autonomy.',
          '## Impact on Treasuries and U.S. Assets',
          'With a tighter policy stance and potentially conservative 2027 projections, U.S. Treasury yields and the dollar remain highly sensitive to any hawkish signals during Warsh’s remarks, setting the tone for New York risk appetite into year-end.',
        ],
      },
      es: {
        tag: 'Bancos Centrales y EE. UU.',
        title:
          'Bajo presión de la Casa Blanca, la Fed decide tasas hoy con el mercado apostando por un alza de 0,25 p.p. para contener la inflación',
        summary:
          'En la última reunión del FOMC en 2026, la autoridad monetaria liderada por Kevin Warsh busca mantener controlada la inflación frente a reclamos públicos del presidente Donald Trump por recortes; inversores aguardan proyecciones y señales sobre 2027.',
        dateAuthor: '09/12/2026 • Redacción DinhEuro',
        source:
          'Reserva Federal (FOMC), Tesoro de Estados Unidos y cobertura económica de Nueva York',
        readingTime: '5 min',
        keywords: [
          'fed decide tasas hoy kevin warsh donald trump 2026',
          'fomc alza 0 25 punto porcentual inflacion eeuu',
          'proyecciones economicas 2027 treasuries dolar wall street',
          'autonomia tecnica reserva federal casa blanca',
          'renta fija eeuu politica monetaria diciembre 2026',
        ],
        imageAlt:
          'Analistas en mesa de operaciones financieras observando gráficos bursátiles, cotizaciones en tiempo real y transmisión sobre la decisión de la Reserva Federal',
        fullContent: [
          'El Comité Federal de Mercado Abierto (FOMC) de la Reserva Federal anuncia este miércoles (9) su última decisión de política monetaria de 2026 bajo la mirada atenta de Wall Street. El mercado estadounidense descuenta ampliamente una subida de 0,25 puntos porcentuales para frenar la inflación persistente.',
          '## Qué observa hoy el mercado de Estados Unidos',
          'Kevin Warsh encabeza la reunión en medio de críticas públicas del presidente Donald Trump exigiendo recortes de tasas. Más allá del ajuste inmediato, los inversores analizan las proyecciones trimestrales para 2027, la rueda de prensa de Warsh y la autonomía técnica del banco central.',
          '## Impacto en bonos del Tesoro y activos estadounidenses',
          'Con proyecciones más conservadoras para 2027, los rendimientos de los Treasuries y el comportamiento del dólar siguen expuestos a cualquier tono más restrictivo (hawkish) en la conferencia de Warsh, marcando el apetito por riesgo en Nueva York.',
        ],
      },
    },
  },
  {
    id: 'bolsas-asia-avancam-balanca-comercial-china-juros-japao-2026',
    isoDate: '2026-12-08',
    imageUrl: '/assets/aistudio/image_5f5d874c.png',
    translations: {
      pt: {
        tag: 'Ásia, Comércio & Bancos Centrais',
        title:
          'Bolsas da Ásia avançam e descolam de Wall Street com foco na balança comercial da China e juros no Japão',
        summary:
          'Na contramão da realização no setor de inteligência artificial nos Estados Unidos, índices de Tóquio, Xangai, Hong Kong e Seul fecham em alta nesta terça-feira (8); mercado analisa resiliência das exportações chinesas, expectativa de superávit comercial robusto e aposta de 88% para alta de juros pelo Banco do Japão na próxima semana.',
        dateAuthor: '08/12/2026 • Redação DinhEuro',
        source:
          'Mercados financeiros asiáticos, Administração Geral das Alfândegas da China e Banco do Japão',
        readingTime: '5 min',
        keywords: [
          'bolsas asia nikkei 225 shanghai composite hang seng kospi',
          'superavit comercial china 950 bilhoes exportacoes asean',
          'banco do japao boj alta juros 88 por cento iene carry trade',
          'descolamento wall street ia semicondutores pboc yuan',
          'commodities brasil minerio ferro petroleo cambio real',
        ],
        imageAlt:
          'Panorama noturno do distrito financeiro de Lujiazui em Xangai às margens do rio Huangpu com o logotipo oficial do DinhEuro',
        fullContent: [
          'As bolsas da Ásia-Pacífico fecharam majoritariamente em alta nesta terça-feira (8), descolando-se da realização em tecnologia e IA em Wall Street. O Nikkei 225 (+0,85% a +1,10%), o Hang Seng (+1,15%), o CSI 300 (+0,78%), o Shanghai Composite (+0,62%) e o KOSPI (+0,68%) lideraram os ganhos com rotação de capital global e estímulos chineses.',
          '## Superávit chinês e aposta de alta pelo Banco do Japão',
          'O comércio exterior da China segue sustentando superávits mensais de US$ 90 bilhões a US$ 100 bilhões — acima de US$ 950 bilhões acumulados em 2026 — via diversificação para ASEAN, América Latina e UE e avanço em veículos elétricos, baterias e painéis solares. Em Tóquio, contratos futuros precificam 88,0% de chance de alta de 0,25 p.p. pelo Banco do Japão (BoJ) em 18 de dezembro, fortalecendo o Iene e reduzindo o carry trade.',
          '## Reflexos para o Brasil e o câmbio',
          'A firmeza industrial chinesa sustenta a demanda por minério de ferro, petróleo e agro brasileiro, enquanto o aperto sincronizado entre BoJ (dia 18) e BCE (dia 17) amplia a diversificação cambial global além do Dólar.',
        ],
      },
      en: {
        tag: 'Asia, Trade & Central Banks',
        title:
          'Asian Equities Advance and Decouple From Wall Street With Focus on China Trade Balance and Japan Rates',
        summary:
          'Bucking AI profit-taking in the United States, benchmarks in Tokyo, Shanghai, Hong Kong, and Seoul closed higher on Tuesday (December 8); markets weigh resilient Chinese exports, a robust trade surplus, and 88% odds of a Bank of Japan rate hike next week.',
        dateAuthor: 'Dec 08, 2026 • DinhEuro Editorial',
        source:
          'Asian equity markets, General Administration of Customs of China, and Bank of Japan',
        readingTime: '5 min',
        keywords: [
          'asian equities nikkei 225 shanghai composite hang seng kospi',
          'china trade surplus 950 billion exports asean',
          'bank of japan boj rate hike 88 percent yen carry trade',
          'decoupling wall street ai semiconductors pboc yuan',
          'brazil commodities iron ore oil fx real',
        ],
        imageAlt:
          'Twilight skyline of Shanghai Lujiazui financial district along the Huangpu River with the official DinhEuro emblem',
        fullContent: [
          'Asia-Pacific stock markets ended mostly higher on Tuesday (December 8), decoupling from technology and AI profit-taking on Wall Street. Tokyo’s Nikkei 225 (+0.85% to +1.10%), Hong Kong’s Hang Seng (+1.15%), CSI 300 (+0.78%), Shanghai Composite (+0.62%), and Seoul’s KOSPI (+0.68%) advanced on global portfolio rotation and Chinese stimulus support.',
          '## China’s Trade Surplus and Bank of Japan Tightening Bets',
          'China continues to post monthly trade surpluses of US$ 90–100 billion—exceeding US$ 950 billion year-to-date in 2026—backed by export diversification toward ASEAN, Latin America, and the EU alongside EVs, lithium batteries, and solar panels. In Tokyo, futures price an 88.0% probability of a 25 bps Bank of Japan (BoJ) hike on December 18, supporting the yen and unwinding carry trades.',
          '## What It Signals for Brazil and FX',
          'Resilient Chinese industrial demand sustains commodity inflows into Brazil, while synchronized tightening from the BoJ (Dec 18) and ECB (Dec 17) reinforces multi-currency diversification beyond the US dollar.',
        ],
      },
      es: {
        tag: 'Asia, Comercio y Bancos Centrales',
        title:
          'Bolsas de Asia avanzan y se desacoplan de Wall Street con foco en la balanza comercial de China y tasas en Japón',
        summary:
          'En sentido contrario a la toma de beneficios en inteligencia artificial en Estados Unidos, Tokio, Shanghái, Hong Kong y Seúl cierran al alza este martes (8); el mercado analiza la resiliencia exportadora china, un sólido superávit comercial y una apuesta del 88% a un alza de tasas del Banco de Japón.',
        dateAuthor: '08/12/2026 • Redacción DinhEuro',
        source:
          'Mercados financieros asiáticos, Administración General de Aduanas de China y Banco de Japón',
        readingTime: '5 min',
        keywords: [
          'bolsas asia nikkei 225 shanghai composite hang seng kospi',
          'superavit comercial china 950 mil millones exportaciones asean',
          'banco de japon boj alza tasas 88 por ciento yen carry trade',
          'desacople wall street ia semiconductores pboc yuan',
          'materias primas brasil hierro petroleo real',
        ],
        imageAlt:
          'Vista al anochecer del distrito financiero de Lujiazui en Shanghái junto al río Huangpu con el logotipo oficial de DinhEuro',
        fullContent: [
          'Las bolsas de Asia-Pacífico cerraron mayoritariamente al alza este martes (8), desacoplándose de la corrección en tecnología e IA de Wall Street. El Nikkei 225 (+0,85% a +1,10%), Hang Seng (+1,15%), CSI 300 (+0,78%), Shanghai Composite (+0,62%) y KOSPI (+0,68%) subieron apoyados por la rotación global de portafolios y los estímulos en China.',
          '## Superávit chino y apuesta por alza del Banco de Japón',
          'China mantiene superávits mensuales de US$ 90.000 a US$ 100.000 millones —superando los US$ 950.000 millones acumulados en 2026— gracias a la diversificación hacia ASEAN, América Latina y la UE y al auge en vehículos eléctricos, baterías y paneles solares. En Tokio, los futuros asignan un 88,0% de probabilidad a una subida de 0,25 p.p. del Banco de Japón (BoJ) el 18 de diciembre, fortaleciendo el yen.',
          '## Señales para Brasil y las divisas',
          'La solidez industrial china respalda las exportaciones brasileñas de mineral de hierro, petróleo y agro, mientras el ajuste simultáneo del BoJ (día 18) y del BCE (día 17) amplía el reequilibrio cambiario global más allá del dólar.',
        ],
      },
    },
  },
  {
    id: 'pacote-fiscal-derruba-bancos-ibovespa-166-5-mil-dolar-euro-2026',
    isoDate: '2026-12-08',
    imageUrl: '/assets/aistudio/image_adf37b0a.png',
    translations: {
      pt: {
        tag: 'Mercados, Fiscal & Câmbio',
        title:
          'Novo pacote fiscal derruba ações de bancos, leva Ibovespa aos 166,5 mil pontos e impulsiona Dólar e Euro',
        summary:
          'Recepção cautelosa ao limite de gastos de 1,8% e à proposta de elevar a CSLL dos bancos de 20% para 25% provoca sexta baixa seguida na B3; na véspera da "Super Quarta" de juros no Brasil e nos EUA, Dólar avança para R$ 5,78 e Euro encosta em R$ 6,28.',
        dateAuthor: '08/12/2026 • Redação DinhEuro',
        source: 'B3, Banco Central do Brasil e agências de mercado',
        readingTime: '5 min',
        keywords: [
          'ibovespa 166500 pontos pacote fiscal bancos csll 25',
          'dolar comercial 5 7837 euro 6 28 super quarta copom fed',
          'bpac11 itub4 bbdc4 bbas3 b3 bancos',
          'teto gastos 1 8 por cento lci lca iof cide big techs',
          'ajuste fiscal dezembro 2026 cambio brasil',
        ],
        imageAlt:
          'Fachada da sede da B3 no centro histórico de São Paulo ao entardecer com a bandeira do Brasil e o logotipo oficial do DinhEuro',
        fullContent: [
          'O mercado financeiro brasileiro opera sob forte pressão vendedora nesta terça-feira (8) após a divulgação da segunda etapa do ajuste fiscal. Por volta das 10h52, o Ibovespa recuava 1,41% aos 166.500 pontos — caminhando para sua sexta baixa consecutiva — enquanto o Dólar Comercial avançava 1,61% para R$ 5,7837 e o Euro Comercial operava entre R$ 6,27 e R$ 6,28.',
          '## Por que os bancos caíram e o pacote frustrou a B3?',
          'Investidores reagiram negativamente ao teto real de crescimento dos gastos em 1,8% ao ano (acima do 1,5% anteriormente ventilado) e à proposta de elevar a CSLL dos bancos de 20% para 25%, levando a carga nominal sobre o lucro do setor para 50% e pressionando papéis como BTG Pactual (-2,50%), Itaú (-1,31%) e Bradesco (-0,28%), além de novas cobranças sobre LCI/LCA, plataformas digitais e produtores rurais.',
          '## O impacto da "Super Quarta" no câmbio',
          'Na contagem regressiva para as decisões simultâneas do Copom e do Federal Reserve nesta quarta-feira (9), a percepção de risco fiscal e resistência no Congresso para cortar 30% das emendas mantém forte demanda por proteção em Dólar e Euro.',
        ],
      },
      en: {
        tag: 'Markets, Fiscal & FX',
        title:
          'New Fiscal Package Weighs on Bank Stocks, Sends Ibovespa to 166.5k Points and Lifts Dollar and Euro',
        summary:
          'Cautious reaction to the 1.8% spending cap and a proposal to raise bank CSLL tax from 20% to 25% triggers a sixth straight drop on B3; on the eve of "Super Wednesday" rate decisions in Brazil and the US, the dollar hits R$ 5.78 and the euro nears R$ 6.28.',
        dateAuthor: 'Dec 08, 2026 • DinhEuro Editorial',
        source: 'B3 Exchange, Central Bank of Brazil, and market agencies',
        readingTime: '5 min',
        keywords: [
          'ibovespa 166500 points fiscal package brazil bank csll 25',
          'usd brl 5 7837 eur brl 6 28 super wednesday copom fed',
          'bpac11 itub4 bbdc4 bbas3 b3 bank stocks',
          'spending cap 1 8 percent lci lca iof digital cide',
          'brazil fiscal adjustment december 2026 fx',
        ],
        imageAlt:
          'B3 stock exchange headquarters in downtown São Paulo at dusk with the Brazilian flag and official DinhEuro emblem',
        fullContent: [
          'Brazilian financial markets faced heavy selling pressure on Tuesday (December 8) as investors digested the second stage of the federal fiscal adjustment. Around 10:52 a.m. BRT, the Ibovespa fell 1.41% to 166,500 points—heading for its sixth consecutive decline—while the Commercial Dollar rose 1.61% to R$ 5.7837 and the Commercial Euro traded between R$ 6.27 and R$ 6.28.',
          '## Why Bank Stocks Slid and B3 Reacted Cautiously',
          'Markets reacted negatively to the 1.8% annual real spending cap (above the 1.5% figure previously leaked) and the proposal to lift bank CSLL tax from 20% to 25%, pushing combined nominal bank profit taxation to 50% and weighing on BTG Pactual (-2.50%), Itaú (-1.31%), and Bradesco (-0.28%), alongside new taxes on LCI/LCA bonds, big tech platforms, and large rural producers.',
          '## Countdown to "Super Wednesday" in FX',
          'Ahead of simultaneous monetary policy decisions by Brazil’s Copom and the US Federal Reserve on Wednesday (December 9), skepticism over fiscal execution and Congressional resistance to a 30% cut in parliamentary earmarks keeps hedging demand elevated in dollars and euros.',
        ],
      },
      es: {
        tag: 'Mercados, Fiscal y Divisas',
        title:
          'Nuevo paquete fiscal hunde acciones bancarias, lleva al Ibovespa a 166,5 mil puntos e impulsa al Dólar y al Euro',
        summary:
          'La recepción cautelosa al límite de gasto del 1,8% y a la propuesta de elevar la CSLL de los bancos del 20% al 25% provoca la sexta caída consecutiva en la B3; en la víspera del "Súper Miércoles" de tasas en Brasil y EE. UU., el dólar sube a R$ 5,78 y el euro roza R$ 6,28.',
        dateAuthor: '08/12/2026 • Redacción DinhEuro',
        source: 'B3, Banco Central de Brasil y agencias de mercado',
        readingTime: '5 min',
        keywords: [
          'ibovespa 166500 puntos paquete fiscal bancos csll 25',
          'dolar comercial 5 7837 euro 6 28 super miercoles copom fed',
          'bpac11 itub4 bbdc4 bbas3 b3 bancos',
          'techo gasto 1 8 por ciento lci lca iof cide digitales',
          'ajuste fiscal diciembre 2026 divisas brasil',
        ],
        imageAlt:
          'Fachada de la sede de la bolsa B3 en el centro histórico de São Paulo al atardecer con la bandera de Brasil y el logotipo oficial de DinhEuro',
        fullContent: [
          'El mercado financiero brasileño opera bajo fuerte presión vendedora este martes (8) tras la presentación de la segunda etapa del ajuste fiscal. Hacia las 10h52 de Brasilia, el Ibovespa caía un 1,41% hasta los 166.500 puntos —encaminándose a su sexta baja seguida—, mientras el Dólar Comercial avanzaba un 1,61% a R$ 5,7837 y el Euro Comercial operaba entre R$ 6,27 y R$ 6,28.',
          '## Por qué cayeron los bancos y decepcionó el paquete',
          'Los inversores reaccionaron negativamente al tope real de crecimiento del gasto en 1,8% anual (por encima del 1,5% filtrado previamente) y a la propuesta de subir la CSLL bancaria del 20% al 25%, elevando la carga nominal sobre las ganancias del sector al 50% y presionando a BTG Pactual (-2,50%), Itaú (-1,31%) y Bradesco (-0,28%), además de nuevos tributos sobre LCI/LCA, plataformas digitales y productores rurales.',
          '## Impacto del "Súper Miércoles" en el tipo de cambio',
          'En la cuenta regresiva para las decisiones simultáneas del Copom y la Reserva Federal este miércoles (9), la percepción de riesgo fiscal y la resistencia legislativa a recortar un 30% de las enmiendas parlamentarias sostienen una alta demanda de cobertura en dólares y euros.',
        ],
      },
    },
  },
  {
    id: 'bolsas-europeias-alerta-alta-juros-bce-euro-6-27-2026',
    isoDate: '2026-12-08',
    imageUrl: '/assets/aistudio/image_66e1c966.png',
    translations: {
      pt: {
        tag: 'BCE, Europa & Câmbio',
        title:
          'Bolsas europeias operam em alerta com aposta de nova alta de juros pelo BCE e puxam Euro para R$ 6,27',
        summary:
          'Mercado precifica em 98% a chance de o Banco Central Europeu elevar sua taxa básica para 2,75% ao ano na próxima semana; com inflação de 4% na Zona do Euro e discurso firme de dirigentes em Frankfurt, moeda única ganha tração frente ao Real.',
        dateAuthor: '08/12/2026 • Redação DinhEuro',
        source:
          'Banco Central Europeu (BCE), mercados financeiros europeus e Banco Central do Brasil',
        readingTime: '5 min',
        keywords: [
          'bolsas europeias bce taxa deposito 2 75 euro 6 27',
          'stoxx 600 dax cac 40 ftse 100 vestas thyssenkrupp',
          'emmanuel moulin pablo hernandez de cos inflacao 4 por cento',
          'eur usd 1 0825 1 0870 juros 30 anos 3 92',
          'boe 80 1 boj 88 aperto sincronizado dezembro 2026',
        ],
        imageAlt:
          'Sede do Banco Central Europeu em Frankfurt ao entardecer com a bandeira da União Europeia e o logotipo oficial do DinhEuro',
        fullContent: [
          'A nove dias da reunião de 17 de dezembro do Banco Central Europeu (BCE), os mercados precificam em 98,0% a chance de uma terceira alta consecutiva de 0,25 p.p. na taxa de depósito, de 2,50% para 2,75% ao ano, diante da inflação de 4,0% na Zona do Euro. Na Europa, futuros do STOXX 600 e do DAX avançam +0,40% buscando recuperação após o recuo puxado por tecnologia e pelo tombo de 18,5% da Vestas.',
          '## Discurso firme em Frankfurt e aperto sincronizado',
          'Declarações de Emmanuel Moulin e Pablo Hernández de Cos reforçaram a postura restritiva em Frankfurt, enquanto o mercado também projeta altas de 0,25 p.p. pelo Banco da Inglaterra (80,1%) e pelo Banco do Japão no dia 18 (88,0%).',
          '## O que muda para o Euro no Brasil',
          'Com futuros já apontando quase 50% de chance de a taxa europeia atingir 3,00% até março de 2027, o diferencial de retorno sustenta o par EUR/USD entre US$ 1,0825 e US$ 1,0870 e impulsiona o Euro Comercial no Brasil para R$ 6,27 (+1,38%), exigindo monitoramento diário entre as decisões do Fed e do BCE.',
        ],
      },
      en: {
        tag: 'ECB, Europe & FX',
        title:
          'European Equities Trade on Alert Over Expected ECB Rate Hike, Lifting the Euro to R$ 6.27',
        summary:
          'Markets price a 98% chance that the European Central Bank will lift its deposit rate to 2.75% next week; with 4% Eurozone inflation and hawkish remarks in Frankfurt, the single currency gains ground against the real.',
        dateAuthor: 'Dec 08, 2026 • DinhEuro Editorial',
        source:
          'European Central Bank (ECB), European equity markets, and Central Bank of Brazil',
        readingTime: '5 min',
        keywords: [
          'european stocks ecb deposit rate 2 75 eur brl 6 27',
          'stoxx 600 dax cac 40 ftse 100 vestas thyssenkrupp',
          'emmanuel moulin pablo hernandez de cos eurozone inflation 4 percent',
          'eur usd 1 0825 1 0870 european 30 year yield 3 92',
          'boe 80 1 boj 88 synchronized tightening december 2026',
        ],
        imageAlt:
          'European Central Bank headquarters in Frankfurt at dusk with the European Union flag and official DinhEuro emblem',
        fullContent: [
          'Nine days before the European Central Bank’s December 17 policy meeting, markets are pricing a 98.0% probability of a third consecutive 25 bps deposit-rate hike from 2.50% to 2.75% per year amid 4.0% Eurozone inflation. STOXX 600 and DAX futures rose 0.40% early Tuesday as markets looked to rebound from Monday’s tech pullback and an 18.5% plunge in Vestas.',
          '## Hawkish Signals in Frankfurt and Global Tightening',
          'Comments from ECB policymakers Emmanuel Moulin and Pablo Hernández de Cos reinforced restrictive expectations in Frankfurt, alongside market bets on 25 bps hikes from the Bank of England (80.1%) and the Bank of Japan on December 18 (88.0%).',
          '## What It Means for the Euro in Brazil',
          'With futures pricing nearly 50% odds of a 3.00% ECB rate by March 2027, wider European yield support lifted EUR/USD to 1.0825–1.0870 and pushed Brazil’s Commercial Euro to R$ 6.27 (+1.38%), warranting daily FX tracking between the Fed and ECB meetings.',
        ],
      },
      es: {
        tag: 'BCE, Europa y Divisas',
        title:
          'Las bolsas europeas operan en alerta por apuesta de nueva alza de tasas del BCE y llevan el Euro a R$ 6,27',
        summary:
          'El mercado asigna un 98% de probabilidad a que el Banco Central Europeo suba su tasa básica al 2,75% anual la próxima semana; con una inflación del 4% en la Eurozona y mensajes firmes desde Fráncfort, el euro gana tracción frente al real.',
        dateAuthor: '08/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central Europeo (BCE), mercados financieros europeos y Banco Central de Brasil',
        readingTime: '5 min',
        keywords: [
          'bolsas europeas bce tasa deposito 2 75 euro 6 27',
          'stoxx 600 dax cac 40 ftse 100 vestas thyssenkrupp',
          'emmanuel moulin pablo hernandez de cos inflacion 4 por ciento',
          'eur usd 1 0825 1 0870 bonos 30 anos 3 92',
          'boe 80 1 boj 88 ajuste sincronizado diciembre 2026',
        ],
        imageAlt:
          'Sede del Banco Central Europeo en Fráncfort al anochecer con la bandera de la Unión Europea y el logotipo oficial de DinhEuro',
        fullContent: [
          'A nueve días de la reunión del 17 de diciembre del Banco Central Europeo (BCE), los mercados asignan un 98,0% de probabilidad a una tercera subida consecutiva de 0,25 p.p. en la tasa de depósito, del 2,50% al 2,75% anual, ante una inflación del 4,0% en la Eurozona. Los futuros del STOXX 600 y del DAX suben 0,40% buscando reponerse tras la corrección tecnológica y el desplome del 18,5% en Vestas.',
          '## Discurso firme en Fráncfort y efecto dominó',
          'Declaraciones de Emmanuel Moulin y Pablo Hernández de Cos reforzaron el sesgo restrictivo en Fráncfort, mientras los inversores también anticipan alzas de 0,25 p.p. del Banco de Inglaterra (80,1%) y del Banco de Japón el día 18 (88,0%).',
          '## Qué cambia para el Euro en Brasil',
          'Con futuros otorgando casi un 50% de probabilidad a una tasa del 3,00% en marzo de 2027, el mayor diferencial de rendimiento sostiene el EUR/USD entre US$ 1,0825 y US$ 1,0870 e impulsa el Euro Comercial en Brasil hasta R$ 6,27 (+1,38%).',
        ],
      },
    },
  },
  {
    id: 'wall-street-espera-alta-juros-pressiona-dolar-euro-fed-2026',
    isoDate: '2026-12-08',
    imageUrl: '/assets/aistudio/image_531f10a4.png',
    translations: {
      pt: {
        tag: 'Bancos Centrais & Câmbio Global',
        title:
          'Wall Street opera em compasso de espera por alta de juros do Federal Reserve e pressiona Dólar e Euro no Brasil',
        summary:
          'Com o início da reunião de dois dias do FOMC nesta terça-feira (8), mercados precificam alta de 0,25 ponto percentual para a faixa de 4,00% a 4,25% ao ano; rendimento dos Treasuries de 10 anos supera 5% e impulsiona o Dólar para R$ 5,75 e o Euro para R$ 6,28.',
        dateAuthor: '08/12/2026 • Redação DinhEuro',
        source:
          'Federal Reserve (FOMC), mercado financeiro internacional e Banco Central do Brasil',
        readingTime: '5 min',
        keywords: [
          'federal reserve fomc alta juros dezembro 2026 kevin warsh',
          'treasury 10 anos 5 01 dxy 104 88 dolar 5 75 euro 6 28',
          'sp 500 7222 nasdaq 23826 dow jones 50420 wall street',
          'christopher waller voto divergente aperto monetario 2027',
          'flight to quality cambio brasil renda fixa eua',
        ],
        imageAlt:
          'Sede do Federal Reserve em Washington com a bandeira dos Estados Unidos ao entardecer e o logotipo oficial do DinhEuro',
        fullContent: [
          'Os mercados iniciam esta terça-feira (8) sob cautela com a abertura da última reunião do FOMC de 2026, que deve elevar os juros norte-americanos em 0,25 p.p. para 4,00%–4,25% ao ano na quarta-feira (9). As atenções se concentram no dot plot e na coletiva de Kevin Warsh em busca de sinais para 2027, após alertas de Bank of America e Morgan Stanley sobre possível postura hawkish e eventual voto divergente de Christopher Waller por alta de 0,50 p.p.',
          '## Treasuries acima de 5% e pressão em Wall Street e no câmbio',
          'Com o Treasury de 10 anos rompendo 5,01% ao ano e o Índice Dólar (DXY) a 104,88 pontos (+0,20%), futuros de Nova York ensaiam leve recuperação (S&P 500 +0,46%, Nasdaq +0,70% e Dow Jones +0,23%) após a realização no setor de IA.',
          '## Impacto direto no Brasil: Dólar a R$ 5,75 e Euro a R$ 6,28',
          'O movimento de busca por proteção global (flight to quality), somado à digestão local das medidas fiscais em Brasília, impulsionou o Dólar Comercial para R$ 5,75 (+1,06%) e o Euro Comercial para R$ 6,28 (+1,50%), exigindo cautela redobrada em remessas e compromissos internacionais até a decisão de quarta-feira.',
        ],
      },
      en: {
        tag: 'Central Banks & Global FX',
        title:
          'Wall Street Awaits Fed Rate Hike as Higher Yields Lift Dollar and Euro in Brazil',
        summary:
          'As the FOMC opens its two-day meeting on Tuesday (8), markets price a 25 bps hike to 4.00%–4.25%; 10-year Treasury yields top 5% and push USD/BRL to R$ 5.75 and EUR/BRL to R$ 6.28.',
        dateAuthor: 'Dec 08, 2026 • DinhEuro Editorial',
        source:
          'Federal Reserve (FOMC), international market data, and Central Bank of Brazil',
        readingTime: '5 min',
        keywords: [
          'federal reserve fomc rate hike december 2026 kevin warsh',
          '10 year treasury 5 01 dxy 104 88 usd brl 5 75 eur brl 6 28',
          'sp 500 7222 nasdaq 23826 dow jones 50420 wall street',
          'christopher waller dissent hawkish 2027 outlook',
          'flight to quality brazil fx fixed income yields',
        ],
        imageAlt:
          'Federal Reserve headquarters in Washington, D.C. at dusk with the U.S. flag and official DinhEuro emblem',
        fullContent: [
          'Global markets opened Tuesday (December 8) cautiously ahead of the Federal Reserve’s final 2026 FOMC meeting, with futures pricing a 0.25-percentage-point rate hike to the 4.00%–4.25% range on Wednesday (December 9). Focus centers on updated quarterly projections (dot plot) and Chair Kevin Warsh’s press briefing, amid warnings from Bank of America and Morgan Stanley of a hawkish early-2027 stance and potential dissent from Governor Christopher Waller favoring a 50 bps move.',
          '## 10-Year Treasury Above 5% and Wall Street Positioning',
          'As 10-year U.S. Treasury yields broke above 5.01% and the DXY dollar index climbed to 104.88 (+0.20%), U.S. equity futures edged higher pre-market (S&P 500 +0.46%, Nasdaq +0.70%, Dow +0.23%) following Monday’s AI-led tech pullback.',
          '## Impact on Brazil: Dollar at R$ 5.75 and Euro at R$ 6.28',
          'Global flight-to-quality flows into 5%+ dollar yields—alongside domestic assessment of Brasília’s fiscal package—pushed Commercial USD to R$ 5.75 (+1.06%) and Commercial EUR to R$ 6.28 (+1.50%), warranting caution for near-term FX payments until Wednesday’s announcement.',
        ],
      },
      es: {
        tag: 'Bancos Centrales y Divisas Globales',
        title:
          'Wall Street opera a la espera del alza de tasas de la Reserva Federal y presiona al Dólar y al Euro en Brasil',
        summary:
          'Con el inicio de la reunión del FOMC este martes (8), los mercados descuentan un alza de 0,25 p.p. al rango de 4,00%–4,25%; el Treasury a 10 años supera el 5% e impulsa el Dólar a R$ 5,75 y el Euro a R$ 6,28.',
        dateAuthor: '08/12/2026 • Redacción DinhEuro',
        source:
          'Reserva Federal (FOMC), mercados internacionales y Banco Central de Brasil',
        readingTime: '5 min',
        keywords: [
          'reserva federal fomc alza tasas diciembre 2026 kevin warsh',
          'treasury 10 anos 5 01 dxy 104 88 dolar 5 75 euro 6 28',
          'sp 500 7222 nasdaq 23826 dow jones 50420 wall street',
          'christopher waller voto disidente sesgo hawkish 2027',
          'flight to quality tipo de cambio brasil renta fija eeuu',
        ],
        imageAlt:
          'Sede de la Reserva Federal en Washington al anochecer con la bandera estadounidense y el logotipo oficial de DinhEuro',
        fullContent: [
          'Los mercados globales abren este martes (8) con cautela ante el inicio de la última reunión de 2026 del FOMC, donde el consenso descuenta un alza de 0,25 puntos porcentuales hasta el rango de 4,00%–4,25% anual este miércoles (9). La atención se centra en el dot plot y la rueda de prensa de Kevin Warsh, mientras Bank of America y Morgan Stanley advierten un sesgo restrictivo en el inicio de 2027 y analistas vigilan un eventual voto disidente de Christopher Waller por 0,50 p.p.',
          '## Treasuries sobre 5% y rebote moderado en Nueva York',
          'Con el rendimiento del bono estadounidense a 10 años superando el 5,01% anual y el Índice Dólar (DXY) en 104,88 puntos (+0,20%), los futuros de Wall Street ensayan un leve repunte (S&P 500 +0,46%, Nasdaq +0,70% y Dow Jones +0,23%) tras la toma de ganancias en tecnología e IA.',
          '## Impacto en Brasil: Dólar a R$ 5,75 y Euro a R$ 6,28',
          'El flujo defensivo hacia rendimientos en dólares por encima del 5%, sumado a la digestión local del paquete fiscal en Brasilia, impulsó el Dólar Comercial a R$ 5,75 (+1,06%) y el Euro Comercial a R$ 6,28 (+1,50%), exigiendo cautela en operaciones cambiarias hasta el anuncio del miércoles.',
        ],
      },
    },
  },
  {
    id: 'novo-pacote-fiscal-100-4-bilhoes-2027-teto-emendas-lci-lca',
    isoDate: '2026-12-07',
    imageUrl: '/assets/aistudio/image_488c27e5.png',
    translations: {
      pt: {
        tag: 'Política Fiscal & Mercado Financeiro',
        title:
          'Novo pacote fiscal mira ganho de R$ 100,4 bilhões em 2027 com teto para gastos, corte em emendas e imposto sobre LCI/LCA',
        summary:
          'Apresentado por Dario Durigan, Bruno Moretti e Luiz Carlos Trabuco nesta segunda-feira (7), plano combina PEC e Projeto de Lei para conter despesas obrigatórias, tributar títulos isentos e estabilizar a dívida pública até 2030.',
        dateAuthor: '07/12/2026 • Redação DinhEuro',
        source:
          'Ministério da Fazenda, Ministério do Planejamento e Orçamento e Congresso Nacional',
        readingTime: '6 min',
        keywords: [
          'novo pacote fiscal 100 4 bilhoes 2027 dario durigan',
          'bruno moretti luiz carlos trabuco plano equilibrio contas publicas',
          'trava gastos 1 8 por cento corte 30 emendas precatorios',
          'iof lci lca 5 por cento csll bancos 25 agronegocio 10',
          'fundo investimentos estruturantes tcu jaques wagner paulo pimenta',
        ],
        imageAlt:
          'Paulo Pimenta, Bruno Moretti, Dario Durigan e Luiz Carlos Trabuco em coletiva oficial de apresentação do novo pacote fiscal de R$ 100,4 bilhões com o selo DinhEuro',
        fullContent: [
          'O governo federal detalhou nesta segunda-feira (7) o Plano de Equilíbrio das Contas Públicas e Ampliação de Investimentos, combinando PEC e Projeto de Lei para reforçar o resultado primário de 2027 em R$ 100,4 bilhões — R$ 78,4 bilhões via medidas constitucionais e R$ 22 bilhões em receitas. Apresentado por Dario Durigan, Bruno Moretti e Luiz Carlos Trabuco, o texto limita o crescimento real das despesas abaixo de 1,8% ao ano quando a dívida subir, veda novos pisos até 2030, corta em 30% emendas e fundos partidário e eleitoral, e projeta economia de R$ 15 bilhões com precatórios.',
          '## Tributação de LCI/LCA, bancos e alta renda rural',
          'Na frente arrecadatória, o Executivo prevê IOF sobre novas emissões de LCI e LCA equivalente a 5% de IR, elevação da CSLL dos bancos de 20% para 25% e alíquota mínima de 10% de IRPF para produtores rurais com renda anual acima de R$ 600 mil.',
          '## Fundo estruturante, câmbio e curva de juros',
          'Metade da economia gerada na PEC abastecerá um Fundo de Investimentos Estruturantes fiscalizado pelo TCU rumo a 20% do PIB em investimentos até 2030. Para câmbio e renda fixa, a trava de gastos abaixo de 1,8% e o fim da assimetria tributária de papéis isentos reduzem o prêmio de risco sobre Dólar e Euro e ancoram a rolagem do Tesouro.',
        ],
      },
      en: {
        tag: 'Fiscal Policy & Financial Markets',
        title:
          'New Fiscal Package Targets R$ 100.4 Billion Gain in 2027 With Spending Cap, Earmark Cuts, and Tax on LCI/LCA',
        summary:
          'Unveiled by Dario Durigan, Bruno Moretti, and Luiz Carlos Trabuco on Monday (7), the plan pairs a Constitutional Amendment and ordinary bill to curb mandatory spending, tax exempt securities, and stabilize public debt by 2030.',
        dateAuthor: 'Dec 07, 2026 • DinhEuro Editorial',
        source:
          'Brazilian Ministry of Finance, Ministry of Planning and Budget, and National Congress',
        readingTime: '6 min',
        keywords: [
          'brazil fiscal package 100 4 billion 2027 dario durigan',
          'bruno moretti luiz carlos trabuco public debt stabilization 2030',
          'spending trigger 1 8 percent 30 percent earmark cut',
          'iof lci lca 5 percent bank csll 25 agribusiness 10 irpf',
          'structuring investment fund tcu jaques wagner paulo pimenta',
        ],
        imageAlt:
          'Paulo Pimenta, Bruno Moretti, Dario Durigan, and Luiz Carlos Trabuco at the official press briefing unveiling Brazil’s R$ 100.4 billion fiscal package with the DinhEuro emblem',
        fullContent: [
          'Brazil’s federal government detailed on Monday (December 7) its Plan for Public Accounts Balance and Investment Expansion, pairing a Constitutional Amendment (PEC) and a bill (PL) to strengthen the 2027 primary balance by R$ 100.4 billion—R$ 78.4 billion from constitutional reforms and R$ 22 billion from revenue measures. Presented by Dario Durigan, Bruno Moretti, and Luiz Carlos Trabuco, the PEC caps real expenditure growth below 1.8% annually when debt rises, bans new spending floors through 2030, cuts congressional earmarks and party/electoral funds by 30%, and targets R$ 15 billion in precatórios savings.',
          '## LCI/LCA Tax, Banks’ CSLL, and High-Income Agribusiness',
          'On the revenue front, the executive sets an IOF levy on new LCI and LCA issuances equivalent to a 5% income tax, raises financial institutions’ CSLL from 20% to 25%, and introduces a 10% minimum personal income tax floor for rural producers earning above R$ 600,000 annually.',
          '## Structuring Fund, FX, and Yield Curve Impact',
          'Half of PEC savings will fund a TCU-overseen Structuring Investment Fund targeting 20% of GDP investment by 2030. For FX and fixed income, curbing spending below 1.8% and narrowing exempt-bond tax advantages compress risk premia on USD and EUR while anchoring Treasury debt rollovers.',
        ],
      },
      es: {
        tag: 'Política Fiscal y Mercado Financiero',
        title:
          'Nuevo paquete fiscal apunta a ganancia de R$ 100,4 mil millones en 2027 con techo de gasto, recorte en enmiendas e impuesto a LCI/LCA',
        summary:
          'Presentado por Dario Durigan, Bruno Moretti y Luiz Carlos Trabuco este lunes (7), el plan combina PEC y Proyecto de Ley para contener gastos obligatorios, gravar títulos exentos y estabilizar la deuda pública hacia 2030.',
        dateAuthor: '07/12/2026 • Redacción DinhEuro',
        source:
          'Ministerio de Hacienda, Ministerio de Planificación y Presupuesto y Congreso Nacional de Brasil',
        readingTime: '6 min',
        keywords: [
          'nuevo paquete fiscal 100 4 mil millones 2027 dario durigan',
          'bruno moretti luiz carlos trabuco deuda publica 2030',
          'techo gasto 1 8 por ciento recorte 30 enmiendas precatorios',
          'iof lci lca 5 por ciento csll bancos 25 agronegocio 10',
          'fondo inversiones estructurantes tcu jaques wagner paulo pimenta',
        ],
        imageAlt:
          'Paulo Pimenta, Bruno Moretti, Dario Durigan y Luiz Carlos Trabuco en la rueda de prensa oficial del nuevo paquete fiscal de R$ 100,4 mil millones con el emblema de DinhEuro',
        fullContent: [
          'El gobierno federal presentó este lunes (7) los detalles del Plan de Equilibrio de las Cuentas Públicas y Ampliación de Inversiones, articulando una PEC y un Proyecto de Ley para reforzar el resultado primario de 2027 en R$ 100,4 mil millones —R$ 78,4 mil millones en cambios constitucionales y R$ 22 mil millones en ingresos—. Anunciado por Dario Durigan, Bruno Moretti y Luiz Carlos Trabuco, el texto limita la expansión real del gasto por debajo del 1,8% anual cuando la deuda suba, prohíbe nuevos pisos hasta 2030, recorta 30% en enmiendas y fondos políticos y estima R$ 15 mil millones de ahorro en precatórios.',
          '## Tributación de LCI/LCA, bancos y agro de altos ingresos',
          'Del lado recaudatorio, se instituye un IOF sobre nuevas emisiones de LCI y LCA equivalente al 5% de impuesto sobre la renta, se eleva la CSLL bancaria del 20% al 25% y se crea una alícuota mínima del 10% de IRPF para grandes productores rurales con ingresos anuales superiores a R$ 600 mil.',
          '## Fondo estructurante, divisas y curva de tasas',
          'La mitad del ahorro constitucional financiará un Fondo de Inversiones Estructurantes fiscalizado por el TCU rumbo al 20% del PIB en inversión hacia 2030, reduciendo la prima de riesgo sobre Dólar y Euro y anclando los vencimientos del Tesoro.',
        ],
      },
    },
  },
  {
    id: 'nova-pec-ajuste-fiscal-congresso-real-euro-juros-2026',
    isoDate: '2026-12-07',
    imageUrl: '/assets/aistudio/image_ec702330.png',
    translations: {
      pt: {
        tag: 'Política Fiscal & Câmbio',
        title:
          'Nova PEC do ajuste fiscal chega ao Congresso hoje (7): o que está em jogo para o Real, o Euro e os juros',
        summary:
          'Com a votação do Orçamento de 2027 marcada para 17 de dezembro, governo envia segunda etapa da contenção de gastos ao Senado; entenda como o pacote afeta o risco fiscal, a taxa Selic e o poder de compra do brasileiro frente ao Euro e ao Dólar.',
        dateAuthor: '07/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Brasil (Boletim Focus), Congresso Nacional e agências de notícias',
        readingTime: '6 min',
        keywords: [
          'nova pec ajuste fiscal congresso dezembro 2026',
          'ploa 2027 superavit primario eduardo braga',
          'plano moretti 50 1 bilhoes luiz carlos trabuco',
          'euro comercial 6 16 6 17 selic 13 75 focus',
          'camilo santana davi alcolumbre hugo motta senado',
        ],
        imageAlt:
          'Congresso Nacional em Brasília ao entardecer com a bandeira do Brasil hasteada em destaque diante das torres e cúpulas iluminadas',
        fullContent: [
          'As mesas de câmbio operam nesta segunda-feira (7) atentas ao protocolo da Proposta de Emenda à Constituição (PEC) que inaugura a segunda fase do ajuste fiscal, sob pressão para votação antes da PLOA de 2027 em 17 de dezembro. Com o Euro Comercial oscilando entre R$ 6,16 e R$ 6,17, o relator Eduardo Braga sinalizou que sem esse corte de gastos não há margem para projetar superávit primário no Orçamento.',
          '## Os pilares da PEC e o Plano Moretti no Senado',
          'Estruturado com participação de Luiz Carlos Trabuco e do ministro Bruno Moretti (Plano Moretti, com ganho estimado de até R$ 50,1 bilhões em 2027), o texto cria gatilhos para gastos obrigatórios vinculados à dívida pública, revê emendas parlamentares de execução obrigatória e reorganiza precatórios, preservando pisos de Saúde, Educação e benefícios sociais sob relatoria de Camilo Santana.',
          '## O que observar para Euro, Dólar e Selic',
          'Com Selic em 13,75% e IPCA de 2026 em 5,17% no Boletim Focus, aprovação célere até 17 de dezembro tende a aliviar o prêmio de risco e acomodar o câmbio, enquanto eventual fatiamento mantém a volatilidade elevada para importadores e viajantes.',
        ],
      },
      en: {
        tag: 'Fiscal Policy & FX',
        title:
          'New Fiscal Adjustment Constitutional Amendment Reaches Congress Today (7): What Is at Stake for the Real, Euro, and Rates',
        summary:
          'With the 2027 Budget vote set for December 17, the government sends the second phase of spending curbs to the Senate; see how the package affects fiscal risk, the Selic rate, and purchasing power against the Euro and Dollar.',
        dateAuthor: 'Dec 07, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Brazil (Focus Survey), National Congress of Brazil, and wire agencies',
        readingTime: '6 min',
        keywords: [
          'brazil fiscal adjustment pec congress december 2026',
          '2027 budget ploa primary surplus eduardo braga',
          'plano moretti 50 1 billion luiz carlos trabuco',
          'commercial euro 6 16 6 17 selic 13 75 focus',
          'camilo santana davi alcolumbre hugo motta senate',
        ],
        imageAlt:
          'Brazil’s National Congress in Brasília at dusk with the illuminated twin towers, domes, and the Brazilian flag flying prominently in the foreground',
        fullContent: [
          'Currency desks open Monday (December 7) focused on the filing of the Constitutional Amendment Bill (PEC) launching phase two of Brazil’s fiscal adjustment ahead of the December 17 vote on the 2027 Budget (PLOA). With the Commercial Euro trading near R$ 6.16–6.17, Budget rapporteur Senator Eduardo Braga signaled there is no technical room to forecast a primary surplus without this second round of spending curbs.',
          '## Core Pillars and the Senate Fast-Track Strategy',
          'Crafted with incoming Finance Minister nominee Luiz Carlos Trabuco and Planning Minister Bruno Moretti (Plano Moretti, targeting up to R$ 50.1 billion in 2027 primary balance improvement), the bill introduces debt-linked triggers on mandatory spending, trims mandatory congressional earmarks, and alters court-ordered debt (precatórios) rules while preserving Health, Education, and social floors under Senate rapporteur Camilo Santana.',
          '## Outlook for Euro, Dollar, and Selic',
          'With Focus consensus at 13.75% Selic and 5.17% 2026 IPCA inflation, swift passage by December 17 could ease FX risk premia, whereas delays would keep volatility elevated for importers and travelers.',
        ],
      },
      es: {
        tag: 'Política Fiscal y Divisas',
        title:
          'Nueva PEC del ajuste fiscal llega hoy (7) al Congreso: qué está en juego para el Real, el Euro y las tasas',
        summary:
          'Con la votación del Presupuesto 2027 fijada para el 17 de diciembre, el gobierno envía la segunda fase de contención del gasto al Senado; vea el impacto sobre el riesgo fiscal, la tasa Selic y el poder adquisitivo frente al Euro y al Dólar.',
        dateAuthor: '07/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Brasil (Boletín Focus), Congreso Nacional y agencias de noticias',
        readingTime: '6 min',
        keywords: [
          'nueva pec ajuste fiscal congreso diciembre 2026',
          'ploa 2027 superavit primario eduardo braga',
          'plan moretti 50 1 mil millones luiz carlos trabuco',
          'euro comercial 6 16 6 17 selic 13 75 focus',
          'camilo santana davi alcolumbre hugo motta senado',
        ],
        imageAlt:
          'Congreso Nacional de Brasil en Brasilia al anochecer con la bandera nacional izada frente a las torres y cúpulas iluminadas',
        fullContent: [
          'Las mesas cambiarias abren este lunes (7) pendientes de la radicación de la Propuesta de Enmienda Constitucional (PEC) que inicia la segunda fase del ajuste fiscal antes de la votación del Presupuesto 2027 prevista para el 17 de diciembre. Con el Euro Comercial oscilando entre R$ 6,16 y R$ 6,17, el ponente Eduardo Braga advirtió que sin este recorte no hay margen técnico para proyectar superávit primario.',
          '## Pilares de la PEC y el Plan Moretti en el Senado',
          'Diseñado con la participación de Luiz Carlos Trabuco y del ministro Bruno Moretti (Plan Moretti, con mejora estimada de hasta R$ 50,1 mil millones en 2027), el texto introduce gatillos automáticos sobre gastos obligatorios vinculados a la deuda pública, revisa enmiendas parlamentarias y reordena pagos judiciales (precatórios), preservando Salud, Educación y pisos sociales bajo la ponencia de Camilo Santana.',
          '## Qué vigilar para Euro, Dólar y Selic',
          'Con la Selic en 13,75% y el IPCA de 2026 en 5,17% según el Boletín Focus, una aprobación rápida hasta el 17 de diciembre aliviaría la prima de riesgo cambiaria, mientras que eventuales demoras prolongarían la volatilidad.',
        ],
      },
    },
  },
  {
    id: 'dolar-forte-impulsiona-luxo-viagens-baby-boomers-europa-natal-2026',
    isoDate: '2026-12-06',
    imageUrl: '/assets/aistudio/image_49345ac6.png',
    translations: {
      pt: {
        tag: 'Câmbio Global & Turismo de Luxo',
        title:
          'Dólar forte impulsiona compras de luxo e viagens de baby boomers americanos à Europa neste Natal',
        summary:
          'Detentores de 52% da riqueza das famílias nos Estados Unidos, consumidores mais velhos ampliam em 36% os gastos internacionais com artigos de alto padrão enquanto o euro opera em patamar enfraquecido.',
        dateAuthor: '06/12/2026 • Redação DinhEuro',
        source:
          'Bank of America Institute, Federal Reserve, Veeve, Comissão Europeia, Resolution Foundation e Fortune',
        readingTime: '5 min',
        keywords: [
          'dolar forte baby boomers compras luxo europa natal 2026',
          'indice dolar dxy 103 44 euro enfraquecido cambio',
          'bank of america institute gastos internacionais 36 por cento',
          'federal reserve 97 4 trilhoes riqueza familias eua',
          'reservas natal londres paris veeve 41 por cento',
        ],
        imageAlt:
          'Ilustração DinhEuro com turistas americanos em viagem de compras na Europa entre símbolos de dólar e euro diante de pontos turísticos de Paris, Londres e Roma',
        fullContent: [
          'Com o Índice Dólar (DXY) na máxima de 19 meses (103,44 pontos) e o euro no menor patamar frente à divisa americana desde abril de 2025, consumidores baby boomers dos Estados Unidos (nascidos entre 1946 e 1964) aceleram gastos com turismo e luxo na Europa neste Natal. Segundo o Bank of America Institute, as despesas da geração com artigos de alto padrão no exterior saltaram 36% em outubro na comparação anual — ritmo 12 vezes superior à média das demais faixas etárias.',
          '## Riqueza de US$ 97,4 trilhões e salto em Londres e Paris',
          'Dados do Federal Reserve do 2º trimestre de 2026 mostram que os baby boomers detêm US$ 97,4 trilhões (52% da riqueza familiar dos EUA), enquanto americanos com 55 anos ou mais concentram três quartos do total. Esse poder de compra levou cidadãos dos EUA a responderem por 41% das reservas natalinas de imóveis de luxo da Veeve em Londres e Paris, ante 22% em 2024–2025, e manteve quase 40% dos gastos internacionais com cartões do Bank of America concentrados na Europa.',
          '## Inflação europeia e janela cambial até 2027',
          'Enquanto a inflação de 4% na Zona do Euro limita o consumo europeu a 1,3% em 2026 e o turismo estrangeiro nos EUA cai 5,7%, o BofA Global Research projeta que a janela cambial favorável aos americanos deve persistir ao longo do primeiro semestre de 2027.',
        ],
      },
      en: {
        tag: 'Global FX & Luxury Travel',
        title:
          'Strong Dollar Fuels US Baby Boomers’ Luxury Shopping and Christmas Travel to Europe',
        summary:
          'Holding 52% of U.S. household wealth, older consumers lift overseas luxury spending by 36% as the euro trades at weakened levels against the greenback.',
        dateAuthor: 'Dec 06, 2026 • DinhEuro Editorial',
        source:
          'Bank of America Institute, Federal Reserve, Veeve, European Commission, Resolution Foundation, and Fortune',
        readingTime: '5 min',
        keywords: [
          'strong dollar us baby boomers luxury shopping europe christmas 2026',
          'dollar index dxy 103 44 weak euro exchange rate',
          'bank of america institute overseas luxury spending 36 percent',
          'federal reserve 97 4 trillion baby boomer wealth',
          'london paris christmas rentals veeve 41 percent',
        ],
        imageAlt:
          'DinhEuro editorial illustration showing American travelers shopping in Europe framed by dollar and euro symbols alongside Paris, London, and Rome landmarks',
        fullContent: [
          'With the U.S. Dollar Index (DXY) reaching a 19-month high of 103.44 in November and the euro trading at its weakest level since April 2025, American baby boomers (born 1946–1964) are leading a surge in European holiday travel and luxury purchases. Bank of America Institute figures show boomer overseas luxury card spending jumped 36% year-over-year in October—roughly 12 times faster than the average across other age cohorts.',
          '## US$ 97.4 Trillion in Wealth and London–Paris Booking Surge',
          'Federal Reserve Q2 2026 Distributional Financial Accounts show baby boomers hold US$ 97.4 trillion, or 52% of U.S. household net worth, with Americans aged 55 and older owning three-quarters of total wealth. Reflecting that purchasing power, luxury rental platform Veeve reports U.S. guests now represent 41% of Christmas bookings in London and Paris (up from 22% in 2024–2025), while Europe captured nearly 40% of Bank of America overseas card outlays across the first ten months of 2026.',
          '## European Inflation and the 2027 FX Window',
          'As 4% Eurozone inflation caps European consumption growth at 1.3% and foreign visits to the U.S. drop 5.7%, BofA Global Research expects this favorable FX window for American travelers to endure through the first half of 2027.',
        ],
      },
      es: {
        tag: 'Divisas Globales y Turismo de Lujo',
        title:
          'El dólar fuerte impulsa compras de lujo y viajes de baby boomers estadounidenses a Europa esta Navidad',
        summary:
          'Con el 52% de la riqueza de los hogares de EE. UU., los consumidores mayores amplían un 36% su gasto internacional en artículos de alta gama mientras el euro opera debilitado.',
        dateAuthor: '06/12/2026 • Redacción DinhEuro',
        source:
          'Bank of America Institute, Reserva Federal, Veeve, Comisión Europea, Resolution Foundation y Fortune',
        readingTime: '5 min',
        keywords: [
          'dolar fuerte baby boomers compras lujo europa navidad 2026',
          'indice dolar dxy 103 44 euro debilitado cambio',
          'bank of america institute gasto lujo exterior 36 por ciento',
          'reserva federal 97 4 billones riqueza hogares eeuu',
          'reservas navidad londres paris veeve 41 por ciento',
        ],
        imageAlt:
          'Ilustración editorial de DinhEuro con turistas estadounidenses de compras en Europa rodeados de símbolos de dólar y euro frente a monumentos de París, Londres y Roma',
        fullContent: [
          'Con el Índice Dólar (DXY) en máximos de 19 meses (103,44 puntos) y el euro en su nivel más bajo frente al billete verde desde abril de 2025, los baby boomers de Estados Unidos (nacidos entre 1946 y 1964) lideran una ola de viajes y compras de lujo en Europa esta Navidad. Según el Bank of America Institute, su gasto en artículos de alta gama en el exterior creció un 36% interanual en octubre, cerca de 12 veces más rápido que el promedio de otras generaciones.',
          '## Riqueza de US$ 97,4 billones y auge en Londres y París',
          'Las Cuentas Financieras Distributivas de la Reserva Federal del 2.º trimestre de 2026 muestran que los baby boomers concentran US$ 97,4 billones (52% de la riqueza familiar en EE. UU.), mientras los mayores de 55 años reúnen tres cuartas partes del total. En la plataforma Veeve, los viajeros estadounidenses ya alcanzan el 41% de las reservas navideñas en Londres y París frente al 22% en 2024–2025, y Europa absorbió casi el 40% del gasto exterior con tarjetas del Bank of America.',
          '## Inflación europea y ventana cambiaria hasta 2027',
          'Mientras la inflación del 4% en la Eurozona frena el consumo europeo al 1,3% y el turismo receptivo en EE. UU. retrocede un 5,7%, BofA Global Research prevé que la ventana cambiaria favorable persistirá durante el primer semestre de 2027.',
        ],
      },
    },
  },
  {
    id: 'bitcoin-recua-14-por-cento-aproxima-40-mil-etfs-quantica-2026',
    isoDate: '2026-12-05',
    imageUrl: '/assets/aistudio/image_9cd4b388.png',
    translations: {
      pt: {
        tag: 'Criptoativos & Fluxo Institucional',
        title:
          'Bitcoin (BTC) recua mais de 14% e se aproxima dos US$ 40 mil; entenda os fatores por trás da queda',
        summary:
          'Receios sobre avanços na computação quântica e inteligência artificial, resgates bilionários em ETFs à vista nos EUA e piora no sentimento dos investidores derrubam a principal criptomoeda do mercado.',
        dateAuthor: '05/12/2026 • Redação DinhEuro',
        source:
          'Binance, The Block, Agência de Segurança Nacional dos EUA (NSA) e relatório Standard Chartered',
        readingTime: '4 min',
        keywords: [
          'bitcoin btc recua 14 por cento 43926 2026',
          'saidas etfs bitcoin ibit blackrock fbtc fidelity',
          'indice fear greed 2 medo extremo criptoativos',
          'computacao quantica ia seguranca blockchain nsa',
          'standard chartered projecao bitcoin 2026 2027',
        ],
        imageAlt:
          'Infográfico DinhEuro com alerta de queda histórica no mercado de criptoativos: Bitcoin (BTC) recua 14,31% em 24h a US$ 43.926, saídas de ETFs somam US$ 715,6 milhões e índice Fear & Greed marca 2 pontos em medo extremo',
        fullContent: [
          'O mercado de criptoativos enfrenta uma forte onda vendedora neste sábado (5), com o Bitcoin (BTC) acumulando queda de 14,31% em 24 horas e negociado na faixa de US$ 43.926,06 pela manhã, após tocar mínima de US$ 41.949,04 segundo dados da Binance. O recuo amplia a desvalorização para 65,2% frente à máxima histórica de US$ 126.198,07 e levou o índice Fear & Greed a despencar para 2 pontos ("medo extremo"), com 74% dos participantes apontando viés pessimista no curto prazo.',
          '## Riscos tecnológicos e resgates de US$ 715,6 milhões em ETFs',
          'Além do alerta renovado da NSA sobre transição preventiva para criptografia pós-quântica diante do avanço conjunto de computação quântica e IA — embora sem falhas comprovadas na rede —, o fluxo institucional pesou com resgates líquidos de US$ 715,6 milhões nos ETFs à vista nos EUA na quinta-feira (3), liderados por IBIT da BlackRock (-US$ 420,4 milhões) e FBTC da Fidelity (-US$ 203,6 milhões), segundo o portal The Block.',
          '## Revisão de projeções para 2026 e 2027',
          'Mesmo com dados mais fracos do mercado de trabalho norte-americano aliviando apostas de aperto monetário do Fed, a aversão ao risco prevaleceu e levou o Standard Chartered a cortar sua projeção do Bitcoin no fim de 2026 de US$ 100 mil para US$ 60 mil e de 2027 de US$ 200 mil para US$ 100 mil.',
        ],
      },
      en: {
        tag: 'Digital Assets & Institutional Flows',
        title:
          'Bitcoin (BTC) Slides Over 14% Near US$ 40,000; What Is Driving the Sell-Off',
        summary:
          'Concerns over advances in quantum computing and artificial intelligence, heavy outflows from U.S. spot ETFs, and deteriorating investor sentiment drag down the leading cryptocurrency.',
        dateAuthor: 'Dec 05, 2026 • DinhEuro Editorial',
        source:
          'Binance, The Block, U.S. National Security Agency (NSA), and Standard Chartered research',
        readingTime: '4 min',
        keywords: [
          'bitcoin btc drops 14 percent 43926 2026',
          'us spot bitcoin etf outflows ibit blackrock fbtc fidelity',
          'crypto fear greed index 2 extreme fear',
          'quantum computing ai blockchain cryptography nsa',
          'standard chartered bitcoin forecast 2026 2027',
        ],
        imageAlt:
          'DinhEuro market briefing graphic showing Bitcoin (BTC) down 14.31% over 24 hours at US$ 43,926 alongside US$ 715.6 million in ETF outflows and a Fear & Greed reading of 2 (extreme fear)',
        fullContent: [
          'Digital asset markets came under heavy selling pressure on Saturday (December 5) as Bitcoin (BTC) fell 14.31% over 24 hours to trade around US$ 43,926.06 in morning trading after touching an intraday low of US$ 41,949.04, per Binance data. The slide deepens the pullback to 65.2% below its all-time peak of US$ 126,198.07 and pushed the Fear & Greed Index down to 2 points ("extreme fear"), with 74% of surveyed participants expressing near-term bearish sentiment.',
          '## Technological Risks and US$ 715.6 Million in ETF Outflows',
          'Renewed U.S. National Security Agency (NSA) guidance urging preventive migration toward post-quantum cryptography—amid faster quantum and AI vulnerability research, despite zero proven breaches on the Bitcoin network—combined with US$ 715.6 million in net U.S. spot ETF redemptions on Thursday (December 3), led by BlackRock’s IBIT (-US$ 420.4 million) and Fidelity’s FBTC (-US$ 203.6 million), according to The Block.',
          '## Banks Cut 2026 and 2027 Targets',
          'Even softer U.S. labor data easing Federal Reserve tightening fears failed to arrest risk aversion, prompting Standard Chartered to cut its year-end 2026 Bitcoin target from US$ 100,000 to US$ 60,000 and halve its 2027 estimate from US$ 200,000 to US$ 100,000.',
        ],
      },
      es: {
        tag: 'Criptoactivos y Flujo Institucional',
        title:
          'Bitcoin (BTC) cae más de 14% y se acerca a los US$ 40 mil; conozca los factores detrás del desplome',
        summary:
          'Temores sobre avances en computación cuántica e inteligencia artificial, fuertes rescates en ETFs al contado de EE. UU. y deterioro del sentimiento golpean a la principal criptomoneda.',
        dateAuthor: '05/12/2026 • Redacción DinhEuro',
        source:
          'Binance, The Block, Agencia de Seguridad Nacional de EE. UU. (NSA) e informe de Standard Chartered',
        readingTime: '4 min',
        keywords: [
          'bitcoin btc cae 14 por ciento 43926 2026',
          'salidas etfs bitcoin ibit blackrock fbtc fidelity',
          'indice fear greed 2 miedo extremo criptoactivos',
          'computacion cuantica ia criptografia blockchain nsa',
          'standard chartered proyeccion bitcoin 2026 2027',
        ],
        imageAlt:
          'Infografía de DinhEuro sobre la caída histórica cripto: Bitcoin (BTC) retrocede 14,31% en 24h a US$ 43.926, con salidas de ETFs por US$ 715,6 millones e índice Fear & Greed en 2 puntos (miedo extremo)',
        fullContent: [
          'El mercado de criptoactivos enfrenta una intensa ola vendedora este sábado (5), con el Bitcoin (BTC) retrocediendo 14,31% en 24 horas hasta cotizar cerca de US$ 43.926,06 por la mañana tras tocar un mínimo de US$ 41.949,04 según datos de Binance. El descenso amplía la corrección al 65,2% desde su máximo histórico de US$ 126.198,07 y hundió el índice Fear & Greed a 2 puntos ("miedo extremo"), con un 74% de participantes con sesgo bajista a corto plazo.',
          '## Riesgos tecnológicos y salidas de US$ 715,6 millones en ETFs',
          'A las advertencias de la NSA para acelerar la migración hacia criptografía poscuántica frente al avance conjunto de computación cuántica e IA —sin brechas comprobadas en la red Bitcoin— se sumaron rescates netos por US$ 715,6 millones en ETFs al contado de EE. UU. el jueves (3), encabezados por IBIT de BlackRock (-US$ 420,4 millones) y FBTC de Fidelity (-US$ 203,6 millones), según The Block.',
          '## Recorte de proyecciones para 2026 y 2027',
          'Ni siquiera cifras laborales más débiles en EE. UU. que moderaron apuestas sobre tasas de la Fed lograron frenar la aversión al riesgo, llevando a Standard Chartered a recortar su meta de cierre de 2026 de US$ 100 mil a US$ 60 mil y su previsión de 2027 de US$ 200 mil a US$ 100 mil.',
        ],
      },
    },
  },
  {
    id: 'brasil-sinaliza-negociacao-bilateral-canada-tec-mercosul-2026',
    isoDate: '2026-12-04',
    imageUrl: '/assets/aistudio/image_7bd52c1f.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & TEC',
        title:
          'Sem acordo no Mercosul, Brasil sinaliza que também negociará sozinho e avalia rever regras tarifárias',
        summary:
          'Diante de tratativas bilaterais de Buenos Aires com os EUA e de Montevidéu com mercados asiáticos, governo brasileiro avisa que não ficará parado e cita conversas com o Canadá.',
        dateAuthor: '04/12/2026 • Redação DinhEuro',
        source:
          'Itamaraty (Ministério das Relações Exteriores), Cúpula do Mercosul em Montevidéu e agências internacionais',
        readingTime: '4 min',
        keywords: [
          'brasil negociacao bilateral canada mark carney',
          'decisao 32 00 tarifa externa comum tec mercosul',
          'acordo argentina eua 221 categorias fevereiro 2026',
          'comercio interno mercosul 51 bilhoes manufaturados',
          'mauro vieira itamaraty regras de origem',
        ],
        imageAlt:
          'Presidente Luiz Inácio Lula da Silva diante da bandeira e do brasão oficial da República Federativa do Brasil ao sinalizar avaliação das regras tarifárias e negociações bilaterais caso não haja consenso no Mercosul',
        fullContent: [
          'MONTEVIDÉU — O impasse na 69ª Cúpula do Mercosul, nesta sexta-feira (4), levou o Brasil a sinalizar que, se Argentina e Uruguai insistirem em acordos bilaterais isolados, também negociará sozinho e revisará pilares da união aduaneira. A posição foi antecipada pelo chanceler Mauro Vieira diante da preocupação em Brasília com o pacto Argentina–EUA de fevereiro de 2026, que zera tarifas para 221 categorias norte-americanas.',
          '## Decisão nº 32/00 e Tarifa Externa Comum (TEC) em xeque',
          'Em jogo estão a Decisão nº 32/00, que proíbe acordos individuais sem aval dos sócios, e a TEC, que garante alíquotas uniformes contra distorções fiscais e reexportações assimétricas dentro do bloco.',
          '## Canadá no radar e comércio interno de US$ 51 bilhões',
          'Se a regra conjunta for flexibilizada na prática, o Brasil já cita tratativas bilaterais com o Canadá — discutidas por Lula com o premiê Mark Carney —, enquanto empresas monitoram o risco sobre cadeias industriais em um comércio intrabloco que cresceu de US$ 4,5 bilhões em 1991 para US$ 51 bilhões em 2025, com 80% de manufaturados.',
        ],
      },
      en: {
        tag: 'Foreign Trade & CET',
        title:
          'Without Mercosur Consensus, Brazil Signals It Will Negotiate Solo and Weighs Reviewing Tariff Rules',
        summary:
          'Faced with Buenos Aires’s bilateral talks with the U.S. and Montevideo’s outreach to Asian markets, Brasilia warns it will not stand still and highlights talks with Canada.',
        dateAuthor: 'Dec 04, 2026 • DinhEuro Editorial',
        source:
          'Brazilian Ministry of Foreign Affairs (Itamaraty), Mercosur Summit in Montevideo, and international wire agencies',
        readingTime: '4 min read',
        keywords: [
          'brazil bilateral trade talks canada mark carney',
          'decision 32 00 common external tariff mercosur',
          'argentina us bilateral deal 221 product categories',
          'intra mercosur trade 51 billion manufactured goods',
          'mauro vieira itamaraty rules of origin',
        ],
        imageAlt:
          'Brazilian President Luiz Inácio Lula da Silva seated before Brazil’s flag and national coat of arms as Brasilia signals potential tariff-rule revisions and bilateral trade talks',
        fullContent: [
          'MONTEVIDEO — Gridlock at the 69th Mercosur Summit on Friday (December 4) prompted Brazil to signal that if Argentina and Uruguay press ahead with solo bilateral deals, Brasilia will likewise negotiate independently and reassess customs-union rules. Foreign Minister Mauro Vieira flagged concern over Argentina’s February 2026 pact with the United States eliminating tariffs on 221 U.S. product categories.',
          '## Decision 32/00 and the Common External Tariff (CET)',
          'At stake are Decision 32/00—barring unilateral deals without bloc consent—and the CET, which prevents tariff asymmetries and indirect re-exports across member borders.',
          '## Canada talks and US$ 51 billion in intra-bloc trade',
          'Should joint-bargaining discipline erode, Brazil has prioritized bilateral outreach to Canada—discussed last month between President Lula and Prime Minister Mark Carney—even as manufacturers guard supply chains spanning US$ 51 billion in 2025 intra-Mercosur trade, 80% of it in manufactured goods.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y AEC',
        title:
          'Sin acuerdo en el Mercosur, Brasil señala que también negociará solo y evalúa revisar reglas arancelarias',
        summary:
          'Ante tratativas bilaterales de Buenos Aires con EE. UU. y de Montevideo con mercados asiáticos, el gobierno brasileño advierte que no se quedará inmóvil y cita conversaciones con Canadá.',
        dateAuthor: '04/12/2026 • Redacción DinhEuro',
        source:
          'Itamaraty (Ministerio de Relaciones Exteriores de Brasil), Cumbre del Mercosur en Montevideo y agencias internacionales',
        readingTime: '4 min',
        keywords: [
          'brasil negociacion bilateral canada mark carney',
          'decision 32 00 arancel externo comun mercosur',
          'acuerdo argentina eeuu 221 categorias febrero 2026',
          'comercio interno mercosur 51 mil millones manufacturas',
          'mauro vieira itamaraty reglas de origen',
        ],
        imageAlt:
          'Presidente Luiz Inácio Lula da Silva frente a la bandera y el escudo nacional de Brasil al señalar eventual revisión arancelaria y negociaciones bilaterales ante el impasse en el Mercosur',
        fullContent: [
          'MONTEVIDEO — El impasse en la 69.ª Cumbre del Mercosur este viernes (4) llevó a Brasil a advertir que, si Argentina y Uruguay insisten en acuerdos bilaterales aislados, también negociará por su cuenta y revisará pilares de la unión aduanera. El canciller Mauro Vieira expresó preocupación por el pacto bilateral Argentina–EE. UU. de febrero de 2026, que elimina aranceles para 221 categorías estadounidenses.',
          '## Decisión n.º 32/00 y Arancel Externo Común (AEC) en disputa',
          'El debate involucra la Decisión 32/00, que prohíbe acuerdos individuales sin aval del bloque, y el AEC, diseñado para evitar asimetrías fiscales y reexportaciones dentro del mercado regional.',
          '## Canadá en agenda y US$ 51 mil millones de comercio interno',
          'Si la negociación conjunta se flexibiliza en la práctica, Brasil ya apunta a tratativas con Canadá —abordadas por Lula con el primer ministro Mark Carney—, mientras la industria vigila cadenas de suministro sobre un intercambio intrabloque de US$ 51 mil millones en 2025, con 80% de manufacturas.',
        ],
      },
    },
  },
  {
    id: 'lula-critica-socios-cupula-mercosul-fragmentacao-comercial-2026',
    isoDate: '2026-12-04',
    imageUrl: '/assets/aistudio/image_8fa3a620.png',
    translations: {
      pt: {
        tag: 'Mercosul & Política Externa',
        title:
          'Lula critica sócios na Cúpula do Mercosul e diz que fragmentação comercial "entristece o Brasil"',
        summary:
          'Durante discurso em Montevidéu nesta sexta-feira (4), presidente brasileiro rebateu defesas de Argentina e Uruguai por acordos individuais e alertou para o enfraquecimento da união aduaneira.',
        dateAuthor: '04/12/2026 • Redação DinhEuro',
        source:
          '69ª Cúpula de Chefes de Estado do Mercosul (Montevidéu), Palácio do Planalto e agências internacionais',
        readingTime: '4 min',
        keywords: [
          'lula cupula mercosul fragmentacao comercial 2026',
          'uniao aduaneira montevideu yamandu orsi javier milei',
          'mercosul uniao europeia efta singapura 2026',
          'acordos bilaterais brasil argentina uruguai',
          '69 cupula chefes estado mercosul',
        ],
        imageAlt:
          'Presidente Luiz Inácio Lula da Silva e chanceler Mauro Vieira na mesa plenária da 69ª Cúpula de Chefes de Estado do Mercosul em Montevidéu com bandeiras do Brasil e do bloco',
        fullContent: [
          'MONTEVIDÉU — O presidente Luiz Inácio Lula da Silva adotou um tom duro nesta sexta-feira (4), durante discurso na 69ª Cúpula de Chefes de Estado do Mercosul, em Montevidéu, ao criticar pressões internas pela flexibilização comercial. Sem citar nominalmente os vizinhos, afirmou que "entristece o Brasil" ver sócios abrindo mão da união aduaneira.',
          '## Defesa da união aduaneira e poder de barganha',
          'Lula destacou que a integração regional é princípio constitucional e rebateu as falas de Javier Milei (Argentina) e Yamandú Orsi (Uruguai) por maior autonomia bilateral. Para o Planalto, negociar em bloco garantiu avanços em 2026 como o tratado com a União Europeia (em vigor desde maio) e as frentes com EFTA e Singapura.',
          '## Distanciamento diplomático em Montevidéu',
          'Antes do pronunciamento brasileiro, Milei rejeitou barreiras do bloco às suas iniciativas, enquanto Orsi encerrou a presidência temporária transferindo o comando à Argentina. A organização alterou a ordem de chegada dos chefes de Estado para evitar encontros protocolares diretos entre Lula e Milei.',
        ],
      },
      en: {
        tag: 'Mercosur & Foreign Policy',
        title:
          'Lula Criticizes Partners at Mercosur Summit, Saying Trade Fragmentation "Saddens Brazil"',
        summary:
          'During a speech in Montevideo on Friday (Dec 4), Brazil’s president pushed back against calls from Argentina and Uruguay for bilateral deals and warned against weakening the customs union.',
        dateAuthor: 'Dec 04, 2026 • DinhEuro Editorial',
        source:
          '69th Mercosur Heads of State Summit (Montevideo), Planalto Palace, and international wire agencies',
        readingTime: '4 min read',
        keywords: [
          'lula mercosur summit trade fragmentation 2026',
          'customs union montevideo yamandu orsi javier milei',
          'mercosur european union efta singapore 2026',
          'bilateral agreements brazil argentina uruguay',
          '69th mercosur heads of state summit',
        ],
        imageAlt:
          'Brazilian President Luiz Inácio Lula da Silva and Foreign Minister Mauro Vieira at the 69th Mercosur Heads of State Summit in Montevideo beside Brazil and Mercosur flags',
        fullContent: [
          'MONTEVIDEO — Brazilian President Luiz Inácio Lula da Silva struck a firm tone Friday (December 4) at the 69th Mercosur Heads of State Summit in Montevideo, criticizing internal pushes to loosen trade rules. Without naming neighbors directly, he said it "saddens Brazil" to see partners step back from the founding customs union.',
          '## Defending the customs union and collective leverage',
          'Lula stressed that regional integration is enshrined in Brazil’s Constitution and countered remarks by Argentina’s Javier Milei and Uruguay’s Yamandú Orsi favoring independent bilateral pacts. Brasilia credits unified bargaining for 2026 milestones including the EU trade deal effective since May alongside EFTA and Singapore talks.',
          '## Diplomatic chill in Montevideo',
          'Earlier, Milei insisted Argentina would not accept Mercosur barriers blocking its trade initiatives, while Orsi closed Uruguay’s rotating term before handing the gavel to Buenos Aires. Summit organizers even adjusted arrival protocols to avoid direct encounters between Lula and Milei.',
        ],
      },
      es: {
        tag: 'Mercosur y Política Exterior',
        title:
          'Lula critica a socios en la Cumbre del Mercosur y afirma que la fragmentación comercial "entristece a Brasil"',
        summary:
          'Durante su discurso en Montevideo este viernes (4), el presidente brasileño rebatió las posturas de Argentina y Uruguay a favor de acuerdos individuales y advirtió sobre el debilitamiento de la unión aduanera.',
        dateAuthor: '04/12/2026 • Redacción DinhEuro',
        source:
          '69.ª Cumbre de Jefes de Estado del Mercosur (Montevideo), Palacio del Planalto y agencias internacionales',
        readingTime: '4 min',
        keywords: [
          'lula cumbre mercosur fragmentacion comercial 2026',
          'union aduanera montevideo yamandu orsi javier milei',
          'mercosur union europea efta singapur 2026',
          'acuerdos bilaterales brasil argentina uruguay',
          '69 cumbre jefes de estado mercosur',
        ],
        imageAlt:
          'Presidente Luiz Inácio Lula da Silva y canciller Mauro Vieira en la mesa plenaria de la 69.ª Cumbre de Jefes de Estado del Mercosur en Montevideo junto a banderas de Brasil y del bloque',
        fullContent: [
          'MONTEVIDEO — El presidente Luiz Inácio Lula da Silva adoptó un tono firme este viernes (4) durante su discurso en la 69.ª Cumbre de Jefes de Estado del Mercosur en Montevideo, criticando las presiones internas para flexibilizar las reglas comerciales. Sin nombrar vecinos, afirmó que "entristece a Brasil" ver a socios apartarse de la unión aduanera.',
          '## Defensa de la unión aduanera y del peso negociador',
          'Lula subrayó que la integración regional es mandato constitucional brasileño y respondió a Javier Milei (Argentina) y Yamandú Orsi (Uruguay), quienes pidieron autonomía bilateral. Para Brasilia, negociar en bloque permitió logros en 2026 como el acuerdo con la Unión Europea vigente desde mayo y los frentes con EFTA y Singapur.',
          '## Clima frío y protocolo en Montevideo',
          'Antes del turno brasileño, Milei rechazó trabas del Mercosur a sus iniciativas comerciales, mientras Orsi cerró la presidencia pro tempore antes de cederla a Argentina. La organización modificó el orden de llegada para evitar cruces protocolares directos entre Lula y Milei.',
        ],
      },
    },
  },
  {
    id: 'cupula-mercosul-montevideu-tensao-milei-lula-2026',
    isoDate: '2026-12-04',
    imageUrl: '/assets/aistudio/image_ceb3ea32.png',
    translations: {
      pt: {
        tag: 'Mercosul & Diplomacia',
        title:
          'Cúpula do Mercosul em Montevidéu: tensão entre Milei e Lula domina debate sobre futuro comercial do bloco',
        summary:
          'Argentina assume presidência rotativa com agenda de flexibilização das regras de negociação externa, confrontando a posição histórica do Brasil em momento de grave crise diplomática entre os dois líderes.',
        dateAuthor: '04/12/2026 • Redação DinhEuro',
        source: 'Reuters, Agência Estado e Cúpula do Mercosul em Montevidéu',
        readingTime: '4 min',
        keywords: [
          'cupula mercosul montevideu dezembro 2026',
          'milei lula tensao comercial bilateralismo',
          'pablo quirno mauro vieira flexibilizacao mercosul',
          'maros sefcovic exportacoes mercosul ue 27 por cento',
          'acordo mercosul uniao europeia comercio exterior',
        ],
        imageAlt:
          'Mesa plenária da Cúpula do Mercosul em Montevidéu em 4 de dezembro de 2026 com Javier Milei, Luiz Inácio Lula da Silva, delegações sul-americanas e painel oficial do DinhEuro',
        fullContent: [
          'Os presidentes dos países-membros do Mercosul reúnem-se nesta sexta-feira (4), em Montevidéu, na passagem da presidência rotativa para a Argentina sob forte tensão política. Enquanto Buenos Aires, representada pelo chanceler Pablo Quirno, defende flexibilizar as regras para firmar acordos bilaterais no primeiro semestre de 2027, o chanceler brasileiro Mauro Vieira reiterou que o bloco ganha mais negociando em conjunto.',
          '## Abismo diplomático entre Lula e Milei',
          'O encontro marca a primeira reunião presencial entre Luiz Inácio Lula da Silva e Javier Milei após a eleição presidencial brasileira de outubro. O histórico de atritos, a retirada do embaixador brasileiro de Buenos Aires e a ausência de convite a Milei para a posse em 5 de janeiro ampliam a dificuldade de consenso, mesmo enquanto o Brasil avalia negociações bilaterais como alternativa defensiva caso outros sócios avancem sozinhos.',
          '## Pressão pela agenda com a União Europeia',
          'Na agenda externa, o comissário europeu de Comércio, Maroš Šefčovič, destacou em Montevidéu que as exportações do Mercosul para a União Europeia avançaram 27% desde 1º de maio, enquanto as vendas europeias ao bloco cresceram quase 9%, reforçando a urgência de ratificação e estabilidade institucional.',
        ],
      },
      en: {
        tag: 'Mercosur & Diplomacy',
        title:
          'Mercosur Summit in Montevideo: Milei–Lula Tension Dominates Debate Over the Bloc’s Trade Future',
        summary:
          'Argentina assumes the rotating presidency pushing to loosen external trade-negotiation rules, clashing with Brazil’s historic unified-bloc stance amid a severe diplomatic rift between the two leaders.',
        dateAuthor: 'Dec 04, 2026 • DinhEuro Editorial',
        source: 'Reuters, Agência Estado, and Mercosur Summit in Montevideo',
        readingTime: '4 min read',
        keywords: [
          'mercosur summit montevideo december 2026',
          'milei lula trade tension bilateralism',
          'pablo quirno mauro vieira mercosur flexibility',
          'maros sefcovic mercosur eu exports 27 percent',
          'eu mercosur trade agreement south america',
        ],
        imageAlt:
          'Plenary table at the Mercosur Summit in Montevideo on December 4, 2026 featuring Javier Milei, Luiz Inácio Lula da Silva, regional delegations, and DinhEuro studio banner',
        fullContent: [
          'Mercosur heads of state gathered Friday (December 4) in Montevideo as Argentina assumed the bloc’s rotating presidency amid sharp strategic friction. Foreign Minister Pablo Quirno signaled that loosening rules for independent bilateral agreements will anchor Argentina’s first-half 2027 agenda, confronting Brazil’s Foreign Minister Mauro Vieira, who warned that fragmentation weakens collective bargaining power.',
          '## Deep diplomatic rift between Lula and Milei',
          'The summit marks the first face-to-face meeting between Luiz Inácio Lula da Silva and Javier Milei since Brazil’s October election. Following months of political attacks, the withdrawal of Brazil’s ambassador from Buenos Aires, and Brasilia’s decision not to invite Milei to the January 5 inauguration, consensus within the customs union faces severe headwinds—even as Brazil quietly considers bilateral tracks such as Canada if partners break ranks.',
          '## EU–Mercosur trade momentum in focus',
          'On the external front, European Trade Commissioner Maroš Šefčovič urged ratification in Montevideo, reporting that Mercosur exports to the European Union climbed 27% since May 1 while EU shipments to South America rose nearly 9%.',
        ],
      },
      es: {
        tag: 'Mercosur y Diplomacia',
        title:
          'Cumbre del Mercosur en Montevideo: la tensión entre Milei y Lula domina el debate sobre el futuro comercial del bloque',
        summary:
          'Argentina asume la presidencia pro tempore con una agenda para flexibilizar las negociaciones externas, chocando con la postura histórica de Brasil en medio de una grave crisis diplomática entre ambos líderes.',
        dateAuthor: '04/12/2026 • Redacción DinhEuro',
        source: 'Reuters, Agência Estado y Cumbre del Mercosur en Montevideo',
        readingTime: '4 min',
        keywords: [
          'cumbre mercosur montevideo diciembre 2026',
          'milei lula tension comercial bilateralismo',
          'pablo quirno mauro vieira flexibilizacion mercosur',
          'maros sefcovic exportaciones mercosur ue 27 por ciento',
          'acuerdo mercosur union europea comercio exterior',
        ],
        imageAlt:
          'Mesa plenaria de la Cumbre del Mercosur en Montevideo el 4 de diciembre de 2026 con Javier Milei, Luiz Inácio Lula da Silva, delegaciones sudamericanas y panel oficial de DinhEuro',
        fullContent: [
          'Los presidentes del Mercosur se reúnen este viernes (4) en Montevideo para el traspaso de la presidencia rotativa a Argentina bajo fuerte tensión política. Mientras el canciller argentino Pablo Quirno anticipó que priorizará la flexibilización para negociar acuerdos bilaterales durante el primer semestre de 2027, el canciller brasileño Mauro Vieira defendió la articulación conjunta frente a la fragmentación.',
          '## Abismo diplomático entre Lula y Milei',
          'La cita marca el primer encuentro presencial entre Luiz Inácio Lula da Silva y Javier Milei tras las elecciones brasileñas de octubre. El historial de ataques políticos, el retiro del embajador de Brasil en Buenos Aires y la falta de invitación a Milei para la investidura del 5 de enero complican cualquier consenso, incluso mientras Brasil evalúa tratativas bilaterales como con Canadá si otros socios avanzan por separado.',
          '## Impulso comercial con la Unión Europea',
          'En la agenda externa, el comisario europeo de Comercio, Maroš Šefčovič, destacó en Montevideo que las exportaciones del Mercosur hacia la Unión Europea crecieron 27% desde el 1 de mayo y las ventas europeas al bloque subieron casi 9%, subrayando la urgencia de consolidar la ratificación.',
        ],
      },
    },
  },
  {
    id: 'ocde-revisa-para-cima-pib-global-2026-investimentos-ia',
    isoDate: '2026-12-04',
    imageUrl: '/assets/aistudio/image_ba80827f.png',
    translations: {
      pt: {
        tag: 'Economia Global & OCDE',
        title:
          'OCDE revisa para cima projeção do PIB global em 2026, citando resiliência de investimentos e IA',
        summary:
          'Organização eleva estimativa de crescimento mundial para 3,2% neste ano, superando expectativas anteriores, impulsionada por resultados sólidos no 3º trimestre e boom tecnológico, apesar dos riscos geopolíticos e inflacionários persistentes.',
        dateAuthor: '04/12/2026 • Redação DinhEuro',
        source: 'OCDE (Perspectiva Econômica Global), Eurostat e Agência Estado',
        readingTime: '4 min',
        keywords: [
          'ocde pib global 2026 3 2 por cento',
          'projecao crescimento mundial 2027 2028 3 3',
          'inflacao g20 3 9 por cento 2026',
          'investimentos inteligencia artificial produtividade ocde',
          'comercio global tarifas el nino bancos centrais',
        ],
        imageAlt:
          'Painel financeiro do DinhEuro com a projeção do PIB global de 2026 pela OCDE subindo de 2,9% para 3,2%, destacando resultados do 3º trimestre, apoio fiscal, boom de IA e inflação do G20 em 3,9%',
        fullContent: [
          'A Organização para a Cooperação e Desenvolvimento Econômico (OCDE) elevou sua projeção de crescimento do Produto Interno Bruto (PIB) mundial em 2026 para 3,2%, acima dos 2,9% estimados em setembro. Para 2027 e 2028, a entidade manteve a previsão de expansão em 3,3% ao ano.',
          '## Impulso do 3º trimestre, estímulo fiscal e boom de IA',
          'Segundo o relatório de Perspectiva Econômica Global divulgado nesta sexta-feira (4), o desempenho mais forte no trimestre encerrado em setembro, políticas fiscais de apoio, maior oferta de energia fora do Golfo e a aceleração dos investimentos corporativos em Inteligência Artificial (IA) sustentaram o ritmo global.',
          '## Inflação do G20, comércio e cenários de risco',
          'Apesar da revisão positiva, a OCDE projeta que a inflação cheia do G20 suba de 3,4% em 2025 para 3,9% em 2026 antes de recuar a 3,7% em 2027 e 2,8% em 2028, enquanto o comércio mundial deve desacelerar de 5% neste ano para 4,1% em 2027. Em um cenário adverso com energia cara, El Niño e tarifas, o PIB global perderia 0,7 p.p. em 2027; já uma distensão no Oriente Médio com adoção ampla de IA somaria de 0,2 a 0,6 p.p. ao ano na produtividade.',
        ],
      },
      en: {
        tag: 'Global Economy & OECD',
        title:
          'OECD Upgrades 2026 Global GDP Forecast, Citing Investment Resilience and AI Boom',
        summary:
          'Organization raises its world growth estimate to 3.2% this year, topping earlier expectations on solid Q3 results and technology spending despite persistent geopolitical and inflation risks.',
        dateAuthor: 'Dec 04, 2026 • DinhEuro Editorial',
        source: 'OECD (Economic Outlook), Eurostat, and Agência Estado',
        readingTime: '4 min read',
        keywords: [
          'oecd global gdp 2026 3.2 percent',
          'world growth forecast 2027 2028 3.3',
          'g20 headline inflation 3.9 percent 2026',
          'ai investment productivity oecd outlook',
          'global trade tariffs el nino central banks',
        ],
        imageAlt:
          'DinhEuro studio display showing the OECD 2026 global GDP upgrade from 2.9% to 3.2%, highlighting stronger Q3 results, fiscal support, AI investment boom, and 3.9% G20 inflation',
        fullContent: [
          'The Organisation for Economic Co-operation and Development (OECD) revised its 2026 global Gross Domestic Product (GDP) growth forecast up to 3.2%, beating its September estimate of 2.9%. For both 2027 and 2028, the Paris-based body maintained projections for 3.3% annual expansion.',
          '## Key drivers: Q3 resilience, fiscal support, and AI spending',
          'In its quarterly Economic Outlook published Friday (December 4), the OECD credited stronger-than-expected third-quarter performance, fiscal stimulus across major economies, expanded non-Gulf energy supply, and accelerating corporate investment in Artificial Intelligence (AI) for lifting global momentum.',
          '## G20 inflation, trade headwinds, and scenario risks',
          'Still, the OECD expects G20 headline inflation to climb from 3.4% in 2025 to 3.9% in 2026 before easing to 3.7% in 2027 and 2.8% in 2028, while world trade slows from 5.0% in 2026 to 4.1% in 2027 amid tariff friction. An adverse shock combining high energy prices, El Niño crop disruptions, and trade escalation could shave 0.7 percentage points off 2027 GDP, whereas Middle East de-escalation and broader AI adoption could add 0.2 to 0.6 points per year to productivity.',
        ],
      },
      es: {
        tag: 'Economía Global y OCDE',
        title:
          'La OCDE revisa al alza la proyección del PIB global en 2026, citando resiliencia inversora e IA',
        summary:
          'La organización eleva su estimación de crecimiento mundial al 3,2% este año, por encima de previsiones previas, impulsada por sólidos resultados del 3.º trimestre y el auge tecnológico pese a riesgos geopolíticos e inflacionarios.',
        dateAuthor: '04/12/2026 • Redacción DinhEuro',
        source: 'OCDE (Perspectivas Económicas), Eurostat y Agência Estado',
        readingTime: '4 min',
        keywords: [
          'ocde pib global 2026 3 2 por ciento',
          'proyeccion crecimiento mundial 2027 2028 3 3',
          'inflacion g20 3 9 por ciento 2026',
          'inversion inteligencia artificial productividad ocde',
          'comercio mundial aranceles el nino bancos centrales',
        ],
        imageAlt:
          'Panel financiero de DinhEuro con la mejora de proyección del PIB global 2026 de la OCDE del 2,9% al 3,2%, destacando resultados del 3.º trimestre, apoyo fiscal, auge de IA e inflación del G20 en 3,9%',
        fullContent: [
          'La Organización para la Cooperación y el Desarrollo Económicos (OCDE) elevó su previsión de crecimiento del Producto Interno Bruto (PIB) mundial en 2026 al 3,2%, superando el 2,9% calculado en septiembre. Para 2027 y 2028, el organismo mantuvo una proyección de expansión del 3,3% anual.',
          '## Motores: resultados del 3.º trimestre, apoyo fiscal y auge de IA',
          'Según el informe trimestral de Perspectivas Económicas difundido este viernes (4), el mayor dinamismo observado en el trimestre cerrado en septiembre, las políticas fiscales de estímulo, la ampliación de oferta energética fuera del Golfo y la fuerte inversión corporativa en Inteligencia Artificial (IA) sostuvieron la actividad global.',
          '## Inflación del G20, comercio y escenarios de riesgo',
          'No obstante, la OCDE prevé que la inflación general del G20 suba del 3,4% en 2025 al 3,9% en 2026 antes de moderarse al 3,7% en 2027 y 2,8% en 2028, mientras el comercio global desacelera del 5% en 2026 al 4,1% en 2027 por mayores aranceles. Un escenario adverso con energía cara, El Niño y escalada comercial restaría 0,7 puntos porcentuales al PIB de 2027; en cambio, una distensión en Oriente Medio junto con mayor adopción de IA aportaría entre 0,2 y 0,6 puntos anuales de productividad.',
        ],
      },
    },
  },
  {
    id: 'euro-comercial-ou-euro-turismo-diferenca-vet-2026',
    isoDate: '2026-12-04',
    imageUrl: '/assets/aistudio/image_39b5c4bc.png',
    translations: {
      pt: {
        tag: 'Educação Cambial & EUR/BRL',
        title:
          'Euro comercial ou euro turismo: qual a diferença e como calcular o valor real na compra',
        summary:
          'Entenda por que a cotação exibida no mercado financeiro difere do preço cobrado por bancos, corretoras e casas de câmbio.',
        dateAuthor: '04/12/2026 • Redação DinhEuro',
        source: 'Banco Central do Brasil (VET e Câmbio), Receita Federal e Redação DinhEuro',
        readingTime: '4 min',
        keywords: [
          'euro comercial ou euro turismo diferenca',
          'como calcular vet valor efetivo total euro',
          'cotacao euro hoje 6 11 iof spread',
          'comprar euro viagem remessa espanha portugal alemanha',
          'horario mercado interbancario 9h 17h brasilia',
        ],
        imageAlt:
          'Comparativo visual DinhEuro entre Euro Comercial (R$ 6,11 para operações interbancárias e comércio exterior) e Euro Turismo (R$ 6,55 + IOF para viagens, compras em espécie e cartões)',
        fullContent: [
          'Quem acompanha a cotação do euro diariamente no DinhEuro — que opera hoje com mínima na faixa de R$ 6,11 — costuma notar uma diferença significativa ao simular uma remessa internacional ou comprar moeda em espécie. Essa diferença ocorre porque o mercado opera com duas referências distintas: o euro comercial e o euro turismo.',
          '## O que define cada cotação',
          'O euro comercial é a taxa oficial utilizada em operações de comércio exterior, importações, exportações e transferências financeiras entre instituições bancárias. Já o euro turismo toma a taxa comercial como base, mas acrescenta custos operacionais de logística, transporte de valores, seguro e a margem de lucro (spread) das casas de câmbio e bancos digitais.',
          '## Como calcular o VET e evitar spreads mais altos',
          'Além da diferença de cotação, o comprador precisa considerar o IOF (Imposto sobre Operações Financeiras) e eventuais tarifas de envio. Para quem precisa enviar recursos para países da Zona do Euro — como Espanha, Portugal ou Alemanha — ou pagar despesas no exterior, comparar o VET (Valor Efetivo Total) no momento em que o mercado interbancário está aberto (entre 9h e 17h, horário de Brasília) evita pagar spreads noturnos mais elevados.',
        ],
      },
      en: {
        tag: 'FX Guide & EUR/BRL',
        title:
          'Commercial Euro vs. Tourism Euro: What Is the Difference and How to Calculate the Real Purchase Cost',
        summary:
          'Understand why the spot quote shown on financial markets differs from the final price charged by banks, brokers, and currency exchange desks.',
        dateAuthor: 'Dec 04, 2026 • DinhEuro Editorial',
        source: 'Central Bank of Brazil (VET & FX rules), Brazilian Federal Revenue, and DinhEuro Editorial',
        readingTime: '4 min read',
        keywords: [
          'commercial euro vs tourism euro difference',
          'how to calculate total effective value vet euro',
          'euro exchange rate 6.11 iof spread brazil',
          'buy euro travel remittance spain portugal germany',
          'interbank fx market hours 9am 5pm brasilia',
        ],
        imageAlt:
          'DinhEuro side-by-side comparison between Commercial Euro (R$ 6.11 for interbank operations and foreign trade) and Tourism Euro (R$ 6.55 + IOF for travel, cash, and cards)',
        fullContent: [
          'Readers who track the daily euro quote on DinhEuro—trading today near an intraday low around R$ 6.11—often notice a sizable gap when simulating an international transfer or buying physical banknotes. That difference exists because the market operates with two distinct benchmarks: the commercial euro and the tourism euro.',
          '## What separates the two rates',
          'The commercial euro is the official wholesale rate used for foreign trade, imports, exports, and financial settlements between banking institutions. The tourism euro uses the commercial rate as its starting point, then layers on operational logistics, armored cash transport, insurance, and the institution’s profit margin (spread).',
          '## Calculating the Total Effective Value (VET)',
          'Beyond the headline quote gap, buyers must factor in Brazil’s IOF financial transaction tax and any transfer fees. When sending funds to Eurozone destinations such as Spain, Portugal, or Germany—or settling travel expenses abroad—comparing the Total Effective Value (VET) while the interbank market is open (between 9:00 a.m. and 5:00 p.m. Brasília time) helps avoid wider overnight spreads.',
        ],
      },
      es: {
        tag: 'Guía Cambiaria y EUR/BRL',
        title:
          'Euro comercial o euro turismo: cuál es la diferencia y cómo calcular el valor real de compra',
        summary:
          'Comprende por qué la cotización exhibida en el mercado financiero difiere del precio cobrado por bancos, brókeres y casas de cambio.',
        dateAuthor: '04/12/2026 • Redacción DinhEuro',
        source: 'Banco Central de Brasil (VET y Cambio), Receita Federal y Redacción DinhEuro',
        readingTime: '4 min',
        keywords: [
          'euro comercial o euro turismo diferencia',
          'como calcular valor efectivo total vet euro',
          'cotizacion euro hoy 6 11 iof spread',
          'comprar euro viaje remesa espana portugal alemania',
          'horario mercado interbancario 9h 17h brasilia',
        ],
        imageAlt:
          'Comparativo visual de DinhEuro entre Euro Comercial (R$ 6,11 para operaciones interbancarias y comercio exterior) y Euro Turismo (R$ 6,55 + IOF para viajes, efectivo y tarjetas)',
        fullContent: [
          'Quienes siguen la cotización diaria del euro en DinhEuro —que opera hoy con mínimo en torno a R$ 6,11— suelen notar una diferencia significativa al simular una remesa internacional o comprar billetes en efectivo. Esa brecha ocurre porque el mercado trabaja con dos referencias distintas: el euro comercial y el euro turismo.',
          '## Qué define a cada cotización',
          'El euro comercial es la tasa oficial utilizada en operaciones de comercio exterior, importaciones, exportaciones y transferencias entre instituciones bancarias. En cambio, el euro turismo toma como base la tasa comercial y añade costos operativos de logística, transporte de valores, seguro y el margen (spread) de las casas de cambio y bancos digitales.',
          '## Cómo calcular el VET y evitar spreads altos',
          'Además de la diferencia cambiaria, el comprador debe incluir el IOF (Impuesto sobre Operaciones Financieras) y posibles comisiones de envío. Para transferir fondos a la Zona Euro —como España, Portugal o Alemania— o pagar gastos en el exterior, comparar el VET (Valor Efectivo Total) mientras el mercado interbancario está abierto (de 9h a 17h, hora de Brasilia) evita pagar spreads nocturnos más elevados.',
        ],
      },
    },
  },
  {
    id: 'eua-servicos-aceleram-novembro-ism-55-8-fed-2026',
    isoDate: '2026-12-03',
    imageUrl: '/assets/aistudio/image_42070b15.png',
    translations: {
      pt: {
        tag: 'EUA & Federal Reserve',
        title:
          'Setor de serviços dos EUA acelera em novembro com forte alta em novos pedidos; índice ISM sobe para 55,8',
        summary:
          'Principal motor da maior economia do mundo registra expansão pelo 11º mês consecutivo, impulsionado por demanda robusta e investimentos, embora contratação de mão de obra mostre sinais de fadiga.',
        dateAuthor: '03/12/2026 • Redação DinhEuro',
        source: 'Institute for Supply Management (ISM), Reuters e agências internacionais',
        readingTime: '4 min',
        keywords: [
          'ism servicos eua novembro 55,8',
          'novos pedidos eua 61,9 maxima cinco anos',
          'emprego servicos eua 48,9 contracao',
          'federal reserve juros 4,00 4,25 por cento',
          'usd brl dolar hoje economia americana 2026',
        ],
        imageAlt:
          'Painel editorial do DinhEuro com cena de executivos em centro financeiro nos Estados Unidos e indicadores de novembro: Índice ISM em 55,8, Novos Pedidos em 61,9 e Emprego em 48,9',
        fullContent: [
          'WASHINGTON — A atividade no setor de serviços dos Estados Unidos acelerou em novembro, alcançando o 11º mês consecutivo de expansão. O PMI não manufatureiro do Institute for Supply Management (ISM) subiu para 55,8, superando os 54,5 de outubro e a projeção de estabilidade do consenso de mercado.',
          '## Novos pedidos atingem máxima em quase cinco anos',
          'O subíndice de novos pedidos saltou de 55,9 para 61,9, maior nível desde dezembro de 2021, sustentado por recomposição de estoques, consumo doméstico firme e investimentos corporativos ligados à inteligência artificial. Após o PIB anualizado de 4,3% no terceiro trimestre, os preços pagos recuaram de 73,0 para 68,5, embora tarifas e tensões geopolíticas sigam no radar.',
          '## Contratação recua para 48,9 e amplia dilema do Fed',
          'Na ponta do trabalho, o índice de emprego caiu de 51,4 para 48,9, entrando em território de contração abaixo de 50. Mesmo assim, a força da demanda sustenta expectativas de que a inflação siga acima de 2% no próximo ano e reforça apostas de alta de 0,25 ponto percentual pelo Federal Reserve na próxima semana, para a faixa de 4,00% a 4,25%.',
        ],
      },
      en: {
        tag: 'United States & Federal Reserve',
        title:
          'US Services Sector Accelerates in November on Surge in New Orders; ISM Index Climbs to 55.8',
        summary:
          'The main engine of the world’s largest economy expands for an 11th straight month on strong demand and corporate investment, even as hiring shows signs of fatigue.',
        dateAuthor: 'Dec 03, 2026 • DinhEuro Editorial',
        source: 'Institute for Supply Management (ISM), Reuters, and international wire agencies',
        readingTime: '4 min read',
        keywords: [
          'us ism services november 55.8',
          'us new orders 61.9 five year high',
          'us services employment 48.9 contraction',
          'federal reserve interest rates 4.00 4.25 percent',
          'usd brl dollar macro us economy 2026',
        ],
        imageAlt:
          'DinhEuro editorial visual featuring a US financial district street scene and November metrics: ISM Index at 55.8, New Orders at 61.9, and Employment at 48.9',
        fullContent: [
          'WASHINGTON — Activity in the U.S. services sector accelerated notably in November, marking its 11th consecutive month of expansion. The Institute for Supply Management (ISM) non-manufacturing PMI rose to 55.8 from 54.5 in October, beating consensus expectations for an unchanged reading.',
          '## New orders hit a nearly five-year peak',
          'The new orders sub-index surged from 55.9 to 61.9—its highest level since December 2021—buoyed by inventory restocking, resilient household demand, and AI-driven capital spending following 4.3% annualized Q3 GDP growth. Meanwhile, the prices paid gauge eased from 73.0 to 68.5, though tariff and geopolitical cost pressures linger.',
          '## Employment slips to 48.9, sharpening the Fed’s dilemma',
          'In contrast, the services employment index dropped from 51.4 to 48.9, crossing back below the 50 threshold into contraction. Still, robust demand keeps inflation projected above 2% next year and reinforces consensus calls for a 25-basis-point Federal Reserve rate hike next week to a 4.00%–4.25% range.',
        ],
      },
      es: {
        tag: 'EE. UU. y Reserva Federal',
        title:
          'El sector servicios de EE. UU. acelera en noviembre con fuerte alza en nuevos pedidos; el índice ISM sube a 55,8',
        summary:
          'El principal motor de la mayor economía mundial encadena su 11.º mes seguido de expansión impulsado por la demanda y la inversión, aunque la contratación muestra señales de fatiga.',
        dateAuthor: '03/12/2026 • Redacción DinhEuro',
        source: 'Institute for Supply Management (ISM), Reuters y agencias internacionales',
        readingTime: '4 min',
        keywords: [
          'ism servicios eeuu noviembre 55,8',
          'nuevos pedidos eeuu 61,9 maximo cinco anos',
          'empleo servicios eeuu 48,9 contraccion',
          'reserva federal tasas interes 4,00 4,25',
          'usd brl dolar economia estadounidense 2026',
        ],
        imageAlt:
          'Panel editorial de DinhEuro con escena financiera en Estados Unidos e indicadores de noviembre: Índice ISM en 55,8, Nuevos Pedidos en 61,9 y Empleo en 48,9',
        fullContent: [
          'WASHINGTON — La actividad del sector servicios en Estados Unidos aceleró en noviembre y sumó 11 meses consecutivos de expansión. El PMI no manufacturero del Institute for Supply Management (ISM) subió a 55,8 desde 54,5 en octubre, superando la previsión de estabilidad del consenso.',
          '## Los nuevos pedidos alcanzan máximo en casi cinco años',
          'El subíndice de nuevos pedidos saltó de 55,9 a 61,9 —su mayor nivel desde diciembre de 2021—, impulsado por la reposición de inventarios, el consumo interno y la inversión corporativa en inteligencia artificial tras el PIB anualizado del 4,3% en el tercer trimestre. Los precios pagados cedieron de 73,0 a 68,5, aunque persisten riesgos arancelarios y geopolíticos.',
          '## El empleo retrocede a 48,9 y agudiza el dilema de la Fed',
          'En el mercado laboral, el indicador de empleo cayó de 51,4 a 48,9, entrando en zona de contracción por debajo de 50. Aun así, la fortaleza de la demanda respalda proyecciones de inflación superior al 2% el próximo año y refuerza expectativas de un alza de 25 puntos básicos por parte de la Reserva Federal la próxima semana, al rango de 4,00%–4,25%.',
        ],
      },
    },
  },
  {
    id: 'ppi-zona-do-euro-sobe-13-1-outubro-energia-bce-2026',
    isoDate: '2026-12-03',
    imageUrl: '/assets/aistudio/image_a22c60fa.png',
    translations: {
      pt: {
        tag: 'Zona do Euro & Bancos Centrais',
        title:
          'PPI da Zona do Euro sobe 13,1% em outubro com energia em foco; BCE monitora pressão inflacionária na cadeia produtiva',
        summary:
          'Índice de preços ao produtor (PPI) na área da moeda comum acelera na comparação anual, mas dados mensais da Eurostat mostram desaceleração, indicando alívio pontual na pressão de custos industriais.',
        dateAuthor: '03/12/2026 • Redação DinhEuro',
        source: 'Eurostat (União Europeia) e Agência Estado',
        readingTime: '4 min',
        keywords: [
          'ppi zona do euro outubro 13,1 por cento',
          'eurostat inflacao produtor energia 36,7',
          'bce politica monetaria cadeia produtiva',
          'irlanda bulgaria italia grecia ppi europa',
          'eur usd eur brl juros banco central europeu',
        ],
        imageAlt:
          'Painel financeiro com gráfico do PPI da Zona do Euro em outubro mostrando alta anual de 13,1% e mensal de 1,7%, mapa térmico da Europa e destaque para a decisão de juros do BCE',
        fullContent: [
          'A inflação ao produtor na Zona do Euro atingiu 13,1% em outubro na comparação anual, acima dos 11,2% registrados em setembro, segundo dados divulgados nesta quinta-feira (3) pela Eurostat. Apesar da aceleração em 12 meses, a variação mensal do Índice de Preços ao Produtor (PPI) desacelerou de 2,6% em setembro para 1,7% em outubro, sinalizando alívio pontual nos custos industriais.',
          '## Energia puxa alta anual de 36,7%, mas arrefece na margem',
          'Na comparação interanual, os preços industriais de energia saltaram 36,7%; excluindo energia, o núcleo industrial avançou 3,9% no ano. Na passagem mensal, porém, o componente energético desacelerou de 7,8% para 4,6% diante da acomodação do gás natural e do petróleo e de estoques elevados na UE no início do inverno.',
          '## Disparidade regional e leitura cautelosa do BCE',
          'Entre os países, as maiores altas mensais ocorreram na Grécia (4,7%), Irlanda (4,0%) e Bulgária (3,6%), enquanto Finlândia (-0,8%), Eslováquia (-0,5%), Luxemburgo (-0,3%) e Malta (-0,1%) registraram recuo. Como o PPI antecede o índice ao consumidor (CPI), a taxa anual de 13,1% mantém o Banco Central Europeu (BCE) vigilante sobre os custos operacionais rumo a 2027.',
        ],
      },
      en: {
        tag: 'Eurozone & Central Banks',
        title:
          'Eurozone PPI Climbs 13.1% in October With Energy in Focus; ECB Monitors Supply-Chain Inflation',
        summary:
          'Producer Price Index (PPI) accelerates on a year-over-year basis in the single-currency area, while monthly Eurostat figures show moderation pointing to partial relief in industrial cost pressures.',
        dateAuthor: 'Dec 03, 2026 • DinhEuro Editorial',
        source: 'Eurostat (European Union) and Agência Estado',
        readingTime: '4 min read',
        keywords: [
          'eurozone ppi october 13.1 percent',
          'eurostat producer inflation energy 36.7',
          'ecb monetary policy industrial costs',
          'ireland bulgaria italy greece ppi europe',
          'eur usd eur brl european central bank',
        ],
        imageAlt:
          'Financial display showing Eurozone October PPI chart with +13.1% annual and +1.7% monthly changes, European regional heatmap, and ECB interest-rate watch',
        fullContent: [
          'Producer price inflation across the Eurozone reached 13.1% year-over-year in October, up from 11.2% in September, Eurostat reported on Thursday (Dec 3). Even though the headline annual reading accelerated, monthly PPI growth cooled significantly from 2.6% in September to 1.7% in October, pointing to partial easing across factory-gate cost pressures.',
          '## Energy drives the 36.7% annual surge while cooling month-on-month',
          'Compared with October 2025, energy prices jumped 36.7%, whereas industry excluding energy rose a more contained 3.9% year-over-year. On a monthly basis, energy prices slowed from 7.8% to 4.6% amid softer global natural gas and crude benchmarks alongside high EU winter inventories.',
          '## Regional divergence and ECB policy caution',
          'Monthly gains were led by Greece (4.7%), Ireland (4.0%), and Bulgaria (3.6%), contrasted with declines in Finland (-0.8%), Slovakia (-0.5%), Luxembourg (-0.3%), and Malta (-0.1%). Because producer prices act as a leading indicator for consumer inflation (CPI), a 13.1% annual pace keeps the European Central Bank (ECB) cautious heading into 2027.',
        ],
      },
      es: {
        tag: 'Zona Euro y Bancos Centrales',
        title:
          'El PPI de la Zona Euro sube 13,1% en octubre con la energía en foco; el BCE vigila presiones en la cadena productiva',
        summary:
          'El índice de precios al productor (PPI) en el área del euro acelera en la comparación anual, aunque los datos mensuales de Eurostat muestran desaceleración y alivio puntual en los costos industriales.',
        dateAuthor: '03/12/2026 • Redacción DinhEuro',
        source: 'Eurostat (Unión Europea) y Agência Estado',
        readingTime: '4 min',
        keywords: [
          'ppi zona euro octubre 13,1 por ciento',
          'eurostat inflacion productor energia 36,7',
          'bce politica monetaria costos industriales',
          'irlanda bulgaria italia grecia ppi europa',
          'eur usd eur brl banco central europeo',
        ],
        imageAlt:
          'Panel financiero con gráfico del PPI de la Zona Euro en octubre mostrando alza anual del 13,1% y mensual del 1,7%, mapa térmico regional de Europa y seguimiento del BCE',
        fullContent: [
          'La inflación al productor en la Zona Euro alcanzó el 13,1% interanual en octubre, por encima del 11,2% registrado en septiembre, según informó este jueves (3) Eurostat. Pese a la aceleración anual, el Índice de Precios al Productor (PPI) mensual desaceleró del 2,6% en septiembre al 1,7% en octubre, reflejando un alivio puntual en los costos industriales.',
          '## La energía impulsa el alza anual del 36,7%, pero modera en el mes',
          'Frente a octubre de 2025, la energía saltó un 36,7%; excluyendo energía, la industria avanzó un 3,9% anual. En la medición mensual, los precios energéticos moderaron del 7,8% al 4,6% ante la estabilidad del gas natural y del petróleo y reservas elevadas en la UE al inicio del invierno.',
          '## Disparidad regional y cautela del BCE',
          'Los mayores avances mensuales se dieron en Grecia (4,7%), Irlanda (4,0%) y Bulgaria (3,6%), mientras Finlandia (-0,8%), Eslovaquia (-0,5%), Luxemburgo (-0,3%) y Malta (-0,1%) anotaron caídas. Dado que el PPI anticipa la inflación al consumidor (CPI), un 13,1% anual mantiene al Banco Central Europeo (BCE) cauteloso rumbo a 2027.',
        ],
      },
    },
  },
  {
    id: 'conselho-mercosul-uniao-europeia-montevideu-cambio-exportacoes-2026',
    isoDate: '2026-12-03',
    imageUrl: '/assets/aistudio/image_810244ab.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & EUR/BRL',
        title:
          'Conselho Mercosul–União Europeia se reúne em Montevidéu: o que muda para o câmbio e exportações',
        summary:
          'Primeira sessão do colegiado bilateral discute a implementação prática da redução tarifária em um mercado de 450 milhões de consumidores.',
        dateAuthor: '03/12/2026 • Redação DinhEuro',
        source:
          'Conselho de Comércio Mercosul–União Europeia (Montevidéu), Comissão Europeia, MRE e MDIC',
        readingTime: '4 min',
        keywords: [
          'conselho comercio mercosul uniao europeia montevideu',
          'maros sefcovic mauro vieira marcio elias rosa',
          'reducao tarifaria 450 milhoes consumidores',
          'acesso preferencial us$ 4,7 bilhoes exportacoes',
          'investimento direto europeu eur brl volatilidade',
        ],
        imageAlt:
          'Sessão do Conselho de Comércio Mercosul–União Europeia em Montevidéu em 3 de dezembro de 2026 sobre implementação prática do acordo de livre comércio, com representantes dos blocos e bandeiras do Mercosul e da UE',
        fullContent: [
          'Montevidéu recebe nesta quinta-feira (3) a primeira sessão do Conselho de Comércio Mercosul–União Europeia, encontro ministerial que precede a 69ª Cúpula de Chefes de Estado do bloco sul-americano. A reunião conta com a presença do comissário europeu de Comércio e Segurança Econômica, Maroš Šefčovič, além dos ministros brasileiros Mauro Vieira (Relações Exteriores) e Márcio Elias Rosa (Desenvolvimento, Indústria, Comércio e Serviços).',
          '## Regras operacionais do acordo interino e acesso de US$ 4,7 bilhões',
          'Para o mercado financeiro e para empresas brasileiras com receitas em euro, o encontro é estratégico porque destrava regras operacionais do acordo interino. Além da zeragem tarifária para 92% das vendas externas do Mercosul, outros 7,5% das exportações — somando US$ 4,7 bilhões — passam a contar com acesso preferencial ao mercado europeu de 450 milhões de consumidores.',
          '## Investimento direto europeu e efeito sobre o par EUR/BRL',
          'Analistas de câmbio apontam que o avanço institucional da parceria tende a ampliar a entrada de investimento direto europeu em infraestrutura, agroindústria sustentável e energia no Brasil, contribuindo para reduzir a volatilidade estrutural do par EUR/BRL no médio prazo.',
        ],
      },
      en: {
        tag: 'Foreign Trade & EUR/BRL',
        title:
          'Mercosur–EU Trade Council Meets in Montevideo: What Changes for FX and Exports',
        summary:
          'The inaugural session of the bilateral body addresses practical implementation of tariff cuts across a market of 450 million consumers.',
        dateAuthor: 'Dec 03, 2026 • DinhEuro Editorial',
        source:
          'Mercosur–European Union Trade Council (Montevideo), European Commission, Brazil Foreign Ministry (MRE), and MDIC',
        readingTime: '4 min read',
        keywords: [
          'mercosur eu trade council montevideo 2026',
          'maros sefcovic mauro vieira marcio elias rosa',
          'tariff reduction 450 million consumers',
          'preferential access 4.7 billion exports',
          'european foreign direct investment eur brl',
        ],
        imageAlt:
          'Mercosur–European Union Trade Council session in Montevideo on December 3, 2026 discussing practical free trade agreement implementation alongside Mercosur and EU delegates',
        fullContent: [
          'Montevideo hosts on Thursday (Dec 3) the inaugural session of the Mercosur–European Union Trade Council, a ministerial gathering ahead of the South American bloc’s 69th Heads of State Summit. The meeting brings together EU Trade and Economic Security Commissioner Maroš Šefčovič alongside Brazilian Ministers Mauro Vieira (Foreign Affairs) and Márcio Elias Rosa (Development, Industry, Trade and Services).',
          '## Operational rules and US$ 4.7 billion in preferential access',
          'For financial markets and Brazilian firms earning euro revenues, the council is strategic because it unlocks operational rules under the interim agreement. Beyond zero tariffs for 92% of Mercosur exports, another 7.5%—totaling US$ 4.7 billion—gain preferential access to a European market of 450 million consumers.',
          '## European FDI inflows and medium-term EUR/BRL stability',
          'FX strategists note that institutional progress under the pact is poised to boost European direct investment in Brazilian infrastructure, sustainable agribusiness, and clean energy, helping dampen structural EUR/BRL volatility over the medium term.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y EUR/BRL',
        title:
          'El Consejo Mercosur–Unión Europea se reúne en Montevideo: qué cambia para el tipo de cambio y las exportaciones',
        summary:
          'La primera sesión del órgano bilateral aborda la implementación práctica de la reducción arancelaria en un mercado de 450 millones de consumidores.',
        dateAuthor: '03/12/2026 • Redacción DinhEuro',
        source:
          'Consejo de Comercio Mercosur–Unión Europea (Montevideo), Comisión Europea, MRE y MDIC',
        readingTime: '4 min',
        keywords: [
          'consejo comercio mercosur union europea montevideo',
          'maros sefcovic mauro vieira marcio elias rosa',
          'reduccion arancelaria 450 millones consumidores',
          'acceso preferencial 4700 millones exportaciones',
          'inversion directa europea eur brl volatilidad',
        ],
        imageAlt:
          'Sesión del Consejo de Comercio Mercosur–Unión Europea en Montevideo el 3 de diciembre de 2026 sobre la implementación práctica del acuerdo de libre comercio con representantes de ambos bloques',
        fullContent: [
          'Montevideo acoge este jueves (3) la primera sesión del Consejo de Comercio Mercosur–Unión Europea, encuentro ministerial previo a la 69ª Cumbre de Jefes de Estado del bloque sudamericano. Participan el comisario europeo de Comercio y Seguridad Económica, Maroš Šefčovič, junto a los ministros brasileños Mauro Vieira (Relaciones Exteriores) y Márcio Elias Rosa (Desarrollo, Industria, Comercio y Servicios).',
          '## Reglas operativas del acuerdo interino y acceso preferencial',
          'Para el mercado financiero y las empresas brasileñas con ingresos en euros, la cita resulta estratégica al destrabar las normas operativas del acuerdo interino. Además del arancel cero para el 92% de las ventas externas del Mercosur, otro 7,5% —unos US$ 4.700 millones— accede en condiciones preferenciales al mercado europeo de 450 millones de consumidores.',
          '## Inversión directa europea y efecto en el par EUR/BRL',
          'Analistas cambiarios señalan que el avance institucional tiende a ampliar el ingreso de inversión directa europea en infraestructura, agroindustria sostenible y energía en Brasil, moderando la volatilidad estructural del EUR/BRL a mediano plazo.',
        ],
      },
    },
  },
  {
    id: 'euro-hoje-forum-mercosul-uniao-europeia-leiloes-bc-2026',
    isoDate: '2026-12-02',
    imageUrl: '/assets/aistudio/image_d95b9f70.png',
    translations: {
      pt: {
        tag: 'Câmbio EUR/BRL & Eixo UE–Mercosul',
        title:
          'Euro hoje (02/12): moeda opera a R$ 6,04 com Fórum Mercosul–União Europeia e leilões do BC no radar',
        summary:
          'Divisa europeia recua diante do real em meio à atuação do Banco Central no câmbio e à abertura do encontro de negócios entre os dois blocos no Uruguai.',
        dateAuthor: '02/12/2026 • Redação DinhEuro',
        source:
          'Banco Central do Brasil (leilões de linha), cotações de câmbio comercial EUR/BRL e USD/BRL, índice DXY e 1º Fórum Empresarial Mercosul–União Europeia (Punta del Este)',
        readingTime: '4 min',
        keywords: [
          'euro hoje 02 dezembro 2026 r$ 6,04',
          'forum empresarial mercosul uniao europeia punta del este',
          'leiloes de linha banco central 2 bilhoes',
          'dolar comercial r$ 5,57 dxy 104,87',
          'eliminacao tarifas 92 por cento mercosul 2027',
        ],
        imageAlt:
          'Painel do 1º Fórum Empresarial Mercosul–União Europeia em Punta del Este sobre oportunidades de comércio e investimento em 2 de dezembro de 2026, com delegação brasileira da CNI na plateia',
        fullContent: [
          'O euro comercial opera em leve queda nesta quarta-feira (2), negociado na faixa de R$ 6,04 (variação de -0,54%), acompanhando o movimento de ajuste cambial no mercado doméstico após ter aberto o pregão próximo de R$ 6,07. No mesmo horário, o dólar comercial também cede terreno frente ao real, cotado ao redor de R$ 5,57 a R$ 5,58 (-0,32%), mesmo com a valorização da moeda americana no exterior (índice DXY aos 104,87 pontos).',
          '## Leilões do Banco Central e liquidez em dezembro',
          'O alívio nas cotações ocorre após o Banco Central anunciar a oferta de até US$ 2 bilhões em dois leilões de linha para garantir liquidez no mercado de câmbio neste início de dezembro. A atuação mitiga pressões sazonais típicas de fechamento de balanços e remessas corporativas de fim de ano.',
          '## 1º Fórum Empresarial Mercosul–União Europeia em Punta del Este',
          'No front externo, mais de 500 empresários e autoridades econômicas se reúnem em Punta del Este, no Uruguai, para o 1º Fórum Empresarial Mercosul–União Europeia. Em vigor provisório desde maio de 2026, o acordo comercial prevê a eliminação de tarifas para 92% das exportações do Mercosul — cerca de US$ 61 bilhões —, consolidando o corredor Brasil–Zona do Euro como vetor estratégico de fluxo cambial para 2027.',
        ],
      },
      en: {
        tag: 'EUR/BRL FX & EU–Mercosur Axis',
        title:
          'Euro Today (Dec 2): Currency Trades at R$ 6.04 With Mercosur–EU Forum and Central Bank Auctions in Focus',
        summary:
          'The European currency retreats against the Brazilian real amid Central Bank FX liquidity operations and the opening of the bi-regional business summit in Uruguay.',
        dateAuthor: 'Dec 02, 2026 • DinhEuro Editorial',
        source:
          'Central Bank of Brazil (FX credit line auctions), EUR/BRL and USD/BRL commercial rates, DXY index, and 1st Mercosur–European Union Business Forum (Punta del Este)',
        readingTime: '4 min read',
        keywords: [
          'euro today dec 2 2026 r$ 6.04',
          'mercosur eu business forum punta del este',
          'brazil central bank 2 billion fx line auctions',
          'usd brl 5.57 dxy 104.87',
          'eu mercosur tariff elimination 92 percent 2027',
        ],
        imageAlt:
          'Panel at the 1st Mercosur–European Union Business Forum in Punta del Este on trade and investment opportunities on December 2, 2026, with the Brazilian CNI delegation in attendance',
        fullContent: [
          'Commercial EUR/BRL trades slightly lower on Wednesday (Dec 2) around R$ 6.04 (-0.54%), tracking domestic FX adjustments after opening near R$ 6.07. Simultaneously, commercial USD/BRL softens to R$ 5.57–5.58 (-0.32%) even as the U.S. dollar strengthens globally with the DXY index at 104.87 points.',
          '## Central Bank line auctions ease year-end liquidity pressure',
          'The relief across currency desks follows the Central Bank of Brazil’s announcement of up to US$ 2 billion across two FX line auctions to reinforce early-December market liquidity and smooth seasonal corporate remittance flows.',
          '## 1st Mercosur–EU Business Forum opens in Punta del Este',
          'In Uruguay, over 500 executives and economic officials convene for the 1st Mercosur–European Union Business Forum. Operating under provisional application since May 2026, the accord eliminates tariffs on 92% of Mercosur exports—roughly US$ 61 billion—anchoring Brazil–Eurozone FX inflows heading into 2027.',
        ],
      },
      es: {
        tag: 'Cambio EUR/BRL y Eje UE–Mercosur',
        title:
          'Euro hoy (02/12): la moneda opera a R$ 6,04 con el Foro Mercosur–UE y subastas del Banco Central en foco',
        summary:
          'La divisa europea retrocede frente al real brasileño en medio de la intervención cambiaria del Banco Central y la apertura del encuentro empresarial birregional en Uruguay.',
        dateAuthor: '02/12/2026 • Redacción DinhEuro',
        source:
          'Banco Central de Brasil (subastas de línea cambiaria), cotizaciones comerciales EUR/BRL y USD/BRL, índice DXY y 1º Foro Empresarial Mercosur–Unión Europea (Punta del Este)',
        readingTime: '4 min',
        keywords: [
          'euro hoy 02 diciembre 2026 r$ 6,04',
          'foro empresarial mercosur union europea punta del este',
          'subastas linea banco central brasil 2 mil millones',
          'dolar comercial r$ 5,57 dxy 104,87',
          'eliminacion aranceles 92 por ciento mercosur 2027',
        ],
        imageAlt:
          'Panel del 1º Foro Empresarial Mercosur–Unión Europea en Punta del Este sobre oportunidades de comercio e inversión el 2 de diciembre de 2026, con la delegación brasileña de la CNI en el auditorio',
        fullContent: [
          'El euro comercial opera con leve baja este miércoles (2), negociado en torno a R$ 6,04 (-0,54%), acompañando el ajuste cambiario doméstico tras abrir cerca de R$ 6,07. En paralelo, el dólar comercial también cede frente al real hacia R$ 5,57–5,58 (-0,32%), pese al fortalecimiento global reflejado en un índice DXY de 104,87 puntos.',
          '## Subastas del Banco Central refuerzan la liquidez de diciembre',
          'La distensión cambiaria llega tras anunciar el Banco Central la oferta de hasta US$ 2.000 millones en dos subastas de línea con pacto de recompra para asegurar liquidez a comienzos de diciembre frente a remesas corporativas estacionales.',
          '## 1º Foro Empresarial Mercosur–Unión Europea en Punta del Este',
          'Más de 500 empresarios y autoridades económicas se reúnen en Punta del Este, Uruguay, en el 1º Foro Empresarial Mercosur–UE. En aplicación provisional desde mayo de 2026, el tratado elimina aranceles para el 92% de las exportaciones del Mercosur —unos US$ 61.000 millones—, consolidando el flujo cambiario Brasil–Eurozona hacia 2027.',
        ],
      },
    },
  },
  {
    id: 'efeito-trabuco-ibovespa-200-mil-pontos-2027-ajuste-fiscal',
    isoDate: '2026-12-02',
    imageUrl: '/assets/aistudio/image_14f4bd19.png',
    translations: {
      pt: {
        tag: 'Mercados & B3 • Política Fiscal',
        title:
          'Efeito Trabuco: Analistas projetam Ibovespa acima de 200 mil pontos em 2027 com ajuste fiscal',
        summary:
          'A nomeação do executivo do Bradesco para o Ministério da Fazenda no novo governo Lula gera otimismo no mercado, que aposta em um compromisso crível com a responsabilidade fiscal para destravar o valor da bolsa e permitir a queda dos juros.',
        dateAuthor: '02/12/2026 • Redação DinhEuro',
        source:
          'Relatórios XP Investimentos e Itaú BBA; análises de Bravomonte Capital, Forum Investimentos, Valor Investimentos, Banco Pine, AW Capital e Global 360 Invest',
        readingTime: '4 min',
        keywords: [
          'efeito trabuco ibovespa 2027',
          'ibovespa acima 200 mil pontos',
          'xp investimentos itau bba 2027',
          'luiz carlos trabuco ajuste fiscal',
          'selic ipos 2027 bolsa brasileira',
        ],
        imageAlt:
          'Analistas em mesa de operações observando gráfico de projeção do Ibovespa para 2027 acima de 200 mil pontos diante do cenário de ajuste fiscal e Luiz Carlos Trabuco na Fazenda',
        fullContent: [
          'A confirmação de Luiz Carlos Trabuco, presidente do Conselho de Administração do Bradesco, para chefiar o Ministério da Fazenda no quarto mandato de Lula reacendeu projeções de forte valorização para a bolsa brasileira. Casas de análise consultadas apontam que um ajuste fiscal crível pode estabilizar a dívida pública, aliviar o dólar (USD/BRL) e abrir espaço para cortes estruturais na Selic a partir de 2027.',
          '## XP eleva meta-base para 205,5 mil pontos e Itaú BBA vê 195 mil',
          'A XP Investimentos elevou seu cenário-base de fim de 2027 para 205.561 pontos — assumindo juro real de 7,4% ao ano —, com teto otimista em 240.969 pontos (juro real de 6%) e piso pessimista em 152.183 pontos (8,5%). A Bravomonte Capital projeta até 230 mil pontos caso avancem reformas estruturais, enquanto o Itaú BBA manteve postura mais cautelosa ao elevar seu alvo de 185 mil para 195 mil pontos diante do custo de capital global.',
          '## Selic a 13,75%, janela para IPOs e competição externa',
          'Com a Selic mantida em 13,75% ao ano, gestores reforçam que a consolidação de medidas de contenção de despesas já no primeiro trimestre de 2027 será decisiva para destravar cortes de juros e reabrir ofertas iniciais de ações (IPOs) em infraestrutura, saneamento, energia, finanças e agronegócio — em meio à disputa por capital frente aos juros americanos, ao desempenho da China e às commodities.',
        ],
      },
      en: {
        tag: 'Markets & B3 • Fiscal Policy',
        title:
          'Trabuco Effect: Analysts Project Ibovespa Above 200,000 Points in 2027 on Fiscal Adjustment',
        summary:
          'The appointment of the Bradesco chairman to lead Brazil’s Ministry of Finance in Lula’s next term fuels market optimism, betting on credible fiscal discipline to unlock equity valuations and allow interest rate cuts.',
        dateAuthor: 'Dec 02, 2026 • DinhEuro Editorial',
        source:
          'XP Investimentos and Itaú BBA reports; commentary from Bravomonte Capital, Forum Investimentos, Valor Investimentos, Banco Pine, AW Capital, and Global 360 Invest',
        readingTime: '4 min read',
        keywords: [
          'trabuco effect ibovespa 2027',
          'ibovespa 200000 points fiscal adjustment',
          'xp investimentos itau bba brazil stocks',
          'luiz carlos trabuco finance ministry selic',
          'brazil ipos 2027 real interest rates',
        ],
        imageAlt:
          'Equity trading desk analysts reviewing a 2027 Ibovespa forecast chart pointing above 200,000 points under fiscal adjustment and Luiz Carlos Trabuco at Finance',
        fullContent: [
          'The confirmation of Bradesco chairman Luiz Carlos Trabuco to head Brazil’s Finance Ministry in President Luiz Inácio Lula da Silva’s upcoming fourth term has reignited bullish forecasts for Brazilian equities. Analysts note that credible spending discipline could stabilize public debt, ease USD/BRL pressure, and reopen room for structural Selic cuts starting in 2027.',
          '## XP lifts 2027 base target to 205,561; Itaú BBA moves to 195,000',
          'XP Investimentos raised its year-end 2027 base case from 200,000 to 205,561 points assuming a 7.4% real interest rate, alongside a 240,969-point bull case (6% real rate) and a 152,183-point bear case (8.5%). Bravomonte Capital sees scope for 230,000 points if structural reforms advance, whereas Itaú BBA struck a more cautious note while lifting its target from 185,000 to 195,000.',
          '## Selic at 13.75%, potential IPO revival, and global competition',
          'With the Copom holding the Selic benchmark at 13.75%, strategists emphasize that concrete debt-containment bills in Q1 2027 will be vital to enable rate easing and revive IPOs in infrastructure, sanitation, power, financial services, and agribusiness—even as Brazil competes against U.S. rates, AI inflows, and commodity cycles.',
        ],
      },
      es: {
        tag: 'Mercados y B3 • Política Fiscal',
        title:
          'Efecto Trabuco: Analistas proyectan el Ibovespa por encima de 200 mil puntos en 2027 con ajuste fiscal',
        summary:
          'El nombramiento del presidente del consejo de Bradesco para el Ministerio de Hacienda en el nuevo gobierno de Lula impulsa el optimismo del mercado, que apuesta por un compromiso fiscal creíble para destrabar la bolsa y permitir bajas de tasas.',
        dateAuthor: '02/12/2026 • Redacción DinhEuro',
        source:
          'Informes de XP Investimentos e Itaú BBA; análisis de Bravomonte Capital, Forum Investimentos, Valor Investimentos, Banco Pine, AW Capital y Global 360 Invest',
        readingTime: '4 min',
        keywords: [
          'efecto trabuco ibovespa 2027',
          'ibovespa 200 mil puntos ajuste fiscal',
          'xp investimentos itau bba bolsa brasil',
          'luiz carlos trabuco hacienda selic',
          'opos ipos 2027 tasa real brasil',
        ],
        imageAlt:
          'Analistas en mesa de operaciones observando un gráfico de proyección del Ibovespa para 2027 sobre 200 mil puntos con ajuste fiscal y Luiz Carlos Trabuco en Hacienda',
        fullContent: [
          'La confirmación de Luiz Carlos Trabuco, presidente del Consejo de Bradesco, para dirigir el Ministerio de Hacienda en el cuarto mandato de Lula reactivó proyecciones alcistas para la bolsa brasileña. Analistas señalan que un ajuste fiscal creíble puede estabilizar la deuda pública, moderar el dólar (USD/BRL) y abrir espacio para recortes estructurales de la Selic desde 2027.',
          '## XP eleva su escenario base a 205.561 puntos e Itaú BBA apunta a 195 mil',
          'XP Investimentos elevó su meta base de cierre de 2027 de 200 mil a 205.561 puntos bajo una tasa real del 7,4%, con un escenario optimista de 240.969 puntos (6%) y uno pesimista de 152.183 puntos (8,5%). Bravomonte Capital vislumbra hasta 230 mil puntos con reformas estructurales, mientras Itaú BBA mantuvo mayor cautela al subir su objetivo de 185 mil a 195 mil puntos.',
          '## Selic en 13,75%, ventana para salidas a bolsa y competencia global',
          'Con la Selic sostenida en 13,75% anual, gestores subrayan que medidas creíbles para desacelerar la deuda ya en el primer trimestre de 2027 serán clave para retomar recortes de tasas y reactivar IPOs en infraestructura, saneamiento, energía, finanzas y agroindustria frente a la competencia por capital externo.',
        ],
      },
    },
  },
  {
    id: 'pib-brasil-recua-3-trimestre-2026-juros-cambio-copom',
    isoDate: '2026-12-02',
    imageUrl: '/assets/aistudio/image_1ef270d8.png',
    translations: {
      pt: {
        tag: 'Macroeconomia & Câmbio',
        title:
          'PIB do Brasil recua 0,4% no 3º trimestre de 2026 e acende alerta sobre juros, câmbio e atividade econômica',
        summary:
          'Primeira retração trimestral desde 2021 veio acompanhada de revisão para baixo no 2º trimestre e pressiona o debate antes da próxima reunião do Copom, com a Selic em 13,75% ao ano.',
        dateAuthor: '02/12/2026 • Redação DinhEuro',
        source: 'Contas Nacionais Trimestrais — Instituto Brasileiro de Geografia e Estatística (IBGE)',
        readingTime: '4 min',
        keywords: [
          'pib brasil 3 trimestre 2026 ibge',
          'retracao 0,4 por cento pib 2026',
          'selic 13,75 copom juros',
          'eur brl usd brl cambio pib',
          'consumo familias fbcf servicos industria',
        ],
        imageAlt:
          'Gráfico da variação do PIB brasileiro frente ao trimestre anterior segundo o IBGE, mostrando alta de 1,0% no 1T26, revisão para 0,3% no 2T26 e recuo de 0,4% no 3T26',
        fullContent: [
          'A economia brasileira registrou retração de 0,4% no terceiro trimestre de 2026 na comparação com os três meses anteriores, na série com ajuste sazonal divulgada pelo IBGE nesta quarta-feira (2). O resultado frustrou as projeções médias do mercado, marcou a primeira queda trimestral desde o 2º trimestre de 2021 (-0,7%) e veio acompanhado de revisão baixista do 2º trimestre de 2026, de 0,5% para 0,3%.',
          '## Serviços e demanda interna sentem o juro restritivo',
          'Pelo lado da oferta, os serviços — cerca de 70% da economia — recuaram 0,4% com quedas em comércio (-1,3%), informação e comunicação e administração pública, enquanto a indústria avançou 1,0% e a agropecuária subiu 0,6%. Na demanda, a Formação Bruta de Capital Fixo (FBCF) caiu 0,7% e o consumo das famílias recuou 0,1%, confirmando o peso da Selic em 13,75% ao ano sobre o crédito e os investimentos.',
          '## Câmbio, Copom e corredor UE–Mercosul',
          'Às vésperas da reunião do Copom na próxima semana, a leitura de atividade mais fraca convive com pressões inflacionárias externas ligadas ao petróleo e ao El Niño. Ainda que a confirmação de Luiz Carlos Trabuco na Fazenda tenha aliviado parte do prêmio de risco, o diferencial entre a Selic (13,75%) e a taxa do BCE segue como principal amortecedor para EUR/BRL e USD/BRL.',
        ],
      },
      en: {
        tag: 'Macroeconomics & FX',
        title:
          'Brazil’s GDP Contracts 0.4% in Q3 2026, Raising Alerts on Interest Rates, FX, and Economic Activity',
        summary:
          'The first quarterly contraction since 2021 came alongside a downward Q2 revision and sharpens debate ahead of next week’s Copom meeting, with the Selic rate at 13.75% per year.',
        dateAuthor: 'Dec 02, 2026 • DinhEuro Editorial',
        source: 'Quarterly National Accounts — Brazilian Institute of Geography and Statistics (IBGE)',
        readingTime: '4 min read',
        keywords: [
          'brazil gdp q3 2026 ibge contraction',
          'selic 13.75 copom interest rates',
          'eur brl usd brl exchange rate gdp',
          'household consumption fixed investment brazil',
          'services industry agriculture q3 2026',
        ],
        imageAlt:
          'Chart of Brazilian quarterly GDP variation versus the prior quarter per IBGE, showing 1.0% growth in Q1 2026, a revised 0.3% gain in Q2 2026, and a 0.4% contraction in Q3 2026',
        fullContent: [
          'Brazil’s economy contracted 0.4% in the third quarter of 2026 compared with the previous three months on a seasonally adjusted basis, IBGE reported on Wednesday (Dec 2). The print missed consensus estimates, marking the first quarterly decline since Q2 2021 (-0.7%), and coincided with a downward revision to Q2 2026 growth from 0.5% to 0.3%.',
          '## Services and domestic demand feel restrictive rates',
          'On the supply side, services—roughly 70% of GDP—fell 0.4%, dragged down by retail and wholesale commerce (-1.3%), information and communications, and public administration, even as industry rose 1.0% and agriculture expanded 0.6%. On the demand side, gross fixed capital formation dropped 0.7% and household consumption slipped 0.1%, reflecting tight credit under a 13.75% Selic rate.',
          '## Copom outlook, BRL pairs, and EU–Mercosur flows',
          'Ahead of next week’s Copom decision, softer domestic momentum contrasts with external oil shocks tied to the Iran conflict and El Niño climate risks. While Luiz Carlos Trabuco’s appointment as Finance Minister eased local risk premia, the wide rate differential between the 13.75% Selic and the ECB benchmark remains the primary buffer for EUR/BRL and USD/BRL.',
        ],
      },
      es: {
        tag: 'Macroeconomía y Tipo de Cambio',
        title:
          'El PIB de Brasil cae 0,4% en el 3º trimestre de 2026 y enciende alertas sobre tasas, cambio y actividad económica',
        summary:
          'La primera contracción trimestral desde 2021 llegó acompañada de una revisión a la baja del 2º trimestre y presiona el debate antes de la próxima reunión del Copom, con la Selic en 13,75% anual.',
        dateAuthor: '02/12/2026 • Redacción DinhEuro',
        source: 'Cuentas Nacionales Trimestrales — Instituto Brasileño de Geografía y Estadística (IBGE)',
        readingTime: '4 min',
        keywords: [
          'pib brasil tercer trimestre 2026 ibge',
          'contraccion 0,4 por ciento pib 2026',
          'selic 13,75 copom tasas interes',
          'eur brl usd brl tipo de cambio pib',
          'consumo hogares inversion servicios industria',
        ],
        imageAlt:
          'Gráfico de la variación del PIB brasileño frente al trimestre anterior según el IBGE, destacando avance de 1,0% en el 1T26, revisión a 0,3% en el 2T26 y caída de 0,4% en el 3T26',
        fullContent: [
          'La economía brasileña registró una contracción de 0,4% en el tercer trimestre de 2026 frente al trimestre previo en la serie desestacionalizada divulgada este miércoles (2) por el IBGE. El dato quedó por debajo de las previsiones del mercado, marcó la primera caída trimestral desde el 2º trimestre de 2021 (-0,7%) y vino acompañado de un ajuste a la baja del 2º trimestre de 2026, de 0,5% a 0,3%.',
          '## Servicios y demanda interna acusan tasas restrictivas',
          'Por el lado de la oferta, los servicios —cerca del 70% de la economía— cedieron 0,4% por descensos en comercio (-1,3%), información y comunicación y administración pública, mientras la industria creció 1,0% y la agropecuaria 0,6%. En la demanda, la inversión productiva (FBCF) cayó 0,7% y el consumo de los hogares retrocedió 0,1% bajo una Selic de 13,75% anual.',
          '## Copom, tipo de cambio y eje UE–Mercosur',
          'En la antesala de la reunión del Copom de la próxima semana, la debilidad de la actividad convive con choques externos en el petróleo y riesgos climáticos de El Niño. Aunque la confirmación de Luiz Carlos Trabuco en Hacienda redujo parte de la prima de riesgo, el diferencial entre la Selic (13,75%) y el BCE sigue conteniendo presiones sobre EUR/BRL y USD/BRL.',
        ],
      },
    },
  },
  {
    id: 'novo-governo-espanha-alerta-eixo-ue-mercosul-comercio-2026',
    isoDate: '2026-11-30',
    imageUrl: '/assets/aistudio/image_758d98e6.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & UE–Mercosul',
        title:
          'Novo Governo na Espanha Acende Alerta no Eixo União Europeia – Mercosul: O Que Muda para o Comércio?',
        summary:
          'Vitória da direita na Espanha altera o equilíbrio diplomático na Europa. Entenda como o novo governo de Alberto Núñez Feijóo e o peso do Vox impactam o acordo União Europeia – Mercosul.',
        dateAuthor: '30/11/2026 • Redação DinhEuro',
        source:
          'Registros diplomáticos bilaterais, textos institucionais do Acordo UE–Mercosul e estatísticas de investimento estrangeiro direto',
        readingTime: '4 min',
        keywords: [
          'novo governo espanha ue mercosul 2026',
          'alberto nunez feijoo acordo mercosul',
          'peso do vox comercio exterior europa',
          'ratificacao conselho uniao europeia espanha',
          'clausulas espelho salvaguardas mercosul',
        ],
        imageAlt:
          'Representantes da União Europeia, Brasil e Espanha reunidos diante de mapa estratégico de comércio exterior sobre os impactos da transição em Madri no Acordo UE–Mercosul',
        fullContent: [
          'A vitória do Partido Popular (PP) nas eleições gerais espanholas e a iminente negociação para formar maioria com o partido de direita nacionalista Vox alteram o equilíbrio diplomático de um dos principais aliados históricos da América do Sul dentro da União Europeia. Para o Acordo Comercial União Europeia – Mercosul, a mudança em Madri não significa um bloqueio automático imediato, mas transforma a Espanha de entusiasta incondicional em uma apoiadora condicional.',
          '## De principal defensor a "apoiador condicional"',
          'Durante os oito anos de governo de Pedro Sánchez, a Espanha atuou como ponte central entre Bruxelas e a América do Sul. Sob Alberto Núñez Feijóo, o PP não rejeita o livre comércio por princípio, mas sofre pressão do campo espanhol para exigir salvaguardas e compensações, enquanto o Vox adota postura protecionista frontal contra produtos agropecuários sul-americanos.',
          '## Aplicação provisória, ratificação definitiva e sinais no radar',
          'Embora a parte estritamente comercial do tratado opere em aplicação provisória desde maio de 2026, a ratificação definitiva no Conselho da UE e nos parlamentos nacionais ganha sensibilidade com os quase 11% de peso populacional da Espanha. Ainda assim, fortes interesses espanhóis em energia, bancos, infraestrutura e telecomunicações no Brasil sustentam o diálogo bilateral — reforçado por cumprimentos oficiais de Brasília a Feijóo nesta segunda (30).',
        ],
      },
      en: {
        tag: 'Foreign Trade & EU–Mercosur',
        title:
          'New Government in Spain Raises Alert Along the EU–Mercosur Axis: What Changes for Trade?',
        summary:
          'Right-wing election victory in Spain shifts Europe’s diplomatic balance. Understand how Alberto Núñez Feijóo’s incoming government and Vox’s leverage impact the European Union–Mercosur agreement.',
        dateAuthor: 'Nov 30, 2026 • DinhEuro Editorial',
        source:
          'Bilateral diplomatic records, EU–Mercosur treaty texts, and foreign direct investment statistics',
        readingTime: '4 min read',
        keywords: [
          'spain new government eu mercosur trade 2026',
          'alberto nunez feijoo mercosur agreement',
          'vox agriculture safeguards europe',
          'eu council ratification spain blocking minority',
          'mirror clauses mercosur brazil spain',
        ],
        imageAlt:
          'European Union, Brazilian, and Spanish representatives meeting in front of a transatlantic trade map assessing Madrid’s shift for the EU–Mercosur agreement',
        fullContent: [
          'The People’s Party (PP) election victory in Spain and imminent coalition talks with nationalist right-wing party Vox alter the diplomatic posture of South America’s key historical ally inside the European Union. For the EU–Mercosur trade agreement, Madrid’s transition does not trigger an automatic immediate freeze, but turns Spain from an unconditional champion into a conditional supporter.',
          '## From staunch advocate to conditional backer',
          'Across Pedro Sánchez’s eight-year tenure, Spain acted as Brussels’ main diplomatic bridge to South America. Under Alberto Núñez Feijóo, the PP does not oppose free trade in principle, yet faces domestic agricultural pressure for tighter environmental safeguards and compensation, while Vox firmly opposes Mercosur farm imports.',
          '## Provisional application, ratification hurdles, and market watchpoints',
          'While the trade pillar has operated under provisional application since May 2026, full ratification at the EU Council and national parliaments becomes more sensitive given Spain’s nearly 11% share of EU population. Still, major Spanish investments in Brazilian energy, banking, telecom, and infrastructure underpin bilateral momentum—echoed by Brasília’s official congratulations to Feijóo on Monday (Nov 30).',
        ],
      },
      es: {
        tag: 'Comercio Exterior y UE–Mercosur',
        title:
          'El Nuevo Gobierno en España Enciende Alerta en el Eje Unión Europea – Mercosur: ¿Qué Cambia para el Comercio?',
        summary:
          'La victoria de la derecha en España altera el equilibrio diplomático en Europa. Descubre cómo el nuevo gobierno de Alberto Núñez Feijóo y el peso de Vox impactan en el acuerdo Unión Europea – Mercosur.',
        dateAuthor: '30/11/2026 • Redacción DinhEuro',
        source:
          'Registros diplomáticos bilaterales, textos institucionales del Acuerdo UE–Mercosur y estadísticas de inversión extranjera directa',
        readingTime: '4 min',
        keywords: [
          'nuevo gobierno espana ue mercosur 2026',
          'alberto nunez feijoo acuerdo mercosur',
          'vox salvaguardas agricolas europa',
          'ratificacion consejo union europea espana',
          'clausulas espejo mercosul brasil espana',
        ],
        imageAlt:
          'Representantes de la Unión Europea, Brasil y España reunidos ante un mapa estratégico comercial sobre los efectos del relevo en Madrid para el Acuerdo UE–Mercosur',
        fullContent: [
          'La victoria del Partido Popular (PP) en las elecciones generales españolas y la inminente negociación para formar mayoría con el partido nacionalista Vox alteran el equilibrio diplomático de uno de los principales aliados históricos de Sudamérica en la Unión Europea. Para el Acuerdo Comercial UE–Mercosur, el relevo en Madrid no supone un bloqueo automático inmediato, pero transforma a España de entusiasta incondicional en socio condicional.',
          '## De principal defensor a socio condicional',
          'Durante los ocho años de mandato de Pedro Sánchez, España ejerció de puente clave entre Bruselas y Sudamérica. Con Alberto Núñez Feijóo, el PP no rechaza el libre comercio por principio, pero afronta presiones rurales para exigir salvaguardas y compensaciones, mientras Vox mantiene un rechazo frontal al tratado agropecuario.',
          '## Aplicación provisional, ratificación definitiva y señales clave',
          'Aunque la vertiente comercial ya opera en aplicación provisional desde mayo de 2026, la votación definitiva en el Consejo de la UE y parlamentos nacionales gana sensibilidad con el casi 11% del peso poblacional español. Pese a ello, fuertes inversiones españolas en energía, banca, infraestructura y telecomunicaciones en Brasil sostienen el vínculo bilateral, ratificado por los saludos oficiales de Brasilia a Feijóo este lunes (30).',
        ],
      },
    },
  },
  {
    id: 'virada-politica-espanha-vitoria-pp-pedro-sanchez-2026',
    isoDate: '2026-11-30',
    imageUrl: '/assets/aistudio/image_a964d948.png',
    translations: {
      pt: {
        tag: 'Europa & Política Econômica',
        title:
          'Virada Política na Espanha: Vitória do PP Encerra Ciclo de Pedro Sánchez e Abre Negociações para Coalizão em Madri',
        summary:
          'Partido Popular (PP), de Alberto Núñez Feijóo, garante a maior bancada nas eleições de 29/11 e encerra ciclo iniciado em 2018; Pedro Sánchez renuncia ao comando do PSOE e ao mandato, enquanto o mercado monitora coalizão com o Vox, agenda fiscal e impactos na Zona do Euro e no acordo UE–Mercosul.',
        dateAuthor: '30/11/2026 • Redação DinhEuro',
        source:
          'Registros eleitorais oficiais da Espanha e comunicados institucionais (Congresso dos Deputados, PP e PSOE)',
        readingTime: '4 min',
        keywords: [
          'eleicoes espanha pp alberto nunez feijoo',
          'pedro sanchez renuncia psoe 2026',
          'coalizao pp vox congresso espanhol',
          'zona do euro politica fiscal madri',
          'acordo uniao europeia mercosul espanha',
        ],
        imageAlt:
          'Alberto Núñez Feijóo, líder do Partido Popular (PP), discursando em Madri após a vitória eleitoral na Espanha diante das bandeiras da Espanha e da União Europeia',
        fullContent: [
          'O cenário político e institucional da quarta maior economia da Zona do Euro passou por uma inflexão decisiva neste fim de semana. Com o encerramento da apuração das eleições gerais realizadas no domingo (29), o Partido Popular (PP), legenda de centro-direita liderada por Alberto Núñez Feijóo, garantiu a maior bancada do Congresso dos Deputados, impondo uma derrota ao premiê socialista Pedro Sánchez — no poder desde 2018 — e redesenhando a correlação de forças em Madri.',
          '## O xadrez parlamentar e a matemática da governabilidade',
          'No sistema parlamentarista espanhol, alcançar maioria absoluta exige ao menos 176 das 350 cadeiras. O PP conquistou a maior bancada, o PSOE ficou em segundo lugar após oito anos no Executivo e o Vox consolidou-se como terceira força. Sem atingir sozinho os 176 assentos, Feijóo precisará negociar apoio parlamentar, colocando o Vox no centro das articulações — combinação que supera a maioria absoluta e pode marcar o retorno da ultradireita à esfera de governo nacional pela primeira vez desde 1975.',
          '## Moderação institucional, renúncia no PSOE e foco econômico',
          'Na sede do PP, Feijóo conteve gritos da militância contra Sánchez e garantiu uma gestão sem revanchismo político. Ainda no domingo, Sánchez reconheceu a derrota sem ressalvas e, nesta segunda-feira (30), renunciou à secretaria-geral do PSOE e ao mandato parlamentar. Os mercados acompanham de perto a futura pauta fiscal e tributária em Madri, a coesão com Bruxelas sobre metas fiscais e imigração, além de reflexos sobre o comércio exterior e o eixo União Europeia–Mercosul.',
        ],
      },
      en: {
        tag: 'Europe & Economic Policy',
        title:
          'Political Shift in Spain: PP Victory Ends Pedro Sánchez Era and Opens Coalition Talks in Madrid',
        summary:
          'Alberto Núñez Feijóo’s center-right People’s Party (PP) secures the largest bloc in Nov 29 elections, ending an era begun in 2018; Sánchez steps down from PSOE leadership and Parliament as markets weigh a PP–Vox coalition, fiscal reforms, Eurozone cohesion, and EU–Mercosur trade ties.',
        dateAuthor: 'Nov 30, 2026 • DinhEuro Editorial',
        source:
          'Official Spanish election records and institutional statements (Congress of Deputies, PP, and PSOE)',
        readingTime: '4 min read',
        keywords: [
          'spain general election pp feijoo 2026',
          'pedro sanchez resignation psoe',
          'madrid coalition pp vox 176 seats',
          'eurozone fiscal policy spain',
          'eu mercosur trade relations',
        ],
        imageAlt:
          'People’s Party (PP) leader Alberto Núñez Feijóo speaking in Madrid before the Spanish and European Union flags after the election victory',
        fullContent: [
          'The political and institutional landscape of the Eurozone’s fourth-largest economy underwent a decisive turning point this weekend. Following Sunday’s (Nov 29) general election count, Alberto Núñez Feijóo’s center-right People’s Party (PP) secured the largest bloc in the Congress of Deputies, unseating Socialist Prime Minister Pedro Sánchez—in office since 2018—and reshaping power dynamics in Madrid.',
          '## Parliamentary arithmetic and coalition talks',
          'Under Spain’s parliamentary system, an absolute majority requires at least 176 of the 350 seats. With the PP finishing first, PSOE slipping to second after eight years in power, and Vox cementing third place, Feijóo must negotiate parliamentary backing. Together, PP and Vox exceed the 176-seat threshold, potentially bringing a far-right partner into Spain’s national governing sphere for the first time since 1975.',
          '## Institutional restraint, Sánchez’s resignation, and market watchpoints',
          'During victory celebrations, Feijóo immediately tempered partisan chants from supporters and pledged steady governance free of political retaliation. Sánchez conceded on Sunday night and announced Monday (Nov 30) his resignation from both PSOE leadership and his parliamentary seat. Financial markets now focus on Spain’s upcoming tax and public-debt agenda, fiscal alignment with Brussels, and trade posture regarding the European Union–Mercosur axis.',
        ],
      },
      es: {
        tag: 'Europa y Política Económica',
        title:
          'Giro Político en España: La Victoria del PP Cierra el Ciclo de Pedro Sánchez y Abre Negociaciones de Coalición en Madrid',
        summary:
          'El Partido Popular (PP), liderado por Alberto Núñez Feijóo, logra la mayor bancada el 29/11 y cierra el ciclo iniciado en 2018; Sánchez renuncia al liderazgo del PSOE y a su escaño mientras los mercados vigilan una coalición con Vox, la agenda fiscal y su impacto en la Eurozona y UE–Mercosur.',
        dateAuthor: '30/11/2026 • Redacción DinhEuro',
        source:
          'Registros electorales oficiales de España y comunicados institucionales (Congreso de los Diputados, PP y PSOE)',
        readingTime: '4 min',
        keywords: [
          'elecciones espana pp alberto nunez feijoo',
          'pedro sanchez dimision psoe 2026',
          'coalicion pp vox mayoria absoluta',
          'zona euro politica fiscal madrid',
          'acuerdo union europea mercosur espana',
        ],
        imageAlt:
          'Alberto Núñez Feijóo, líder del Partido Popular (PP), durante su intervención en Madrid ante las banderas de España y la Unión Europea tras la victoria electoral',
        fullContent: [
          'El escenario político e institucional de la cuarta mayor economía de la Zona Euro experimentó un punto de inflexión decisivo este fin de semana. Con el escrutinio de las elecciones generales del domingo (29), el Partido Popular (PP), formación de centroderecha encabezada por Alberto Núñez Feijóo, obtuvo la mayor bancada del Congreso de los Diputados, derrotando al presidente socialista Pedro Sánchez —en el poder desde 2018— y reconfigurando el tablero en Madrid.',
          '## El tablero parlamentario y la aritmética de investidura',
          'En el sistema parlamentario español, la mayoría absoluta exige al menos 176 de los 350 escaños. Con el PP en primer lugar, el PSOE en segundo tras ocho años de gobierno y Vox consolidado como tercera fuerza, Feijóo deberá negociar respaldos para su investidura. Sumados, PP y Vox superan con holgura los 176 asientos, abriendo la puerta al regreso de una fuerza ultraconservadora al gobierno nacional por primera vez desde 1975.',
          '## Moderación institucional, renuncia en el PSOE y foco del mercado',
          'Ante consignas de parte de la militancia contra Sánchez, Feijóo intervino de inmediato para exigir moderación y prometer una gestión firme sin revanchismo. Sánchez reconoció la derrota el domingo por la noche y este lunes (30) renunció a la secretaría general del PSOE y a su acta parlamentaria. Los inversores siguen de cerca la revisión tributaria y fiscal en Madrid, la sintonía con Bruselas sobre reglas presupuestarias y las implicaciones comerciales para la relación Unión Europea–Mercosur.',
        ],
      },
    },
  },
  {
    id: 'luiz-trabuco-novo-ministro-fazenda-lula-4-2026',
    isoDate: '2026-11-26',
    imageUrl: '/assets/aistudio/image_e784f533.png',
    translations: {
      pt: {
        tag: 'Política Econômica & Câmbio',
        title: 'Quem é Luiz Trabuco? Conheça o novo ministro da Fazenda de Lula 4',
        summary:
          'Presidente do Conselho do Bradesco aceitou o convite após reuniões em Brasília (23 e 26 de novembro); sinalização de perfil técnico e pró-mercado aliviou o dólar após superar R$ 6,00 e impulsionou a Bolsa.',
        dateAuthor: '26/11/2026 • Redação DinhEuro',
        source:
          'Apuração CNN Brasil e registros institucionais (Bradesco, CNF, Febraban, MBC e Conselhão)',
        readingTime: '4 min',
        keywords: [
          'luiz trabuco ministro da fazenda',
          'lula 4 equipe economica bradesco',
          'dolar abaixo de 6 reais bolsa',
          'movimento brasil competitivo mbc',
          'previsibilidade fiscal politica economica',
        ],
        imageAlt:
          'Luiz Carlos Trabuco Cappi, presidente do Conselho de Administração do Bradesco e novo ministro da Fazenda',
        fullContent: [
          'O presidente Luiz Inácio Lula da Silva definiu o comando da equipe econômica para o seu próximo mandato: Luiz Carlos Trabuco Cappi, atual presidente do Conselho de Administração do Bradesco, aceitou o convite para assumir o Ministério da Fazenda. Segundo apuração divulgada pela CNN Brasil, a confirmação consolida uma aproximação estratégica entre o Palácio do Planalto e o setor financeiro em um momento decisivo para a economia nacional.',
          'As tratativas ganharam tração após uma reunião fora da agenda oficial em Brasília, realizada na segunda-feira (23 de novembro), culminando em um novo encontro nesta quinta-feira (26). A sinalização de um nome com perfil técnico e pró-mercado teve recepção imediata: após o dólar comercial superar R$ 6,00 em dias de forte volatilidade, o câmbio recuou e a Bolsa de Valores engatou sequência de altas diante da expectativa de maior previsibilidade fiscal.',
          '## Trajetória no setor financeiro e liderança institucional',
          'Nascido em Marília (SP) em 6 de outubro de 1951 e formado em Filosofia pela USP, Trabuco iniciou no Bradesco aos 17 anos como escriturário em 1969, liderou a Bradesco Seguros, assumiu a presidência executiva do banco (2009–2018) — conduzindo a aquisição do HSBC Brasil em 2015 — e passou a presidir o Conselho de Administração. Também presidiu a CNF e o conselho diretor da Febraban até o início deste ano, assumindo em novembro de 2026 o Conselho Superior do Movimento Brasil Competitivo (MBC).',
          '## Visão econômica e diálogo com o Planalto',
          'Defensor da redução do custo de capital para destravar investimentos produtivos e o consumo das famílias, o futuro ministro classificou o pacote fiscal como "um bom começo" e projetou 2027 como "um ano para ser conquistado" com renovação da confiança. Membro do Conselhão desde maio de 2023 e com diálogo com Lula desde o segundo mandato, Trabuco deixa o conselho empresarial para assumir a principal cadeira da política econômica brasileira.',
        ],
      },
      en: {
        tag: 'Economic Policy & FX',
        title: 'Who Is Luiz Trabuco? Meet the Incoming Finance Minister for Lula’s Fourth Term',
        summary:
          'Bradesco’s board chair accepted the Finance Ministry role following meetings in Brasília (Nov 23 and 26); the pro-market technical signal pulled USD/BRL back after topping R$ 6.00 and lifted Brazilian equities.',
        dateAuthor: 'Nov 26, 2026 • DinhEuro Editorial',
        source:
          'Reporting by CNN Brasil and institutional records (Bradesco, CNF, Febraban, MBC, and Conselhão)',
        readingTime: '4 min read',
        keywords: [
          'luiz trabuco brazil finance minister',
          'lula fourth term economic team',
          'usd brl 6 reais b3 rally',
          'bradesco chairman finance ministry',
          'brazil fiscal predictability',
        ],
        imageAlt:
          'Luiz Carlos Trabuco Cappi, Chairman of Bradesco and Brazil’s incoming Minister of Finance',
        fullContent: [
          'President Luiz Inácio Lula da Silva has chosen the leader of his economic team for the next term: Luiz Carlos Trabuco Cappi, current chairman of Bradesco’s Board of Directors, has accepted the invitation to serve as Finance Minister. According to reporting by CNN Brasil, the decision cements a strategic bridge between the Planalto Palace and Brazil’s financial sector at a pivotal moment for the economy.',
          'Talks accelerated after an off-schedule meeting in Brasília on Monday (Nov 23) and concluded with a follow-up session on Thursday (Nov 26). Markets responded immediately to the technical, market-friendly appointment: after commercial USD/BRL briefly broke above R$ 6.00 amid intense volatility, the currency retreated and Brazilian equities rallied on expectations of greater fiscal predictability.',
          '## Five decades at Bradesco and institutional leadership',
          'Born in Marília (São Paulo) on October 6, 1951 and holding a Philosophy degree from USP, Trabuco joined Bradesco in 1969 at age 17 as a bank clerk, rose through marketing and Bradesco Seguros, served as CEO (2009–2018)—overseeing the 2015 acquisition of HSBC’s Brazilian operations—and became board chairman. He previously chaired CNF and Febraban’s board until early this year, and in November 2026 became chairman of the Movimento Brasil Competitivo (MBC).',
          '## Economic outlook and long-standing dialogue with Lula',
          'Stressing that Brazil’s high cost of capital constrains both household consumption and corporate investment, Trabuco called the recent fiscal package “a good start” and projected 2027 as “a year to be won” through renewed business confidence. A member of the Economic and Social Development Council (Conselhão) since May 2023 with ties to Lula dating back to his second term, he now steps into Brazil’s top economic policymaking post.',
        ],
      },
      es: {
        tag: 'Política Económica y Divisas',
        title: '¿Quién es Luiz Trabuco? Conoce al nuevo ministro de Hacienda de Lula 4',
        summary:
          'El presidente del Consejo de Bradesco aceptó el cargo tras reuniones en Brasilia (23 y 26 de noviembre); la señal técnica y promercado hizo retroceder al dólar tras superar R$ 6,00 e impulsó la Bolsa.',
        dateAuthor: '26/11/2026 • Redacción DinhEuro',
        source:
          'Información de CNN Brasil y registros institucionales (Bradesco, CNF, Febraban, MBC y Conselhão)',
        readingTime: '4 min',
        keywords: [
          'luiz trabuco ministro hacienda brasil',
          'lula cuarto mandato equipo economico',
          'dolar 6 reales bolsa b3',
          'bradesco presidencia hacienda',
          'previsibilidad fiscal brasil',
        ],
        imageAlt:
          'Luiz Carlos Trabuco Cappi, presidente del Consejo de Administración de Bradesco y próximo ministro de Hacienda de Brasil',
        fullContent: [
          'El presidente Luiz Inácio Lula da Silva definió la conducción del equipo económico para su próximo mandato: Luiz Carlos Trabuco Cappi, actual presidente del Consejo de Administración de Bradesco, aceptó la invitación para asumir el Ministerio de Hacienda. Según informó CNN Brasil, la designación consolida un acercamiento estratégico entre el Palacio del Planalto y el sector financiero en un momento decisivo para la economía.',
          'Las conversaciones cobraron fuerza tras una reunión fuera de agenda oficial en Brasilia el lunes (23 de noviembre) y culminaron con un nuevo encuentro este jueves (26). La recepción de los mercados ante un perfil técnico y promercado fue inmediata: tras días de fuerte volatilidad con el dólar comercial superando la barrera de R$ 6,00, el tipo de cambio retrocedió y la Bolsa encadenó subidas ante la expectativa de mayor previsibilidad fiscal.',
          '## Trayectoria en Bradesco y liderazgo institucional',
          'Nacido en Marília (São Paulo) el 6 de octubre de 1951 y graduado en Filosofía por la USP, Trabuco ingresó a Bradesco en 1969 a los 17 años como auxiliar, dirigió Bradesco Seguros, ejerció la presidencia ejecutiva del banco (2009–2018) —liderando la compra de HSBC Brasil en 2015— y pasó a presidir el Consejo de Administración. También encabezó la CNF y el consejo directivo de Febraban hasta inicios de este año, y en noviembre de 2026 asumió la presidencia del Consejo Superior del Movimiento Brasil Competitivo (MBC).',
          '## Visión económica y diálogo histórico con el Planalto',
          'Crítico del elevado costo de capital como cuello de botella para el crecimiento productivo y el consumo familiar, el futuro ministro calificó el paquete fiscal como «un buen comienzo» y proyectó 2027 como «un año por conquistar» mediante la renovación de la confianza empresarial. Miembro del Conselhão desde mayo de 2023 y con diálogo con Lula desde su segundo mandato, asume ahora la principal cartera económica de Brasil.',
        ],
      },
    },
  },
  {
    id: 'politica-fiscal-monetaria-brasil-equilibrio-credito-2026',
    isoDate: '2026-11-26',
    imageUrl: '/assets/aistudio/image_3adf5ec5.png',
    translations: {
      pt: {
        tag: 'Política Fiscal & Monetária',
        title:
          'Política fiscal e monetária no Brasil: o equilíbrio entre ancoragem das expectativas e custo do crédito',
        summary:
          'A recalibração das expectativas sobre as taxas de juros nas principais economias desenvolvidas e o comportamento dos títulos soberanos continuam ditando o apetite global ao risco e os fluxos para mercados emergentes.',
        dateAuthor: '26/11/2026 • Redação DinhEuro',
        source:
          'Referências institucionais: Banco Central do Brasil (Copom), Tesouro Nacional e curva de juros futuros DI',
        readingTime: '4 min',
        keywords: [
          'politica fiscal e monetaria brasil',
          'curva de juros futuros custo credito',
          'ancoragem expectativas selic',
          'mercados globais titulos soberanos',
          'apetite ao risco emergentes',
        ],
        imageAlt:
          'Balança dourada em equilíbrio sobre mesa institucional com documentos financeiros, simbolizando a sintonia entre política fiscal e política monetária no Brasil',
        fullContent: [
          'A condução da política fiscal e a trajetória da taxa básica de juros seguem como os principais vetores de formação de preços na curva de juros doméstica e na tomada de decisão de famílias e empresas. No Brasil, a leitura macroeconômica passa diariamente pela interação entre a disciplina fiscal e a política monetária conduzida pelo Banco Central. A forma como o mercado percebe a trajetória da dívida pública, a execução orçamentária e o cumprimento de metas fiscais influencia diretamente a inclinação da curva de juros futuros — um termômetro central para o custo do crédito, para o desconto de fluxos de caixa empresariais e para a atratividade da renda fixa local.',
          'Quando há maior previsibilidade na gestão das contas públicas e coerência na comunicação econômica, diminui o prêmio de risco exigido pelos investidores, abrindo espaço para uma leitura mais construtiva sobre inflação e juros no horizonte relevante. Por outro lado, dúvidas sobre sustentabilidade fiscal ou pressões em componentes de preços tendem a manter a curva pressionada e a exigir maior seletividade na carteira.',
          '## O que observar e impacto prático',
          'O que observar: comunicação oficial sobre metas fiscais, dinâmica da inflação de serviços e expectativas e precificação na curva de juros futuros. Impacto prático: custo de capital das empresas, retorno real na renda fixa e sensibilidade de ações domésticas aos juros.',
          '## Mercados globais: juros centrais, rendimentos de títulos soberanos e apetite ao risco',
          'A recalibração das expectativas sobre as taxas de juros nas principais economias desenvolvidas e o comportamento dos títulos soberanos continuam ditando o apetite global ao risco e os fluxos para mercados emergentes.',
        ],
      },
      en: {
        tag: 'Fiscal & Monetary Policy',
        title:
          'Fiscal and Monetary Policy in Brazil: Balancing Anchored Expectations and Credit Costs',
        summary:
          'The recalibration of interest-rate expectations across major developed economies and sovereign bond yield dynamics continue to dictate global risk appetite and capital flows into emerging markets.',
        dateAuthor: 'Nov 26, 2026 • DinhEuro Editorial',
        source:
          'Institutional references: Central Bank of Brazil (Copom), National Treasury, and domestic DI yield curve',
        readingTime: '4 min read',
        keywords: [
          'brazil fiscal and monetary policy',
          'yield curve cost of credit',
          'anchored inflation expectations selic',
          'global sovereign yields risk appetite',
          'emerging market capital flows',
        ],
        imageAlt:
          'Balanced brass scale resting on an institutional council table with financial documents, symbolizing the equilibrium between fiscal and monetary policy in Brazil',
        fullContent: [
          'Fiscal policy execution and the trajectory of the benchmark interest rate remain the primary drivers of price formation along Brazil’s domestic yield curve and decision-making for households and corporations. Daily macroeconomic pricing hinges on the interplay between fiscal discipline and monetary policy conducted by the Central Bank, shaping credit costs, corporate cash-flow discounting, and local fixed-income attractiveness.',
          'Greater predictability in public accounts and coherent economic communication compress the risk premium demanded by investors, opening room for a more constructive outlook on inflation and interest rates over the relevant horizon. Conversely, doubts over fiscal sustainability or price pressures keep the yield curve elevated and require greater portfolio selectivity.',
          '## What to watch & practical impact',
          'What to watch: official communication on fiscal targets, services inflation dynamics, and forward yield-curve expectations and pricing. Practical impact: corporate cost of capital, real fixed-income returns, and sensitivity of domestic equities to interest rates.',
          '## Global markets: core rates, sovereign yields, and risk appetite',
          'The recalibration of interest-rate expectations across major developed economies and sovereign bond yield dynamics continue to dictate global risk appetite and capital flows into emerging markets.',
        ],
      },
      es: {
        tag: 'Política Fiscal y Monetaria',
        title:
          'Política fiscal y monetaria en Brasil: el equilibrio entre anclaje de expectativas y costo del crédito',
        summary:
          'La recalibración de expectativas sobre tasas de interés en las principales economías desarrolladas y el comportamiento de los bonos soberanos siguen dictando el apetito global por riesgo y los flujos hacia mercados emergentes.',
        dateAuthor: '26/11/2026 • Redacción DinhEuro',
        source:
          'Referencias institucionales: Banco Central de Brasil (Copom), Tesoro Nacional y curva de tasas futuras DI',
        readingTime: '4 min',
        keywords: [
          'politica fiscal y monetaria brasil',
          'curva de tasas costo del credito',
          'anclaje expectativas selic',
          'mercados globales bonos soberanos',
          'apetito por riesgo emergentes',
        ],
        imageAlt:
          'Balanza dorada equilibrada sobre una mesa institucional con documentos financieros, simbolizando el balance entre política fiscal y monetaria en Brasil',
        fullContent: [
          'La conducción de la política fiscal y la trayectoria de la tasa básica siguen siendo los principales vectores en la formación de precios de la curva de tasas doméstica y en las decisiones de familias y empresas. En Brasil, la lectura macroeconómica pasa diariamente por la interacción entre disciplina fiscal y política monetaria del Banco Central, influyendo en el costo del crédito, el descuento de flujos empresariales y el atractivo de la renta fija local.',
          'Cuando existe mayor previsibilidad en las cuentas públicas y coherencia en la comunicación económica, se reduce la prima de riesgo exigida por los inversores, abriendo espacio para una lectura más constructiva sobre inflación y tasas. Por el contrario, dudas sobre sostenibilidad fiscal o presiones de precios mantienen la curva tensionada y exigen mayor selectividad.',
          '## Qué observar e impacto práctico',
          'Qué observar: comunicación oficial sobre metas fiscales, dinámica de la inflación de servicios y expectativas y precios en la curva de tasas futuras. Impacto práctico: costo de capital empresarial, retorno real en renta fija y sensibilidad de las acciones domésticas a las tasas.',
          '## Mercados globales: tasas centrales, bonos soberanos y apetito por riesgo',
          'La recalibración de expectativas sobre tasas de interés en las principales economías desarrolladas y el comportamiento de los bonos soberanos siguen dictando el apetito global por riesgo y los flujos hacia mercados emergentes.',
        ],
      },
    },
  },
  {
    id: 'eua-tarifas-embraer-acucar-secao-301-2026',
    isoDate: '2026-11-25',
    imageUrl: '/assets/aistudio/image_100b355f.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & Tarifas',
        title:
          'E.U.A. Anunciam Novas Tarifas Sobre Embraer e Açúcar Brasileiro; Tensão Comercial Aumenta',
        summary:
          'Síntese DinhEuro: O USTR propôs tarifa de 10% sobre aeronaves prontas e restrições a cotas de açúcar bruto e orgânico via Seção 301, ampliando a volatilidade em Embraer (EMBR3) e no câmbio após bloqueio de painel na OMC.',
        dateAuthor: '25/11/2026 • São Paulo/Washington • Redação DinhEuro',
        source:
          'Referências institucionais: USTR (Seção 301), Organização Mundial do Comércio (OMC) e balança comercial Brasil–EUA',
        readingTime: '4 min',
        keywords: [
          'tarifas eua embraer embr3',
          'acucar brasileiro cotas ustr',
          'secao 301 lei de comercio 1974',
          'omc brasil estados unidos tarifas',
          'tensao comercial brasil eua pix',
        ],
        imageAlt:
          'Gráficos de impacto tarifário sobre Embraer (EMBR3) e açúcar bruto brasileiro diante da investigação da Seção 301 entre Estados Unidos e Brasil',
        fullContent: [
          'Síntese DinhEuro (São Paulo/Washington • 25/11/2026 às 11:21): o Escritório do Representante Comercial dos Estados Unidos (USTR) formalizou nesta quarta-feira (25) uma proposta de novas tarifas sobre importações brasileiras com base na Seção 301 da Lei de Comércio de 1974, incluindo alíquota de 10% sobre aeronaves prontas e alterações nas cotas para açúcar bruto e orgânico fora da cota estabelecida.',
          '## Impacto direto em Embraer (EMBR3) e setor sucroenergético',
          'Atualmente isentas, as aeronaves prontas figuram como o quarto maior item das exportações brasileiras aos EUA, colocando pressão competitiva e logística imediata sobre a Embraer (EMBR3) na B3. No agronegócio, a proposta para o açúcar busca impedir o ingresso via terceiros países e adiciona prêmio de risco às usinas exportadoras.',
          '## OMC, Seção 301 e leitura de risco cambial',
          'A escalada ocorre após os EUA bloquearem na terça-feira (24) o pedido brasileiro de painel na OMC contra as tarifas de 25% aplicadas em julho, em meio a acusações da Casa Branca envolvendo desde desmatamento até o sistema Pix. Com o Brasil também avaliando medidas retaliatórias, mesas de câmbio monitoram o impacto sobre o saldo bilateral e a taxa USD/BRL.',
        ],
      },
      en: {
        tag: 'Foreign Trade & Tariffs',
        title:
          'U.S. Announces New Tariffs on Embraer and Brazilian Sugar as Trade Tensions Escalate',
        summary:
          'DinhEuro Synthesis: The USTR proposed a 10% tariff on finished aircraft and tighter out-of-quota sugar rules under Section 301, heightening volatility in Embraer (EMBR3) shares and USD/BRL after Washington blocked a WTO panel.',
        dateAuthor: 'Nov 25, 2026 • São Paulo/Washington • DinhEuro Editorial',
        source:
          'Institutional references: USTR (Section 301), World Trade Organization (WTO), and Brazil–U.S. Trade Desk',
        readingTime: '4 min read',
        keywords: [
          'us tariffs embraer embr3',
          'brazilian sugar quotas ustr',
          'section 301 trade act 1974',
          'wto brazil us trade dispute',
          'brazil us tariffs pix',
        ],
        imageAlt:
          'Market impact charts for Embraer (EMBR3) and raw Brazilian sugar amid the U.S.–Brazil Section 301 tariff investigation',
        fullContent: [
          'DinhEuro Synthesis (São Paulo/Washington • Nov 25, 2026, 11:21): the Office of the United States Trade Representative (USTR) formalized a proposal on Wednesday (25) to impose new tariffs on Brazilian imports under Section 301 of the Trade Act of 1974, including a 10% duty on finished aircraft and stricter quota rules for raw and organic sugar.',
          '## Direct pressure on Embraer (EMBR3) and sugar exporters',
          'Currently duty-free, finished aircraft are Brazil’s fourth-largest export item to the United States, exposing B3-listed Embraer (EMBR3) to fresh competitive and logistical headwinds. In agribusiness, tighter out-of-quota sugar duties aim to prevent third-country transshipment.',
          '## WTO friction and FX spillover',
          'The move follows Tuesday’s U.S. block of Brazil’s WTO dispute panel request over July’s 25% tariffs, amid White House allegations ranging from deforestation to Brazil’s Pix instant payment system. With Brasília considering retaliatory Section 301 steps, FX desks are tracking potential pressure on bilateral export flows and USD/BRL.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y Aranceles',
        title:
          'EE. UU. Anuncia Nuevos Aranceles Sobre Embraer y Azúcar Brasileño; Crece la Tensión Comercial',
        summary:
          'Síntesis DinhEuro: La USTR propuso un arancel del 10% a aeronaves terminadas y cambios de cuotas para el azúcar bajo la Sección 301, elevando la volatilidad en Embraer (EMBR3) y el tipo de cambio tras el bloqueo en la OMC.',
        dateAuthor: '25/11/2026 • São Paulo/Washington • Redacción DinhEuro',
        source:
          'Referencias institucionales: USTR (Sección 301), Organización Mundial del Comercio (OMC) y balanza Brasil–EE. UU.',
        readingTime: '4 min',
        keywords: [
          'aranceles eeuu embraer embr3',
          'azucar brasileno cuotas ustr',
          'seccion 301 ley comercio 1974',
          'omc brasil estados unidos disputa',
          'tension comercial brasil eeuu pix',
        ],
        imageAlt:
          'Gráficos de impacto arancelario sobre Embraer (EMBR3) y azúcar crudo brasileño ante la investigación de la Sección 301 entre EE. UU. y Brasil',
        fullContent: [
          'Síntesis DinhEuro (São Paulo/Washington • 25/11/2026 a las 11:21): la Oficina del Representante Comercial de Estados Unidos (USTR) formalizó este miércoles (25) una propuesta de nuevos aranceles contra importaciones brasileñas bajo la Sección 301 de la Ley de Comercio de 1974, incluida una tasa del 10% sobre aeronaves terminadas y ajustes de cuotas para azúcar crudo y orgánico.',
          '## Impacto en Embraer (EMBR3) y el sector sucroenergético',
          'Actualmente exentas, las aeronaves constituyen el cuarto mayor rubro exportador de Brasil hacia EE. UU., sumando presión competitiva sobre Embraer (EMBR3) en la B3. En el agronegocio, el ajuste al azúcar fuera de cuota busca evitar triangulaciones mediante terceros países.',
          '## Fricción en la OMC y lectura cambiaria',
          'La medida llega tras el bloqueo estadounidense del martes (24) al pedido brasileño de panel en la OMC por los aranceles del 25% de julio, en medio de críticas de la Casa Blanca que abarcan desde deforestación hasta el sistema Pix. Con posibles represalias en evaluación por Brasilia, las mesas cambiarias vigilan el efecto sobre el saldo externo y USD/BRL.',
        ],
      },
    },
  },
  {
    id: 'pacote-fiscal-camara-dolar-divida-2026',
    isoDate: '2026-11-25',
    imageUrl: '/assets/aistudio/image_459c4fc4.png',
    translations: {
      pt: {
        tag: 'Política Fiscal & Câmbio',
        title:
          'Pacote Fiscal na Câmara e a Montanha-Russa do Dólar: Por que o Câmbio Reverteu Parte da Queda',
        summary:
          'Após a aprovação do ajuste fiscal por 353 votos a 128, o dólar recuou até R$ 5,80 pela manhã, fechou a R$ 5,91 e o Ibovespa virou para o negativo. Entenda o impacto real do alívio de até R$ 56 bilhões frente à conta de R$ 1,2 trilhão em juros.',
        dateAuthor: '25/11/2026 • Redação DinhEuro',
        source:
          'Referências institucionais: Câmara dos Deputados, Tesouro Nacional, IFI/Senado e Boletim Prisma Fiscal',
        readingTime: '4 min',
        keywords: [
          'pacote fiscal camara 353 votos',
          'dolar 5 91 ibovespa hoje',
          'divida bruta pib tesouro nacional',
          'pec despesas obrigatorias 2027',
          'conta de juros 1 2 trilhao',
        ],
        imageAlt:
          'Plenário da Câmara dos Deputados em Brasília durante sessão de votação do pacote de ajuste fiscal com painel eletrônico exibindo apuração',
        fullContent: [
          'Síntese DinhEuro sobre a sessão legislativa e a reação dos mercados: a aprovação do pacote de ajuste fiscal na Câmara dos Deputados por 353 votos a 128 — mantendo integralmente o texto vindo do Senado — provocou forte alívio inicial na abertura do pregão de terça-feira (24), levando o dólar comercial para perto de R$ 5,80 pela manhã e impulsionando o Ibovespa em mais de 1%.',
          '## Por que o dólar devolveu parte da queda e o Ibovespa virou',
          'Ao longo da tarde, porém, mesas institucionais recalcularam o alcance estrutural do projeto. Com impacto estimado em até R$ 56 bilhões para 2027 — menos de 0,5% do PIB — e forte peso em receitas e revisão de renúncias, enquanto cerca de 92% do Orçamento segue engessado em gastos obrigatórios, o dólar devolveu parte do recuo e fechou a R$ 5,91 (-0,3%), ao passo que o Ibovespa perdeu tração e encerrou no negativo pressionado por Vale e Petrobras.',
          '## PEC dos gastos obrigatórios e peso da conta de juros',
          'Os agentes financeiros passaram a condicionar uma melhora sustentável da curva de juros e do câmbio ao avanço da próxima etapa em Brasília — uma PEC voltada a despesas obrigatórias com economia adicional estimada em R$ 20 bilhões para 2027 —, às indicações técnicas para o Banco Central e à trajetória da dívida bruta (82,9% do PIB, ou R$ 11,1 trilhões), pressionada por uma conta de juros de R$ 1,2 trilhão em doze meses.',
        ],
      },
      en: {
        tag: 'Fiscal Policy & FX',
        title:
          'Fiscal Package in Brazil’s Lower House and the Dollar Rollercoaster: Why FX Reversed Part of Its Drop',
        summary:
          'DinhEuro Synthesis: Following a 353–128 vote passing the fiscal bill, the U.S. dollar fell toward R$ 5.80 in the morning before rebounding to close at R$ 5.91 as the Ibovespa turned negative. See how up to R$ 56 billion in 2027 savings compares with a R$ 1.2 trillion interest bill.',
        dateAuthor: 'Nov 25, 2026 • DinhEuro Editorial',
        source:
          'Institutional references: Chamber of Deputies, National Treasury, Senate IFI, and Prisma Fiscal Survey',
        readingTime: '4 min read',
        keywords: [
          'brazil fiscal package chamber vote',
          'usd brl 5 91 ibovespa reversal',
          'brazil gross debt gdp treasury',
          'mandatory spending pec 2027',
          'brazil debt interest cost',
        ],
        imageAlt:
          'Chamber of Deputies plenary floor in Brasília during the fiscal package vote with the electronic tally board displayed',
        fullContent: [
          'DinhEuro synthesis of the legislative vote and market reaction: after Brazil’s Chamber of Deputies passed the fiscal adjustment package by 353 votes to 128—preserving the Senate text unchanged—Tuesday’s session (24) opened with sharp risk relief, pushing USD/BRL down toward R$ 5.80 in morning trading while lifting the Ibovespa over 1%.',
          '## Why USD/BRL trimmed losses and the Ibovespa turned negative',
          'During afternoon trading, institutional desks reassessed the structural reach of the bill. With 2027 fiscal relief estimated at up to R$ 56 billion—under 0.5% of GDP—and relying heavily on revenue measures while roughly 92% of federal spending remains mandatory, the U.S. dollar pared intraday losses to close at R$ 5.91 (-0.3%) and the Ibovespa reversed into the red amid declines in Vale and Petrobras.',
          '## Mandatory-spending PEC and the R$ 1.2 trillion interest burden',
          'Investors now tie durable curve and currency compression to a follow-up constitutional amendment targeting mandatory outlays (estimated at R$ 20 billion for 2027), technical Central Bank board nominations, and gross public debt dynamics (82.9% of GDP, or R$ 11.1 trillion) weighed down by R$ 1.2 trillion in 12-month debt-service costs.',
        ],
      },
      es: {
        tag: 'Política Fiscal y Divisas',
        title:
          'Paquete Fiscal en Diputados y la Montaña Rusa del Dólar: Por qué el Tipo de Cambio Revirtió Parte de la Caída',
        summary:
          'Síntesis DinhEuro: Tras aprobarse el ajuste por 353 votos contra 128, el dólar retrocedió hasta R$ 5,80 por la mañana, cerró en R$ 5,91 y el Ibovespa pasó a terreno negativo. Claves del alivio de hasta R$ 56 mil millones frente a R$ 1,2 billones en intereses.',
        dateAuthor: '25/11/2026 • Redacción DinhEuro',
        source:
          'Referencias institucionales: Cámara de Diputados, Tesoro Nacional, IFI/Senado y Boletín Prisma Fiscal',
        readingTime: '4 min',
        keywords: [
          'paquete fiscal diputados brasil',
          'dolar 5 91 ibovespa cierre',
          'deuda bruta pib tesoro nacional',
          'pec gastos obligatorios 2027',
          'costo intereses deuda brasil',
        ],
        imageAlt:
          'Plenario de la Cámara de Diputados en Brasilia durante la votación del paquete fiscal con el tablero electrónico de resultados',
        fullContent: [
          'Síntesis de DinhEuro sobre la votación parlamentaria y el ajuste de mercado: la aprobación del paquete fiscal en la Cámara de Diputados por 353 votos a 128 —manteniendo íntegro el texto del Senado— generó un alivio inicial en la apertura del martes (24), llevando al dólar cerca de R$ 5,80 por la mañana y al Ibovespa a subir más de 1%.',
          '## Por qué el dólar moderó la baja y el Ibovespa retrocedió',
          'Por la tarde, los operadores recalibraron el alcance estructural de las medidas. Con un alivio estimado en hasta R$ 56 mil millones para 2027 —menos de 0,5% del PIB— apoyado principalmente en recaudación y revisión de beneficios fiscales mientras el 92% del presupuesto es obligatorio, el dólar cerró en R$ 5,91 (-0,3%) y el Ibovespa terminó en negativo presionado por Vale y Petrobras.',
          '## Próxima PEC de gastos obligatorios y el peso de los intereses',
          'El mercado condiciona una caída sostenida del dólar y las tasas futuras al avance de una nueva PEC sobre gastos obligatorios (estimada en R$ 20 mil millones para 2027), a designaciones técnicas en el Banco Central y al control de la deuda bruta (82,9% del PIB o R$ 11,1 billones) ante un costo financiero anual de R$ 1,2 billones.',
        ],
      },
    },
  },
  {
    id: 'nvidia-retorno-jensen-huang-ceo-2026',
    isoDate: '2026-11-23',
    imageUrl: '/assets/aistudio/image_41c94597.png',
    translations: {
      pt: {
        tag: 'Empresas & Wall St',
        title: 'Nvidia anuncia retorno de Jensen Huang ao cargo de CEO',
        summary:
          'Síntese DinhEuro: A reintegração unânime do cofundador reverte parte do prêmio de incerteza em semicondutores, impulsionando a ação em quase 29% (US$ 161,24) e influenciando o apetite por risco na Nasdaq e no dólar global.',
        dateAuthor: '23/11/2026 • Redação DinhEuro',
        source: 'Referência jornalística: CNN Brasil • São Paulo (Vitória Gomez)',
        readingTime: '3 min',
        keywords: [
          'nvidia retorno jensen huang ceo',
          'jensen huang nvda ações alta',
          'conselho nvidia colette kress',
          'semicondutores nasdaq dolar',
          'governanca controle exportacoes eua',
        ],
        imageAlt:
          'Jensen Huang, cofundador e CEO da Nvidia, durante apresentação sobre semicondutores e inteligência artificial',
        fullContent: [
          'Análise da Redação DinhEuro a partir de informações divulgadas pela CNN Brasil (São Paulo): a decisão unânime do Conselho de Administração da Nvidia de reintegrar o cofundador Jensen Huang à presidência executiva e ao conselho, sucedendo o período interino da CFO Colette Kress, encerra um vácuo de liderança que vinha pressionando o setor global de tecnologia desde a renúncia de 12 de novembro.',
          '## Governança corporativa e leitura de risco regulatório',
          'Sob a ótica de governança, o mercado precificou positivamente a criação de dois comitês independentes: um dedicado a apurar as alegações envolvendo executiva da Megaspeed (Singapura) e outro focado exclusivamente em Segurança Nacional e Controle de Exportações. Embora a administração descarte riscos imediatos à segurança nacional, a continuidade das apurações sobre conformidade exportadora nos EUA — reforçada por declarações do presidente Donald Trump — mantém o tema geopolítico no radar dos investidores.',
          '## Impacto em Wall Street, Nasdaq e câmbio',
          'A reação imediata em Nova York, com salto superior a 30% no pré-mercado e alta de quase 29% perto de US$ 161,24 no intradia, ajuda a recompor múltiplos da cadeia de inteligência artificial e semicondutores no S&P 500 e na Nasdaq. Quando ativos líderes de tecnologia recuperam liquidez compradora, o apetite por risco global tende a se fortalecer, aliviando parte da demanda defensiva por dólar e favorecendo fluxos para bolsas emergentes como a B3.',
        ],
      },
      en: {
        tag: 'Companies & Wall St',
        title: 'Nvidia announces Jensen Huang’s return as CEO',
        summary:
          'DinhEuro Synthesis: The Board’s unanimous reinstatement of Nvidia’s co-founder strips out part of the semiconductor governance risk premium, lifting shares nearly 29% to US$ 161.24 and supporting broader Nasdaq risk appetite.',
        dateAuthor: 'Nov 23, 2026 • DinhEuro Editorial',
        source: 'Journalistic reference: CNN Brasil • São Paulo (Vitória Gomez)',
        readingTime: '3 min read',
        keywords: [
          'nvidia jensen huang returns ceo',
          'nvda stock surges 29 percent',
          'nvidia board harvey jones colette kress',
          'semiconductors nasdaq risk appetite',
          'us export controls governance',
        ],
        imageAlt:
          'Jensen Huang, co-founder and CEO of Nvidia, speaking during a semiconductor and artificial intelligence presentation',
        fullContent: [
          'DinhEuro Editorial synthesis based on reporting by CNN Brasil (São Paulo): the unanimous decision by Nvidia’s Board of Directors to reinstate co-founder Jensen Huang as president, CEO, and director—following CFO Colette Kress’s interim tenure—resolves the leadership uncertainty that had weighed on global technology valuations since his November 12 resignation.',
          '## Corporate governance and export-compliance oversight',
          'Institutional investors focused closely on the Board’s creation of two independent committees: one continuing the inquiry tied to an executive at Singapore-based Megaspeed and a dedicated National Security and Export Control Committee. While directors stated Huang’s return poses no national security risk, remarks from President Donald Trump urging ongoing scrutiny of U.S. export controls keep regulatory oversight central to semiconductor risk pricing.',
          '## Market impact across Wall Street and emerging FX',
          'With shares jumping over 30% in pre-market trading and holding near +29% around US$ 161.24 intraday, Nvidia’s rebound restores valuation support across AI infrastructure suppliers on the S&P 500 and Nasdaq. Stronger mega-cap tech momentum typically lowers safe-haven dollar demand and improves cross-border flows into risk assets, including B3 equities.',
        ],
      },
      es: {
        tag: 'Empresas y Wall St',
        title: 'Nvidia anuncia el regreso de Jensen Huang al cargo de CEO',
        summary:
          'Síntesis DinhEuro: La reincorporación unánime del cofundador reduce la prima de incertidumbre en semiconductores, impulsando la acción casi un 29% hasta US$ 161,24 y favoreciendo el apetito por riesgo en el Nasdaq.',
        dateAuthor: '23/11/2026 • Redacción DinhEuro',
        source: 'Referencia periodística: CNN Brasil • São Paulo (Vitória Gomez)',
        readingTime: '3 min',
        keywords: [
          'nvidia regreso jensen huang ceo',
          'acciones nvidia nvda alza',
          'consejo nvidia colette kress',
          'semiconductores nasdaq dolar',
          'controles exportacion eeuu',
        ],
        imageAlt:
          'Jensen Huang, cofundador y CEO de Nvidia, durante una presentación sobre semiconductores e inteligencia artificial',
        fullContent: [
          'Análisis de la Redacción DinhEuro a partir de información publicada por CNN Brasil (São Paulo): la decisión unánime del Consejo de Administración de Nvidia de reincorporar a Jensen Huang como CEO y consejero —tras el interinato de la CFO Colette Kress— cierra la incertidumbre de liderazgo abierta tras su renuncia del 12 de noviembre.',
          '## Gobernanza y vigilancia sobre controles de exportación',
          'Para los inversores institucionales resultó clave la creación de dos comités independientes: uno para proseguir la investigación vinculada a una ejecutiva de Megaspeed (Singapur) y un Comité de Seguridad Nacional y Control de Exportaciones. Pese a descartar riesgos inmediatos, los pedidos de Donald Trump para mantener la vigilancia sobre exportaciones tecnológicas sostienen el factor regulatorio en el radar.',
          '## Impacto en Wall Street y monedas emergentes',
          'El repunte superior al 30% previo a la apertura y cercano al 29% intradiario (US$ 161,24) recompone el ánimo en toda la cadena de IA del Nasdaq y el S&P 500. Un mayor apetito por riesgo en Wall Street suele moderar la demanda defensiva de dólar y aliviar presiones sobre divisas y bolsas emergentes como la B3.',
        ],
      },
    },
  },
  {
    id: 'cop31-fracasso-antalia-cinco-fatores-2026',
    isoDate: '2026-11-23',
    imageUrl: '/assets/aistudio/image_71c949d8.png',
    translations: {
      pt: {
        tag: 'Geopolítica, Energia & Clima',
        title: 'Entenda as cinco razões que levaram ao fracasso da COP31',
        summary:
          'Síntese DinhEuro: O encerramento sem acordo em Antália expõe o choque entre transição energética, crise de oferta de petróleo no Estreito de Ormuz e o pacto de derivados em Shenzhen — vetor direto de volatilidade para energia, inflação e exportações sustentáveis.',
        dateAuthor: '23/11/2026 • Por Américo Martins',
        source: 'Referência autoral: Américo Martins • Especialista em jornalismo internacional, ex-diretor da BBC de Londres e VP de Conteúdo da CNN',
        readingTime: '4 min',
        keywords: [
          'fracasso cop31 antalia turquia',
          'eletrificacao combustiveis fosseis cop31',
          'estreito de ormuz petroleo crise energetica',
          'shenzhen trump xi putin petroleo',
          'transicao energetica commodities comercio',
        ],
        imageAlt:
          'Letreiro oficial da Conferência das Nações Unidas sobre Mudanças Climáticas (COP31) na entrada do centro de convenções em Antália, na Turquia',
        fullContent: [
          'Síntese analítica da Redação DinhEuro com base na cobertura e análise internacional de Américo Martins: a conferência do clima mais longa da história encerrou-se em 22 de novembro em Antália, na Turquia, sem consenso final após duas semanas de impasses e dois dias de prorrogação.',
          '## Os cinco vetores do impasse em Antália',
          'O levantamento aponta cinco causas combinadas para o esvaziamento da cúpula: (1) baixa ambição inicial já evidente desde os encontros preparatórios de junho em Bonn; (2) presidência inédita dividida entre Turquia e Austrália, ambos países fortemente dependentes do carvão; (3) prioridade turca em metas de eletrificação (35% do consumo global até 2035) acompanhada da retirada de referências aos combustíveis fósseis no rascunho de quinta-feira (19), rejeitada pela União Europeia; (4) choques energéticos decorrentes das guerras na Ucrânia e no Irã com bloqueios no Estreito de Ormuz; e (5) a declaração conjunta em Shenzhen, onde Donald Trump, Xi Jinping e Vladimir Putin sinalizaram expansão da oferta de derivados de petróleo.',
          '## Reflexos econômicos para energia, inflação e comércio exterior',
          'Do ponto de vista macroeconômico, o impasse em Antália reforça a fragmentação regulatória entre blocos. Enquanto os EUA e grandes produtores priorizam segurança de oferta fóssil no curto prazo, a União Europeia tende a intensificar barreiras climáticas unilaterais em fronteira e exigências de rastreabilidade verde — fator estratégico para exportadores brasileiros de agronegócio, aço, etanol e minerais críticos no eixo Mercosul–UE.',
          'Nos mercados financeiros, a persistência de prêmios de risco no petróleo Brent eleva a sensibilidade das expectativas de inflação global, influenciando a trajetória dos juros do Fed e do BCE, as ações do setor energético na B3 e o comportamento das moedas ligadas a commodities como o Real.',
          'Autor de referência: Américo Martins — Especialista em jornalismo internacional e fascinado pelo mundo desde sempre, foi diretor da BBC de Londres e VP de Conteúdo da CNN.',
        ],
      },
      en: {
        tag: 'Geopolitics, Energy & Climate',
        title: 'Understanding the five reasons behind the collapse of COP31',
        summary:
          'DinhEuro Synthesis: The deadlock in Antalya underscores the clash between climate transition goals, Strait of Hormuz oil shocks, and the Shenzhen petroleum pledge—directly impacting energy prices, global inflation bets, and green trade rules.',
        dateAuthor: 'Nov 23, 2026 • By Américo Martins',
        source: 'Authored reference: Américo Martins • International journalism specialist, former Director at BBC London and VP of Content at CNN',
        readingTime: '4 min read',
        keywords: [
          'cop31 antalya collapse reasons',
          'electrification fossil fuels cop31',
          'strait of hormuz oil energy crisis',
          'shenzhen trump xi putin oil pledge',
          'energy commodities trade implications',
        ],
        imageAlt:
          'Official United Nations Climate Change Conference (COP31) signage outside the summit venue in Antalya, Turkey',
        fullContent: [
          'DinhEuro Editorial synthesis drawing on international reporting and analysis by Américo Martins: the longest UN climate summit on record concluded on November 22 in Antalya, Turkey, without a final agreement after two weeks of negotiations and two days of overtime.',
          '## Five structural drivers of the Antalya deadlock',
          'Five converging pressures undermined consensus: (1) muted ambition carried over from deadlocked June preparatory talks in Bonn; (2) an unprecedented split presidency between coal-reliant Turkey and Australia; (3) Turkey’s push for a 35%-by-2035 electrification headline alongside a Thursday (19) draft removing fossil-fuel phaseout language—promptly rejected by the European Union; (4) energy shocks tied to wars in Ukraine and Iran and Strait of Hormuz disruptions; and (5) a joint Shenzhen statement by Donald Trump, Xi Jinping, and Vladimir Putin pledging expanded petroleum-derivative output.',
          '## Economic impact on oil, inflation, and EU–Mercosur trade',
          'For global markets and trade policy, the breakdown signals deeper regulatory divergence. While major hydrocarbon producers emphasize near-term fossil supply security, the European Union is likely to lean more heavily on unilateral border carbon adjustments and deforestation-traceability mandates—heightening compliance relevance for Brazilian agribusiness, ethanol, metals, and critical-mineral exporters.',
          'Across asset classes, persistent geopolitical premia in Brent crude sustain inflation tail risks, weighing on Fed and ECB easing paths, B3 energy equities, and commodity-linked currencies such as the Brazilian real.',
          'Reference author: Américo Martins — Specialist in international journalism with a lifelong fascination for global affairs; former Director at BBC London and VP of Content at CNN.',
        ],
      },
      es: {
        tag: 'Geopolítica, Energía y Clima',
        title: 'Las cinco razones que llevaron al fracaso de la COP31',
        summary:
          'Síntesis DinhEuro: El cierre sin acuerdo en Antalya refleja el choque entre la transición climática, las tensiones petroleras en el estrecho de Ormuz y la señal de Shenzhen, con efectos directos sobre energía, inflación y comercio exterior.',
        dateAuthor: '23/11/2026 • Por Américo Martins',
        source: 'Referencia autoral: Américo Martins • Especialista en periodismo internacional, exdirector de la BBC de Londres y VP de Contenido de CNN',
        readingTime: '4 min',
        keywords: [
          'fracaso cop31 antalya turquia',
          'electrificacion combustibles fosiles cop31',
          'estrecho de ormuz petroleo crisis energetica',
          'shenzhen trump xi putin petroleo',
          'energia inflacion comercio exterior',
        ],
        imageAlt:
          'Letrero oficial de la Conferencia de las Naciones Unidas sobre el Cambio Climático (COP31) en Antalya, Turquía',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro basada en la cobertura internacional de Américo Martins: la conferencia climática más larga de la historia cerró el 22 de noviembre en Antalya, Turquía, sin consenso tras dos semanas de deliberaciones y dos días de prórroga.',
          '## Los cinco vectores del bloqueo en Antalya',
          'Cinco factores convergieron en el desenlace: (1) escasa ambición inicial tras las trabas ya visibles en las reuniones previas de Bonn; (2) una presidencia dividida entre Turquía y Australia, ambas con alta dependencia del carbón; (3) la prioridad turca por metas de electrificación (35% hacia 2035) junto a un borrador del jueves (19) sin mención al fin de los fósiles, rechazado por la Unión Europea; (4) la crisis energética agravada por las guerras en Ucrania e Irán y los cierres en el estrecho de Ormuz; y (5) el comunicado conjunto en Shenzhen de Donald Trump, Xi Jinping y Vladimir Putin prometiendo ampliar la oferta de derivados del petróleo.',
          '## Implicaciones sobre energía, tasas y exportaciones',
          'En el plano económico, el fracaso profundiza la fragmentación normativa internacional. Frente a prioridades de seguridad energética fósil en EE. UU. y productores petroleros, la Unión Europea tiende a reforzar sus mecanismos fronterizos de carbono y trazabilidad verde —aspecto clave para exportadores del Mercosur hacia Europa en agroindustria, biocombustibles y metales—.',
          'En los mercados, la prima geopolítica sobre el crudo Brent condiciona las expectativas de inflación mundial, las decisiones de la Fed y el BCE, la cotización de petroleras en B3 y el desempeño del real brasileño.',
          'Autor de referencia: Américo Martins — Especialista en periodismo internacional y apasionado por el mundo desde siempre; fue director de la BBC de Londres y VP de Contenido de CNN.',
        ],
      },
    },
  },
  {
    id: 'acordo-comercial-ue-mercosul-2026',
    isoDate: '2026-11-21',
    imageUrl: '/assets/aistudio/image_0205078f.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & Acordo UE–Mercosul',
        title:
          'Acordo comercial UE–Mercosul: por que é importante e quais os impactos econômicos projetados até 2040',
        summary:
          'Síntese DinhEuro: A aplicação provisória desde 1º de maio de 2026 integra um mercado de 700 milhões de consumidores, com ganhos projetados de € 77,6 bilhões no PIB europeu até 2040 e efeito estrutural sobre o fluxo EUR/BRL, tarifas industriais e cadeias verdes.',
        dateAuthor: '21/11/2026 • Redação DinhEuro',
        source: 'Referência oficial: Comissão Europeia • Acordo Comercial UE–Mercosul',
        readingTime: '5 min',
        keywords: [
          'acordo comercial ue mercosul 2026',
          'exportações agroalimentares ue 2040',
          'matérias-primas críticas nióbio mercosul',
          'indicações geográficas segurança alimentar ue',
          'tarifas automóveis máquinas compras públicas',
        ],
        imageAlt:
          'Navio porta-contêineres cruzando ponte simbólica com as bandeiras de Argentina, Brasil, Paraguai, Uruguai e União Europeia representando o acordo comercial UE–Mercosul',
        fullContent: [
          'Síntese da Redação DinhEuro sobre as projeções oficiais da Comissão Europeia: com a entrada em vigor provisória em 1º de maio de 2026, o eixo comercial entre a União Europeia e Argentina, Brasil, Paraguai e Uruguai consolida uma área de aproximadamente 700 milhões de consumidores, redefinindo custos tarifários e fluxos de investimento direto entre os dois blocos.',
          '## Desgravação industrial, minerais críticos e compras públicas',
          'As estimativas oficiais da Comissão Europeia projetam até 2040 acréscimo superior a € 77,6 bilhões no PIB europeu, alta de 39% nas exportações anuais da UE (até € 50 bilhões) e suporte a até 600 mil empregos. A redução gradual de alíquotas sobre automóveis (antes até 35%), máquinas (14%–20%) e farmacêuticos (até 14%) tende a economizar mais de € 4 bilhões anuais para empresas europeias, ao mesmo tempo em que amplia a concorrência tecnológica e o acesso a bens de capital no Mercosul.',
          'Em insumos estratégicos para a transição energética e digital, o bloco sul-americano responde por 82% do nióbio importado pela UE para ímãs supercondutores e equipamentos médicos. Paralelamente, a abertura recíproca de licitações públicas — incluindo o mercado federal brasileiro acima de € 8 bilhões anuais — cria novas oportunidades de parceria em infraestrutura.',
          '## Projeções agroalimentares até 2040 e salvaguardas',
          'No setor agroalimentar europeu, o corte de tarifas em vinhos e destilados (até 35%), chocolates (20%) e azeite (até 31,5%) sustenta projeção de alta próxima a 50% nas exportações setoriais até 2040, acompanhada de proteção às Indicações Geográficas e de cotas calibradas para itens sensíveis (1,5% para carne bovina e 1,3% para aves em relação à produção total da UE), além de uma rede de segurança de € 6,3 bilhões.',
          'Ganhos esperados com a redução das tarifas até 2040 - Prevê-se que a maioria dos setores agrícolas da UE aumente as suas exportações',
          '![Ganhos esperados com a redução das tarifas até 2040 - Prevê-se que a maioria dos setores agrícolas da UE aumente as suas exportações](/assets/aistudio/expected-gains-from-redu_9daa9c58.png)',
          'O gráfico oficial projeta expansão de 54% em Bebidas (de 395 para 605), 37% em Frutas e vegetais (de 135 para 185), 21% em Óleos vegetais (de 152 para 185) e 102% em Laticínios (de 42 para 85). Para o câmbio EUR/BRL e a balança comercial brasileira, a maior integração tende a diversificar receitas em euro e elevar o peso de exigências sanitárias e ambientais do Acordo de Paris nas cadeias exportadoras.',
        ],
      },
      en: {
        tag: 'International Trade & EU–Mercosur',
        title:
          'The EU–Mercosur trade agreement: why it matters and projected economic gains by 2040',
        summary:
          'DinhEuro Synthesis: Provisional entry into force on May 1, 2026 connects 700 million consumers, projecting over €77.6 billion in EU GDP gains by 2040 while reshaping EUR/BRL trade settlement, industrial tariffs, and critical-mineral chains.',
        dateAuthor: 'Nov 21, 2026 • DinhEuro Editorial',
        source: 'Official reference: European Commission • EU–Mercosur Trade Agreement',
        readingTime: '5 min read',
        keywords: [
          'eu mercosur trade agreement 2026',
          'eu agricultural exports 2040',
          'critical raw materials niobium mercosur',
          'geographical indications food safety eu',
          'tariffs cars machinery public procurement',
        ],
        imageAlt:
          'Container vessel passing beneath an illustrated bridge displaying the flags of Argentina, Brazil, Paraguay, Uruguay, and the European Union symbolizing the EU–Mercosur trade accord',
        fullContent: [
          'DinhEuro Editorial synthesis of European Commission impact projections: following provisional application starting May 1, 2026, the commercial corridor linking the European Union with Argentina, Brazil, Paraguay, and Uruguay integrates roughly 700 million consumers and reshapes bilateral capital-goods and commodity flows.',
          '## Industrial tariff relief, critical raw materials, and procurement',
          'European Commission modeling projects over €77.6 billion in additional EU GDP, a 39% expansion in annual EU exports (up to €50 billion), and support for up to 600,000 European jobs by 2040. Phasing down high duties on vehicles (up to 35%), machinery (14%–20%), and pharmaceuticals (up to 14%) is estimated to save EU firms over €4 billion annually while lowering capital-equipment import costs in Mercosur.',
          'Supply-chain resilience is equally central: Mercosur provides 82% of the niobium imported by the EU for superconducting magnets and medical imaging, while reciprocal access to public tenders—including Brazil’s federal procurement market worth over €8 billion a year—supports bilateral infrastructure investment.',
          '## Agri-food 2040 projections and sensitive-sector quotas',
          'Across European agri-food exports, tariff cuts on wine and spirits (up to 35%), chocolate (20%), and olive oil (up to 31.5%) anchor a projected near-50% rise in sector shipments by 2040, paired with Geographical Indication protections, tight quotas on beef (1.5%) and poultry (1.3% of EU production), and a €6.3 billion farm safety net.',
          'Expected gains from reduced tariffs by 2040 – Most EU agricultural sectors are projected to increase their exports',
          '![Expected gains from reduced tariffs by 2040 – Most EU agricultural sectors are projected to increase their exports](/assets/aistudio/expected-gains-from-redu_9daa9c58.png)',
          'Category projections point to gains of +54% in Beverages (395 to 605), +37% in Fruit and vegetables (135 to 185), +21% in Vegetable oils (152 to 185), and +102% in Dairy products (42 to 85). For EUR/BRL commercial flows, deeper bilateral settlement broadens euro-denominated trade receipts alongside stricter sanitary and Paris-aligned sustainability audits.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y Acuerdo UE–Mercosur',
        title:
          'El acuerdo comercial UE–Mercosur: por qué es importante y proyecciones económicas al 2040',
        summary:
          'Síntesis DinhEuro: La aplicación provisional desde el 1 de mayo de 2026 integra un mercado de 700 millones de personas, proyectando más de € 77,6 mil millones en el PIB europeo al 2040 con efecto directo sobre el comercio en euros y cadenas estratégicas.',
        dateAuthor: '21/11/2026 • Redacción DinhEuro',
        source: 'Referencia oficial: Comisión Europea • Acuerdo Comercial UE–Mercosul',
        readingTime: '5 min',
        keywords: [
          'acuerdo comercial ue mercosur 2026',
          'exportaciones agroalimentarias ue 2040',
          'materias primas criticas niobio mercosur',
          'indicaciones geograficas seguridad alimentaria ue',
          'aranceles automoviles maquinaria compras publicas',
        ],
        imageAlt:
          'Buque portacontenedores cruzando bajo un puente ilustrado con las banderas de Argentina, Brasil, Paraguay, Uruguay y la Unión Europea en alusión al acuerdo comercial UE–Mercosur',
        fullContent: [
          'Síntesis de la Redacción DinhEuro sobre las proyecciones oficiales de la Comisión Europea: con su entrada en vigor provisional el 1 de mayo de 2026, el corredor comercial entre la Unión Europea y Argentina, Brasil, Paraguay y Uruguay enlaza a unos 700 millones de consumidores y reordena las corrientes arancelarias y de inversión.',
          '## Desgravación industrial, materias primas críticas y compras públicas',
          'Las estimaciones oficiales proyectan hacia 2040 un aporte superior a € 77,6 mil millones al PIB europeo, un avance del 39% en exportaciones anuales de la UE (hasta € 50 mil millones) y respaldo para hasta 600.000 empleos. La rebaja gradual en automóviles (antes hasta 35%), maquinaria (14%–20%) y farmacéuticos (hasta 14%) generará ahorros superiores a € 4 mil millones anuales, abaratando bienes de capital en el Mercosur.',
          'En insumos críticos para la transición verde y digital, el Mercosur abastece el 82% del niobio utilizado por la UE en imanes superconductores y equipos médicos, al tiempo que la apertura de licitaciones —incluido el mercado federal brasileño de más de € 8 mil millones anuales— impulsa proyectos conjuntos.',
          '## Proyecciones agroalimentarias al 2040 y resguardos',
          'En el segmento agroalimentario, los recortes en vinos y espirituosas (hasta 35%), chocolate (20%) y aceite de oliva (hasta 31,5%) sustentan un aumento proyectado cercano al 50% en exportaciones europeas al 2040, combinado con protección de Indicaciones Geográficas, cuotas acotadas en carne bovina (1,5%) y aves (1,3%) y una red de seguridad de € 6,3 mil millones.',
          'Ganancias esperadas con la reducción de aranceles hasta 2040 – Se prevé que la mayoría de los sectores agrícolas de la UE aumenten sus exportaciones',
          '![Ganancias esperadas con la reducción de aranceles hasta 2040 – Se prevé que la mayoría de los sectores agrícolas de la UE aumenten sus exportaciones](/assets/aistudio/expected-gains-from-redu_9daa9c58.png)',
          'Las proyecciones sectoriales destacan alzas en Bebidas (+54%, de 395 a 605), Frutas y hortalizas (+37%, de 135 a 185), Aceites vegetales (+21%, de 152 a 185) y Lácteos (+102%, de 42 a 85), diversificando los flujos comerciales en euros para las economías del Mercosur bajo exigentes estándares sanitarios y ambientales.',
        ],
      },
    },
  },
  {
    id: 'mdic-consulta-publica-salvaguardas-bilaterais-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_74407743.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & Defesa Comercial',
        title:
          'MDIC abre consulta pública sobre regulamentação de salvaguardas bilaterais',
        summary:
          'Síntese DinhEuro: A regulamentação procedimental sob o Decreto nº 12.866/2026 cria o rito operacional para proteger a indústria nacional diante de surtos de importação na vigência do acordo Mercosul–UE e de novos tratados comerciais.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência oficial: Ministério do Desenvolvimento, Indústria, Comércio e Serviços (MDIC / SECEX)',
        readingTime: '3 min',
        keywords: [
          'mdic consulta pública salvaguardas bilaterais',
          'portaria secex defesa comercial 2026',
          'decreto 12866 salvaguardas bilaterais',
          'acordo mercosul união europeia decom camex',
          'comércio exterior proteção indústria nacional',
        ],
        imageAlt:
          'Fachada institucional do Ministério do Desenvolvimento, Indústria, Comércio e Serviços (MDIC) em Brasília com as bandeiras do Brasil e do ministério',
        fullContent: [
          'Análise da Redação DinhEuro com base em comunicado oficial do MDIC/SECEX: a abertura de consulta pública de 15 dias sobre a minuta de Portaria das salvaguardas bilaterais consolida o arcabouço operacional iniciado com o Decreto nº 12.866, de 4 de março de 2026, com publicação prevista ainda neste ano.',
          '## Segurança jurídica para a indústria na transição tarifária',
          'Na prática do comércio exterior, a salvaguarda bilateral funciona como válvula de segurança temporária sempre que a redução tarifária de um acordo de livre comércio — como o tratado Mercosul–União Europeia — provocar aumento abrupto de importações que cause ou ameace causar prejuízo grave à produção doméstica.',
          'A minuta disciplina fluxos de petição, produção de provas, sigilo comercial, prazos de medidas provisórias e definitivas e revisões de prorrogação sob condução técnica do Departamento de Defesa Comercial (DECOM/SECEX) e deliberação da CAMEX.',
          '## Impacto sobre importadores, câmbio comercial e setores na B3',
          'Para companhias industriais listadas na B3, tradings e importadores que fecham contratos de câmbio comercial para bens europeus, a previsibilidade desse rito reduz incertezas regulatórias: protege cadeias sensíveis de manufatura local sem inviabilizar o cronograma geral de desgravação tarifária.',
        ],
      },
      en: {
        tag: 'Foreign Trade & Trade Defense',
        title:
          'MDIC opens public consultation on regulation of bilateral safeguards',
        summary:
          'DinhEuro Synthesis: Draft SECEX procedural rules under Decree No. 12,866/2026 establish Brazil’s operational toolkit to address import surges under the Mercosur–EU agreement and future trade treaties.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Official reference: Ministry of Development, Industry, Trade and Services (MDIC / SECEX)',
        readingTime: '3 min read',
        keywords: [
          'mdic bilateral safeguards public consultation',
          'secex trade defense ordinance 2026',
          'brazil decree 12866 bilateral safeguards',
          'mercosur eu trade agreement decom camex',
          'brazilian industry import surge protection',
        ],
        imageAlt:
          'Institutional facade of Brazil’s Ministry of Development, Industry, Trade and Services (MDIC) in Brasília with Brazilian and ministry flags',
        fullContent: [
          'DinhEuro Editorial synthesis based on official MDIC/SECEX releases: the 15-day public consultation on a draft bilateral-safeguards ordinance advances the regulatory framework introduced by Decree No. 12,866 of March 4, 2026, with final enactment scheduled for later this year.',
          '## Operational safeguard predictability during tariff phase-outs',
          'Bilateral safeguards act as a temporary safety valve whenever preferential tariff cuts under free-trade accords—including Mercosur–European Union—trigger sudden import surges that cause or threaten serious injury to domestic producers. Following an earlier call for stakeholder inputs between March and April 2026, the draft standardizes petitions, evidentiary standards, confidentiality rules, provisional remedies, and extension reviews overseen by DECOM/SECEX and CAMEX.',
          '## Relevance for Brazilian manufacturers, importers, and FX desks',
          'For B3-listed manufacturers, trading firms, and corporate FX buyers hedging European import invoices, clear procedural timelines minimize regulatory surprise—giving sensitive industrial segments structured relief while keeping broader bilateral tariff-reduction schedules intact.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y Defensa Comercial',
        title:
          'El MDIC abre consulta pública sobre la reglamentación de salvaguardias bilaterales',
        summary:
          'Síntesis DinhEuro: El proyecto de ordenanza de la SECEX bajo el Decreto nº 12.866/2026 ordena el mecanismo operativo para contener alzas súbitas de importaciones bajo el acuerdo Mercosur–UE y futuros tratados.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia oficial: Ministerio de Desarrollo, Industria, Comercio y Servicios (MDIC / SECEX)',
        readingTime: '3 min',
        keywords: [
          'mdic consulta publica salvaguardias bilaterales',
          'ordenanza secex defensa comercial 2026',
          'decreto 12866 brasil salvaguardias',
          'acuerdo mercosur union europea decom camex',
          'comercio exterior industria brasilena',
        ],
        imageAlt:
          'Fachada institucional del Ministerio de Desarrollo, Industria, Comercio y Servicios (MDIC) en Brasilia con las banderas de Brasil y del ministerio',
        fullContent: [
          'Análisis de la Redacción DinhEuro sobre información oficial del MDIC/SECEX: la consulta pública de 15 días en torno al proyecto de ordenanza sobre salvaguardias bilaterales consolida la reglamentación del Decreto nº 12.866/2026, con publicación prevista aún en 2026.',
          '## Previsibilidad regulatoria frente a desgravaciones arancelarias',
          'Las salvaguardias bilaterales funcionan como resguardo temporal cuando la rebaja de aranceles en un tratado —como Mercosur–Unión Europea— genera aumentos bruscos de importaciones que dañan o amenazan a la producción nacional. El texto ordena peticiones, pruebas, confidencialidad, medidas provisionales y revisiones bajo competencia técnica del DECOM/SECEX y la CAMEX.',
          '## Efecto en empresas, importadores y comercio exterior',
          'Para industrias cotizadas en B3, operadores logísticos y empresas con compromisos en euros, contar con reglas procesales uniformes reduce la incertidumbre jurídica durante la transición arancelaria sin frenar la apertura comercial pactada.',
        ],
      },
    },
  },
  {
    id: 'anthropic-ipo-turbulencia-wall-street-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_31f7e667.png',
    translations: {
      pt: {
        tag: 'Empresas & Wall Street',
        title:
          'A busca por culpados começou após a turbulenta estreia da Anthropic no mercado de ações',
        summary:
          'Síntese DinhEuro: A volatilidade do megadebut na Nasdaq (-8,5% no segundo pregão, para US$ 88,91) expõe o estresse de liquidez em big techs de IA após perdas de US$ 4 trilhões no índice e afeta o apetite global por risco e dólar.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência jornalística: The Wall Street Journal (WSJ) • Nasdaq MarketSite',
        readingTime: '4 min',
        keywords: [
          'ipo anthropic nasdaq 2026',
          'ações anthropic queda wall street',
          'claude ia mercado financeiro',
          'liquidez nasdaq big techs',
          'bolsa americana inteligência artificial',
        ],
        imageAlt:
          'Pessoas observam anúncios da oferta pública inicial (IPO) da Anthropic na fachada do Nasdaq MarketSite em Nova York',
        fullContent: [
          'Síntese analítica da Redação DinhEuro com base em apuração do The Wall Street Journal (Corrie Driebusch, Kate Clark, Peter Rudegeair e Ben Dummett): após estrear avaliada em US$ 1,8 trilhão e levantar mais de US$ 100 bilhões somando oferta pública e venda simultânea, a Anthropic enfrentou forte realização no segundo dia na Nasdaq, recuando até 15% intradia — perto do piso do IPO — antes de fechar em queda de 8,5%, a US$ 88,91 (cerca de US$ 109 bilhões evaporados em valor de mercado).',
          '## Estrutura da oferta e pressão de oferta secundária',
          'O episódio ilustra como a mecânica de alocação influencia a formação de preço pós-IPO. Segundo a reportagem, mais da metade do lote de US$ 81 bilhões foi direcionada a acionistas prévios (como Altimeter, Lightspeed e Menlo Ventures) e grandes usuários institucionais, deixando cerca de 60% dos fundos solicitantes sem alocação e atendendo apenas metade da demanda estimada da BlackRock (~US$ 10 bilhões). Soma-se a isso a liberação imediata de ~300 milhões de ações de colaboradores (~US$ 26 bilhões no preço de estreia), o esgotamento rápido da opção de estabilização ("green shoe" de 15%) e a expectativa por outro destravamento semelhante em 15 de dezembro.',
          '## Efeitos em cadeia na Nasdaq, OpenAI e fluxos globais',
          'Com a companhia ainda sem lucro líquido e o setor pressionado por custos elevados de financiamento para data centers em nuvem, o tropeço amplificou a cautela em todo o ecossistema de IA — arrastando pares como Nvidia, Meta e Oracle em uma semana de perda combinada de US$ 4 trilhões na Nasdaq e elevando a régua para os planos de listagem da OpenAI. Em cenários de desalavancagem em Nova York, gestores globais costumam reforçar caixa em dólar e Treasuries, elevando a volatilidade de curto prazo sobre o Real e o Ibovespa.',
        ],
      },
      en: {
        tag: 'Companies & Wall Street',
        title:
          'Finger-pointing begins after Anthropic’s turbulent stock market debut',
        summary:
          'DinhEuro Synthesis: Day-two selling on the Nasdaq (-8.5% to US$ 88.91) highlights stretched AI valuations and tight post-IPO float mechanics amid a US$ 4 trillion tech pullback, spilling over into USD safe-haven flows.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Journalistic reference: The Wall Street Journal (WSJ) • Nasdaq MarketSite',
        readingTime: '4 min read',
        keywords: [
          'anthropic ipo nasdaq 2026',
          'anthropic stock drop wall street',
          'claude ai financial markets',
          'nasdaq liquidity selloff',
          'ai stocks valuation pressure',
        ],
        imageAlt:
          'Pedestrians looking up at Anthropic initial public offering banners outside the Nasdaq MarketSite in New York',
        fullContent: [
          'DinhEuro Editorial synthesis based on reporting by The Wall Street Journal (Corrie Driebusch, Kate Clark, Peter Rudegeair, and Ben Dummett): after debuting at a US$ 1.8 trillion valuation and raising over US$ 100 billion across its IPO and concurrent share sale, Anthropic tumbled as much as 15% intraday in its second Nasdaq session before closing down 8.5% at US$ 88.91—wiping out roughly US$ 109 billion in market value.',
          '## Allocation skew and early lock-up supply',
          'From a market-structure standpoint, the selloff reflected concentrated allocation and immediate secondary supply. Over half of the US$ 81 billion IPO pool reportedly went to existing backers such as Altimeter Capital, Lightspeed, and Menlo Ventures alongside major institutional clients like Citadel, shutting out ~60% of bidding funds and filling roughly half of BlackRock’s ~US$ 10 billion order. Immediate employee selling eligibility (~300 million shares, or ~US$ 26 billion at the IPO price), an already-exercised 15% green-shoe stabilization buffer, and another ~300 million shares unlocking on December 15 added technical overhang.',
          '## Spillover across tech multiples, OpenAI, and FX',
          'With Anthropic still unprofitable and cloud-borrowing costs elevated, day-two turbulence spread across Nvidia, Meta, and Oracle during a broader US$ 4 trillion Nasdaq valuation drawdown—complicating sentiment ahead of OpenAI’s prospective listing. Sharp Nasdaq drawdowns routinely trigger global risk-off rebalancing into the U.S. dollar and Treasuries, adding short-term headwinds to emerging currencies and B3 flows.',
        ],
      },
      es: {
        tag: 'Empresas y Wall Street',
        title:
          'Comienza la búsqueda de culpables tras el turbulento debut bursátil de Anthropic',
        summary:
          'Síntesis DinhEuro: El retroceso del 8,5% en el segundo día en el Nasdaq (US$ 88,91) expone tensiones de valoración y liquidez en IA tras una pérdida de US$ 4 billones en el índice, reforzando la cautela en divisas emergentes.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia periodística: The Wall Street Journal (WSJ) • Nasdaq MarketSite',
        readingTime: '4 min',
        keywords: [
          'opv anthropic nasdaq 2026',
          'acciones anthropic caida wall street',
          'claude ia mercado financiero',
          'liquidez nasdaq tecnologicas',
          'bolsa estadounidense inteligencia artificial',
        ],
        imageAlt:
          'Personas observando los anuncios de la oferta pública inicial de Anthropic frente al Nasdaq MarketSite en Nueva York',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro basada en información de The Wall Street Journal (Corrie Driebusch, Kate Clark, Peter Rudegeair y Ben Dummett): tras debutar valorada en US$ 1,8 billones y captar más de US$ 100 mil millones entre la OPV y la venta paralela de títulos, Anthropic cedió hasta un 15% intradiario en su segunda jornada en el Nasdaq y cerró con baja del 8,5% en US$ 88,91, borrando cerca de US$ 109 mil millones de capitalización.',
          '## Asignación institucional y oferta anticipada de títulos',
          'El movimiento puso bajo la lupa la estructura de colocación: más de la mitad de los US$ 81 mil millones ofertados quedó en inversores existentes y grandes clientes, dejando fuera al 60% de los fondos solicitantes y cubriendo solo la mitad del pedido de BlackRock (~US$ 10 mil millones). Además, la liberación inmediata de unos 300 millones de acciones de empleados (~US$ 26 mil millones), el uso ya agotado del "green shoe" del 15% y un nuevo desbloqueo previsto para el 15 de diciembre presionaron la cotización.',
          '## Contagio al Nasdaq y efecto sobre el dólar',
          'En un contexto de mayores costos financieros para centros de datos y ausencia de beneficios netos, la caída acompañó retrocesos en Nvidia, Meta y Oracle dentro de un ajuste de US$ 4 billones en el Nasdaq, enfriando el entorno rumbo a la futura salida a bolsa de OpenAI. Episodios de aversión al riesgo en Wall Street suelen fortalecer al dólar global y moderar flujos hacia mercados emergentes.',
        ],
      },
    },
  },
  {
    id: 'mdic-acordo-mercosul-ue-exportacoes-21-por-cento-2026',
    isoDate: '2026-11-21',
    imageUrl: '/assets/aistudio/image_fae53297.png',
    translations: {
      pt: {
        tag: 'Empresa, Indústria e Comércio',
        title:
          'Acordo Mercosul–União Europeia impulsiona em 21% exportações brasileiras beneficiadas ao mercado europeu',
        summary:
          'Síntese DinhEuro: A alta de 21% nas exportações elegíveis entre maio e setembro de 2026 comprova ganho imediato de competitividade na pauta agroindustrial e elétrica rumo à Europa, fortalecendo a entrada de euros na balança comercial brasileira.',
        dateAuthor: '21/11/2026 • Redação DinhEuro',
        source: 'Referência oficial: Ministério do Desenvolvimento, Indústria, Comércio e Serviços (MDIC)',
        readingTime: '3 min',
        keywords: [
          'acordo mercosul união europeia exportações',
          'mdic exportações brasil europa 2026',
          'comércio exterior mercosul ue',
          'portal siscomex regras de origem',
          'desgravação tarifária brasil europa',
        ],
        imageAlt:
          'Bandeiras do Mercosul e da União Europeia hasteadas diante de terminal portuário de contêineres simbolizando o avanço das exportações brasileiras',
        fullContent: [
          'Análise da Redação DinhEuro sobre balanço oficial do MDIC: nos primeiros cinco meses de vigência provisória do acordo comercial Mercosul–União Europeia (maio a setembro de 2026), os embarques brasileiros de mercadorias contempladas por preferências tarifárias avançaram 21% em comparação com igual intervalo de 2025.',
          '## Diversificação entre agroindústria e bens de maior valor agregado',
          'Os ganhos não se restringiram a commodities tradicionais. No segmento agroalimentar, destacaram-se abacates frescos (+421%), mel (+367%), óleo de milho (+266%), etanol (+95,2%), óleo essencial de laranja (+75,8%) e maçãs frescas (+29%). Na indústria de base e bens manufaturados, houve avanço em ferrossilício-manganês (+173%), alumínio em bruto (+107%), óleos combustíveis (+102%) e transformadores elétricos — que saltaram de zero para US$ 39 milhões no período.',
          '## Efeito prático no comércio exterior e fluxo de EUR/BRL',
          'Para exportadores apoiados pelos manuais de regras de origem e tabelas de desgravação do Portal Siscomex, o tratado amplia a diversificação geográfica da pauta brasileira em um mercado integrado de ~720 milhões de pessoas e PIB superior a US$ 22 trilhões. O aumento estrutural de receitas em euro tende a reforçar o saldo comercial do Brasil e reduzir a dependência exclusiva de ciclos em dólar.',
        ],
      },
      en: {
        tag: 'Business, Industry & Trade',
        title:
          'Mercosur–EU Agreement lifts tariff-benefited Brazilian exports to Europe by 21%',
        summary:
          'DinhEuro Synthesis: A 21% surge in eligible Brazilian shipments between May and September 2026 demonstrates early tariff competitiveness across agribusiness and electrical manufacturing, diversifying euro-denominated export receipts.',
        dateAuthor: 'Nov 21, 2026 • DinhEuro Editorial',
        source: 'Official reference: Ministry of Development, Industry, Trade and Services (MDIC)',
        readingTime: '3 min read',
        keywords: [
          'mercosur eu trade agreement exports',
          'brazil exports to europe 2026',
          'mdic siscomex rules of origin',
          'tariff elimination mercosur eu',
          'brazilian foreign trade',
        ],
        imageAlt:
          'Mercosur and European Union flags raised in front of a container port terminal symbolizing expanding Brazilian exports to Europe',
        fullContent: [
          'DinhEuro Editorial synthesis of official MDIC trade figures: during the first five months of provisional application of the Mercosur–European Union trade accord (May through September 2026), Brazilian exports of tariff-eligible products rose 21% year-on-year compared with the same window in 2025.',
          '## Broad-based gains across agribusiness and industrial equipment',
          'Detailed sector data show expansion well beyond bulk commodities: fresh avocados (+421%), honey (+367%), corn oil (+266%), ethanol (+95.2%), orange essential oil (+75.8%), and fresh apples (+29%) led agricultural growth, while industrial shipments accelerated in ferrosilicon-manganese (+173%), unwrought aluminum (+107%), fuel oils (+102%), and electrical transformers—which climbed from zero to US$ 39 million.',
          '## Implications for Brazil’s trade balance and EUR/BRL liquidity',
          'Supported by origin-compliance guides and tariff schedules published on the Siscomex Portal, Brazilian exporters are gaining traction across a 720-million-consumer transatlantic market exceeding US$ 22 trillion in combined GDP—diversifying export earnings in euros and cushioning Brazil’s external accounts.',
        ],
      },
      es: {
        tag: 'Empresa, Industria y Comercio',
        title:
          'El Acuerdo Mercosur–Unión Europea impulsa en 21% las exportaciones brasileñas beneficiadas hacia Europa',
        summary:
          'Síntesis DinhEuro: El aumento del 21% entre mayo y septiembre de 2026 confirma mejoras tempranas de competitividad en agroindustria y equipos eléctricos hacia Europa, fortaleciendo los ingresos comerciales en euros.',
        dateAuthor: '21/11/2026 • Redacción DinhEuro',
        source: 'Referencia oficial: Ministerio de Desarrollo, Industria, Comercio y Servicios (MDIC)',
        readingTime: '3 min',
        keywords: [
          'acuerdo mercosur union europea exportaciones',
          'mdic exportaciones brasil europa 2026',
          'comercio exterior mercosur ue',
          'portal siscomex reglas de origen',
          'desgravacion arancelaria brasil europa',
        ],
        imageAlt:
          'Banderas del Mercosur y la Unión Europea izadas frente a una terminal portuaria de contenedores simbolizando el crecimiento exportador hacia Europa',
        fullContent: [
          'Análisis de la Redacción DinhEuro sobre datos oficiales del MDIC: en los primeros cinco meses de aplicación provisional del Acuerdo Mercosur–Unión Europea (mayo a septiembre de 2026), las ventas brasileñas hacia Europa de bienes alcanzados por preferencias arancelarias crecieron un 21% interanual respecto al mismo tramo de 2025.',
          '## Impulso en agroalimentos y manufacturas eléctricas',
          'Entre los rubros agroindustriales sobresalieron aguacates frescos (+421%), miel (+367%), aceite de maíz (+266%), etanol (+95,2%), aceite esencial de naranja (+75,8%) y manzanas frescas (+29%). En el frente industrial avanzaron el ferrosilicio-manganeso (+173%), aluminio en bruto (+107%), aceites combustibles (+102%) y transformadores eléctricos, que pasaron de cero a US$ 39 millones.',
          '## Impacto cambiario y diversificación comercial',
          'Con el respaldo técnico del Portal Siscomex en reglas de origen e indicaciones geográficas, el acceso preferencial a una zona de 720 millones de habitantes y más de US$ 22 billones de PIB diversifica las exportaciones brasileñas y amplía la entrada estructural de divisas en euros.',
        ],
      },
    },
  },
  {
    id: 'trump-inteligencia-jensen-huang-nvidia-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_47a5c2bb.png',
    translations: {
      pt: {
        tag: 'Geopolítica & Tecnologia',
        title:
          'Por que Trump não tomou nenhuma providência em relação ao escândalo de manipulação de Jensen Huang?',
        summary:
          'Síntese DinhEuro: A tensão histórica entre a Casa Branca e a CIA ajuda a explicar por que alertas de contrainteligência sobre semicondutores demoram a se traduzir em sanções imediatas, mantendo prêmios de risco político sobre tecnologia e comércio EUA–China.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência de opinião: Tevi Troy • Expressão Livre / Foto: Carolyn Kaster (AP)',
        readingTime: '4 min',
        keywords: [
          'trump jensen huang nvidia',
          'cia inteligência estados unidos',
          'howard lutnick comércio china',
          'risco geopolitico semicondutores',
          'tevi troy expressão livre',
        ],
        imageAlt:
          'Selo oficial da Agência Central de Inteligência dos Estados Unidos (CIA) ao lado da bandeira americana (Foto: Carolyn Kaster / Associated Press)',
        fullContent: [
          'Síntese analítica da Redação DinhEuro sobre artigo de opinião de Tevi Troy (Expressão Livre): ao examinar a lentidão inicial do governo Trump diante de alertas de inteligência envolvendo o executivo Jensen Huang e contatos ligados à China, o ensaio aponta um fator estrutural além da proximidade política ou de resistências na área comercial (citando o secretário Howard Lutnick): o desgaste acumulado entre presidentes americanos e a CIA ao longo de sete décadas.',
          '## Precedentes institucionais e desconfiança decisória',
          'A análise remonta a episódios clássicos que erodiram a confiança presidencial nas agências de espionagem — da Baía dos Porcos sob Kennedy às falhas estratégicas no Camboja (1970) e na Guerra do Yom Kippur (1973) sob Nixon, passando pelas investigações do Comitê Church na era Ford, pela surpresa com a Revolução Iraniana no governo Carter e pelas avaliações equivocadas sobre armas de destruição em massa no Iraque sob George W. Bush.',
          'Esse histórico, somado às fricções do primeiro mandato em torno do Russiagate, ajuda investidores a compreender por que informes sigilosos nem sempre geram reação regulatória automática em Washington.',
          '## Implicações para mercados de tecnologia, exportações e dólar',
          'Do ponto de vista financeiro, a coexistência entre ceticismo político e pressão por controle de exportações de chips avançados mantém elevada incerteza sobre big techs listadas nos EUA e cadeias globais de semicondutores, influenciando o apetite por risco na Nasdaq e a precificação geopolítica do dólar.',
        ],
      },
      en: {
        tag: 'Geopolitics & Technology',
        title:
          'Why did Trump take no action on the Jensen Huang handling scandal?',
        summary:
          'DinhEuro Synthesis: Historical friction between the White House and the CIA helps explain why counterintelligence warnings around semiconductor leaders rarely trigger immediate policy action, preserving political risk premia across U.S.–China tech trade.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Opinion reference: Tevi Troy • Free Expression / Photo: Carolyn Kaster (AP)',
        readingTime: '4 min read',
        keywords: [
          'trump jensen huang nvidia',
          'cia us intelligence community',
          'howard lutnick commerce china',
          'semiconductor geopolitical risk',
          'tevi troy analysis',
        ],
        imageAlt:
          'Official seal of the United States Central Intelligence Agency (CIA) beside the American flag (Photo: Carolyn Kaster / Associated Press)',
        fullContent: [
          'DinhEuro Editorial synthesis of an opinion essay by Tevi Troy (Free Expression): examining why the Trump administration hesitated to act on intelligence alerts concerning Nvidia leader Jensen Huang’s alleged China-linked contacts, the analysis points beyond personal rapport or Commerce Department pushback under Howard Lutnick to decades of presidential skepticism toward the CIA.',
          '## Seven decades of intelligence friction in Washington',
          'The essay traces how high-profile intelligence misses—from Kennedy’s Bay of Pigs to Nixon’s Cambodia and 1973 Yom Kippur surprises, the 1975–76 Church Committee disclosures under Ford, Carter’s Iran blind spot, and faulty pre-2003 Iraq WMD assessments—built enduring caution inside the Oval Office, compounded for President Trump by first-term Russiagate tensions.',
          '## Why it matters for markets and chip supply chains',
          'For global investors, that institutional tension underscores why geopolitical enforcement over advanced AI hardware can unfold unevenly—creating sudden regulatory headline risk for Nasdaq semiconductor names, U.S.–China trade negotiations, and safe-haven demand for the U.S. dollar.',
        ],
      },
      es: {
        tag: 'Geopolítica y Tecnología',
        title:
          '¿Por qué Trump no tomó ninguna medida ante el escándalo de captación de Jensen Huang?',
        summary:
          'Síntesis DinhEuro: La fricción histórica entre la Casa Blanca y la CIA explica por qué las alertas de inteligencia sobre semiconductores no derivan en sanciones automáticas, manteniendo prima de riesgo político en el eje EE. UU.–China.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia de opinión: Tevi Troy • Expressão Livre / Foto: Carolyn Kaster (AP)',
        readingTime: '4 min',
        keywords: [
          'trump jensen huang nvidia',
          'cia inteligencia estados unidos',
          'howard lutnick comercio china',
          'riesgo geopolitico semiconductores',
          'tevi troy analisis',
        ],
        imageAlt:
          'Sello oficial de la Agencia Central de Inteligencia de Estados Unidos (CIA) junto a la bandera estadounidense (Foto: Carolyn Kaster / Associated Press)',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro sobre un artículo de opinión de Tevi Troy (Expressão Livre): al analizar la demora inicial de la administración Trump ante alertas de inteligencia en torno a Jensen Huang y contactos vinculados a China, el ensayo señala —más allá de afinidades personales o del peso de Comercio bajo Howard Lutnick— el escepticismo acumulado de la Casa Blanca frente a la CIA.',
          '## Desgaste institucional entre presidentes y agencias',
          'El análisis repasa episodios históricos desde Bahía de Cochinos bajo Kennedy, Camboya y Yom Kippur con Nixon, el Comité Church bajo Ford, Irán en tiempos de Carter y las fallas sobre Irak en 2003, factores que junto al episodio del Russiagate explican la cautela presidencial ante informes de espionaje.',
          '## Lectura para tecnología y comercio internacional',
          'Para los mercados financieros, esta dinámica confirma que las decisiones sobre control de exportaciones de chips avanzados combinan política y seguridad nacional, sosteniendo episodios de volatilidad en el Nasdaq y en la demanda global de dólares.',
        ],
      },
    },
  },
  {
    id: 'terras-raras-disparidade-precos-brasil-china-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_c7f7f8fe.png',
    translations: {
      pt: {
        tag: 'Minerais Críticos & Commodities',
        title:
          'Preço de terras raras chega a ser quase 11 vezes maior na América do Norte do que na China e impulsiona projetos no Brasil',
        summary:
          'Síntese DinhEuro: A disparidade de quase 11x no óxido de disprósio (US$ 2.300/kg na América do Norte vs. US$ 215/kg na China) reposiciona o Brasil como rota estratégica para diversificar cadeias ocidentais de ímãs, atraindo capex em dólar e contratos de longo prazo.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência setorial: S&P Global Energy • Minerais Críticos',
        readingTime: '4 min',
        keywords: [
          'terras raras brasil',
          'disprósio térbio preço',
          'serra verde usa rare earth',
          'caldeira colossus carina',
          'minerais críticos china ocidente',
        ],
        imageAlt:
          'Tabela periódica iluminada com os elementos de terras raras — incluindo térbio (Tb) e disprósio (Dy) — essenciais para ímãs permanentes e indústria de alta tecnologia',
        fullContent: [
          'Síntese analítica da Redação DinhEuro sobre relatório da S&P Global Energy: a concentração chinesa de aproximadamente 98% da capacidade global de separação e refino de disprósio e térbio — agravada por restrições de exportação desde abril de 2025 — abriu uma diferença de preços próxima de 10,7 vezes no óxido de disprósio entre a América do Norte (US$ 2.300/kg em julho de 2026, com frete e seguro) e a referência de exportação chinesa (US$ 215/kg), além de quase 5x no térbio (US$ 4.900/kg vs. US$ 1.005/kg).',
          '## O Brasil na corrida ocidental por minerais pesados',
          'Por abrigar argilas iônicas ricas em terras raras pesadas essenciais a veículos elétricos, turbinas eólicas e defesa, o Brasil emergiu como peça central fora da Ásia. A operação comercial da Serra Verde em Minaçu (GO) — adquirida pela norte-americana USA Rare Earth — já iniciou embarques e firmou contrato de ~15 anos com pisos de referência de US$ 575/kg (disprósio) e US$ 2.050/kg (térbio).',
          'Em paralelo, três projetos em estruturação somam mais de US$ 2 bilhões em investimentos e acordos potenciais: Caldeira (MG), alvo de acordo de aquisição de ~US$ 672 milhões pela Lynas Rare Earths (capex inicial de US$ 498 milhões e meta em 2028); Colossus (Poços de Caldas/MG), da Viridis Mining (capex de US$ 449 milhões e contrato mínimo de US$ 915 milhões até 2034 com a belga Solvay para refino na França); e Carina (Nova Roma/GO), da Aclara Resources, voltado a abastecer futura planta nos EUA a partir de 2029.',
          '## Impacto na balança comercial, IED e câmbio brasileiro',
          'Caso avancem do licenciamento à operação plena entre 2028 e 2029, esses empreendimentos tendem a elevar a entrada de Investimento Estrangeiro Direto (IED) em dólar e euro no Brasil, agregar valor mineral além do minério de ferro tradicional e inserir o país em cadeias industriais estratégicas dos EUA e da União Europeia.',
        ],
      },
      en: {
        tag: 'Critical Minerals & Commodities',
        title:
          'Rare earth prices reach nearly 11x China levels in North America, boosting outlook for Brazilian projects',
        summary:
          'DinhEuro Synthesis: A nearly 11x North America–China spread in dysprosium oxide (US$ 2,300/kg vs. US$ 215/kg) turns Brazil into a prime Western diversification hub for magnet supply chains, drawing multi-year dollar and euro capex.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Industry reference: S&P Global Energy • Critical Minerals',
        readingTime: '4 min read',
        keywords: [
          'brazil rare earths',
          'dysprosium terbium prices',
          'serra verde usa rare earth',
          'caldeira colossus carina',
          'critical minerals supply chain',
        ],
        imageAlt:
          'Illuminated periodic table highlighting rare earth elements—including terbium (Tb) and dysprosium (Dy)—crucial for permanent magnets and high-tech industries',
        fullContent: [
          'DinhEuro Editorial synthesis of S&P Global Energy research: China’s ~98% share of global dysprosium and terbium separation and refining—combined with export curbs tightened since April 2025—drove July 2026 delivered North American dysprosium oxide benchmarks to US$ 2,300/kg versus US$ 215/kg in China (10.7x), while terbium reached US$ 4,900/kg versus US$ 1,005/kg.',
          '## Brazil’s emerging role outside China',
          'Brazil’s ionic-clay deposits position the country as a key non-Chinese source of heavy rare earths used in EV motors, wind turbines, and defense. Serra Verde in Minaçu (GO)—acquired by USA Rare Earth—has already begun commercial shipments backed by a ~15-year offtake contract featuring floor prices of US$ 575/kg (dysprosium) and US$ 2,050/kg (terbium).',
          'Three pipeline developments add substantial scale subject to permitting and execution: Caldeira in Minas Gerais (targeted in a ~US$ 672M Lynas Rare Earths takeover, US$ 498M initial capex, 2028 target), Colossus in Poços de Caldas (US$ 449M initial capex and a US$ 915M minimum supply deal with Belgium’s Solvay through 2034 for refining in France), and Aclara’s Carina project in Goiás (targeted for 2029 to feed a U.S. separation plant).',
          '## Trade balance and FX implications',
          'Successful execution between 2028 and 2029 would attract sustained USD and EUR foreign direct investment into Brazil’s mining corridor and diversify mineral export receipts beyond traditional iron ore.',
        ],
      },
      es: {
        tag: 'Minerales Críticos y Commodities',
        title:
          'El precio de las tierras raras supera casi 11 veces al de China en Norteamérica e impulsa proyectos en Brasil',
        summary:
          'Síntesis DinhEuro: La brecha de casi 11x en óxido de disprosio (US$ 2.300/kg en Norteamérica frente a US$ 215/kg en China) posiciona a Brasil como polo estratégico para diversificar cadenas occidentales de imanes y atraer inversión extranjera.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia sectorial: S&P Global Energy • Minerales Críticos',
        readingTime: '4 min',
        keywords: [
          'tierras raras brasil',
          'disprosio terbio precio',
          'serra verde usa rare earth',
          'caldeira colossus carina',
          'minerales criticos china occidente',
        ],
        imageAlt:
          'Tabla periódica iluminada con los elementos de tierras raras —incluidos terbio (Tb) y disprosio (Dy)— esenciales para imanes permanentes y alta tecnología',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro sobre un informe de S&P Global Energy: el dominio chino de cerca del 98% del refinado mundial de disprosio y terbio, sumado a restricciones de exportación vigentes desde abril de 2025, llevó las cotizaciones de julio de 2026 en América del Norte a US$ 2.300/kg en disprosio frente a US$ 215/kg en China (~10,7 veces más) y a US$ 4.900/kg frente a US$ 1.005/kg en terbio.',
          '## Brasil como alternativa estratégica fuera de Asia',
          'Sus depósitos de arcillas iónicas ubican a Brasil en el centro de la diversificación occidental. Serra Verde en Minaçu (GO), adquirida por USA Rare Earth, ya inició embarques comerciales respaldados por un contrato a 15 años con pisos de US$ 575/kg (disprosio) y US$ 2.050/kg (terbio).',
          'Se suman tres proyectos en desarrollo: Caldeira en Minas Gerais (acuerdo de adquisición por US$ 672 millones con Lynas, inversión inicial de US$ 498 millones y meta 2028), Colossus de Viridis Mining (US$ 449 millones de inversión y contrato mínimo de US$ 915 millones hasta 2034 con la belga Solvay para refinación en Francia) y Carina de Aclara Resources en Goiás (meta 2029 rumbo a EE. UU.).',
          '## Impacto en divisas y balanza comercial',
          'Su concreción operativa consolidaría nuevos ingresos de inversión directa en dólares y euros hacia Brasil y ampliaría las exportaciones de minerales críticos hacia EE. UU. y la Unión Europea.',
        ],
      },
    },
  },
  {
    id: 'greves-jovens-europa-custo-vida-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_9efbf558.png',
    translations: {
      pt: {
        tag: 'Europa & Custo de Vida',
        title: 'Greves lideradas por jovens se espalham pela Europa',
        summary:
          'Síntese DinhEuro: A mobilização estudantil em mais de 25 países reflete a pressão do custo de vida e da disputa orçamentária entre gasto social e defesa na Zona do Euro e Reino Unido, influenciando o debate fiscal do BCE e ativos europeus.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência jornalística: CNN / Reuters / Sky TG24 (Sana Noor Haq)',
        readingTime: '3 min',
        keywords: [
          'greves jovens europa',
          'custo de vida europa 2026',
          'politica fiscal zona do euro',
          'orcamento defesa educacao europa',
          'inflacao servicos bce euro',
        ],
        imageAlt:
          'Estudantes italianos reúnem-se em Roma para protestar contra a guerra e a disparada do custo de vida, exibindo faixa com os dizeres "I muri crollano, noi no" ("Os muros caem, nós não")',
        fullContent: [
          'Síntese analítica da Redação DinhEuro com base em despachos da CNN, Reuters e Sky TG24: as paralisações coordenadas por grupos estudantis em mais de 25 países — com adesão relevante em cidades alemãs (até 10 mil estudantes estimados em Colônia), italianas (Roma, Gênova, Bolonha e Milão) e britânicas (mais de 350 instituições de ensino) — colocam no centro do debate político a erosão do poder de compra dos jovens europeus.',
          '## Dilema fiscal entre custo de vida e rearmamento',
          'Os protestos combinam insatisfação com inflação persistente de habitação e ensino, desemprego juvenil, transição tecnológica impulsionada por IA e o contraste entre cortes em educação e expansão de orçamentos militares.',
          '## Reflexos para títulos soberanos, BCE e câmbio EUR/USD',
          'Para os mercados financeiros da Europa, pressões sociais desse porte estreitam a margem dos governos em Paris, Berlim, Roma e Londres para consolidar déficits sem reabrir concessões salariais ou subsídios sociais. Esse equilíbrio fiscal delicado tende a afetar o prêmio dos títulos públicos europeus (Bunds e BTPs), o ritmo de flexibilização do Banco Central Europeu e a competitividade do Euro frente ao Dólar e ao Real.',
        ],
      },
      en: {
        tag: 'Europe & Cost of Living',
        title: 'Youth-led strikes spread across Europe',
        summary:
          'DinhEuro Synthesis: Student walkouts across over 25 countries underscore cost-of-living strain and fiscal friction between social budgets and defense spending, feeding into sovereign yield spreads and ECB policy sensitivity.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Journalistic reference: CNN / Reuters / Sky TG24 (Sana Noor Haq)',
        readingTime: '3 min read',
        keywords: [
          'europe youth strikes',
          'europe cost of living 2026',
          'eurozone fiscal policy spreads',
          'defense spending social budgets',
          'ecb inflation euro outlook',
        ],
        imageAlt:
          'Italian students gather in Rome to protest against war and the soaring cost of living, holding a banner reading "I muri crollano, noi no" ("Walls crumble, we do not")',
        fullContent: [
          'DinhEuro Editorial synthesis based on reporting from CNN, Reuters, and Sky TG24: coordinated student demonstrations spanning more than 25 countries—drawing notable turnouts across Germany (up to 10,000 expected in Cologne), Italy (Rome, Genoa, Bologna, and Milan), and over 350 schools and universities in the United Kingdom—highlight mounting strain on household affordability across Europe.',
          '## Budget trade-offs: welfare, tuition, and defense',
          'Demonstrators link elevated living and tuition costs, youth labor-market anxiety, and AI disruption directly to national budget priorities as European governments balance education funding against higher defense outlays.',
          '## Implications for European yields, the ECB, and EUR/BRL',
          'In European capital markets, sustained social pressure narrows fiscal maneuvering room in Berlin, Rome, Paris, and London—complicating deficit-reduction paths, influencing Bund and BTP sovereign yields, and shaping ECB rate expectations that directly feed into EUR/USD and EUR/BRL pricing.',
        ],
      },
      es: {
        tag: 'Europa y Costo de Vida',
        title: 'Huelgas lideradas por jóvenes se extienden por Europa',
        summary:
          'Síntesis DinhEuro: Las protestas estudiantiles en más de 25 países reflejan la presión sobre el costo de vida y la tensión fiscal entre gasto social y defensa en Europa, con implicaciones para bonos soberanos y el Euro.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia periodística: CNN / Reuters / Sky TG24 (Sana Noor Haq)',
        readingTime: '3 min',
        keywords: [
          'huelgas jovenes europa',
          'costo de vida europa 2026',
          'politica fiscal zona euro',
          'presupuesto defensa educacion',
          'bce euro inflacion',
        ],
        imageAlt:
          'Estudiantes italianos se reúnen en Roma para protestar contra la guerra y el alza del costo de vida, con una pancarta que dice "I muri crollano, noi no" ("Los muros caen, nosotros no")',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro basada en reportes de CNN, Reuters y Sky TG24: las movilizaciones estudiantiles convocadas en más de 25 países —con marchas destacadas en Alemania (hasta 10.000 jóvenes previstos en Colonia), Italia (Roma, Génova, Bolonia y Milán) y más de 350 centros educativos del Reino Unido— exponen el desgaste del poder adquisitivo juvenil en Europa.',
          '## Tensión presupuestaria entre gasto social y defensa',
          'Las protestas conectan la carestía de la vivienda y las matrículas universitarias, el desempleo juvenil y el impacto de la automatización con el giro fiscal europeo hacia mayores presupuestos militares.',
          '## Efectos sobre la deuda europea y el tipo de cambio del Euro',
          'Para los mercados de renta fija y divisas, este malestar acota el margen de ajuste fiscal en las principales economías europeas, influyendo en las primas de riesgo soberano, la hoja de ruta del BCE y la cotización del Euro frente al Dólar y el Real.',
        ],
      },
    },
  },
  {
    id: 'coinbase-deribit-aquisicao-infraestrutura-2026',
    isoDate: '2026-11-20',
    imageUrl: '/assets/aistudio/image_312cc483.png',
    translations: {
      pt: {
        tag: 'Criptoativos & Mercado Institucional',
        title:
          'Coinbase e Deribit avançam na integração de infraestrutura após aquisição histórica de US$ 2,9 bilhões',
        summary:
          'Síntese DinhEuro: A unificação das plataformas em um motor de baixa latência consolida liquidez institucional em opções de criptoativos — alterando a formação de volatilidade do Bitcoin e destacando fronteiras regulatórias para residentes no Brasil.',
        dateAuthor: '20/11/2026 • Redação DinhEuro',
        source: 'Referência institucional: Coinbase / Deribit • Mercado Global de Ativos Digitais',
        readingTime: '3 min',
        keywords: [
          'coinbase deribit aquisição',
          'opções de criptomoedas institucional',
          'derivativos criptoativos nasdaq',
          'baixa latência liquidez cripto',
          'regulacao cripto brasil derivativos',
        ],
        imageAlt:
          'Peças conectadas com os logotipos da Coinbase e da Deribit simbolizando a integração tecnológica das plataformas de ativos digitais',
        fullContent: [
          'Análise da Redação DinhEuro sobre a consolidação do mercado institucional de ativos digitais: um ano após a aquisição da Deribit pela Coinbase por cerca de US$ 2,9 bilhões (concluída em agosto de 2025), as duas operações avançam na integração tecnológica para unificar spot, custódia, stablecoins, futuros e opções em um único motor de execução de baixa latência.',
          '## Escala institucional, liquidez e precificação de risco',
          'A combinação reúne centenas de bilhões de dólares em volume trimestral de derivativos, concentrando liquidez de grandes mesas institucionais que utilizam opções para hedge direcional de Bitcoin e Ethereum. Em mercados financeiros globais, livros de ordens mais profundos tendem a comprimir spreads entre compra e venda e reduzir distorções repentinas de preço em momentos de estresse macroeconômico.',
          '## Enquadramento regulatório e mercado brasileiro',
          'À medida que diferentes jurisdições formalizam regras para ativos virtuais, a oferta de produtos varia por país: no Brasil, a Coinbase não disponibiliza serviços locais de derivativos a residentes, restringindo a atuação dessas opções e contratos perpétuos ao mercado internacional.',
        ],
      },
      en: {
        tag: 'Crypto Assets & Institutional Markets',
        title:
          'Coinbase and Deribit advance infrastructure integration following historic US$ 2.9 billion acquisition',
        summary:
          'DinhEuro Synthesis: Unifying both venues under a single low-latency matching engine deepens institutional crypto-options liquidity, shaping Bitcoin volatility pricing while underscoring jurisdictional rules such as Brazil’s derivatives restriction.',
        dateAuthor: 'Nov 20, 2026 • DinhEuro Editorial',
        source: 'Institutional reference: Coinbase / Deribit • Global Digital Assets Market',
        readingTime: '3 min read',
        keywords: [
          'coinbase deribit acquisition',
          'crypto options institutional market',
          'digital asset derivatives nasdaq',
          'low latency crypto liquidity',
          'crypto m&a consolidation',
        ],
        imageAlt:
          'Interlocking pieces featuring the Coinbase and Deribit logos symbolizing the integration of their digital asset and derivatives platforms',
        fullContent: [
          'DinhEuro Editorial synthesis on institutional digital-asset infrastructure: one year after Nasdaq-listed Coinbase closed its roughly US$ 2.9 billion buyout of crypto-options leader Deribit (completed in August 2025), both platforms are converging onto a single low-latency matching engine combining spot, custody, stablecoins, futures, and options.',
          '## Institutional scale, order-book depth, and hedging flows',
          'Generating hundreds of billions of dollars in quarterly derivatives volume, the combined venue anchors institutional hedging across Bitcoin and Ethereum. Deeper centralized order books typically tighten bid-ask spreads and moderate abrupt liquidation spikes when macro volatility hits Wall Street.',
          '## Cross-border regulatory boundaries',
          'Product availability remains strictly governed by local regulation: in Brazil, Coinbase does not locally offer crypto derivatives to residents, keeping options, futures, and perpetual contracts confined to international jurisdictions.',
        ],
      },
      es: {
        tag: 'Criptoactivos y Mercado Institucional',
        title:
          'Coinbase y Deribit avanzan en la integración de infraestructura tras histórica adquisición de US$ 2.900 millones',
        summary:
          'Síntesis DinhEuro: La unificación en un motor de ejecución de baja latencia consolida la liquidez institucional en opciones cripto, influyendo en la volatilidad del Bitcoin bajo estrictos límites regulatorios por jurisdicción.',
        dateAuthor: '20/11/2026 • Redacción DinhEuro',
        source: 'Referencia institucional: Coinbase / Deribit • Mercado Global de Activos Digitales',
        readingTime: '3 min',
        keywords: [
          'coinbase deribit adquisicion',
          'opciones criptomonedas institucional',
          'derivados activos digitales nasdaq',
          'baja latencia liquidez cripto',
          'fusiones y adquisiciones cripto',
        ],
        imageAlt:
          'Piezas conectadas con los logotipos de Coinbase y Deribit simbolizando la integración tecnológica de sus plataformas globales',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro sobre la consolidación institucional en activos digitales: a un año de la adquisición de Deribit por parte de Coinbase por unos US$ 2.900 millones (cerrada en agosto de 2025), ambas compañías avanzan en la unificación tecnológica hacia un único motor de baja latencia que integra mercado contado, custodia, stablecoins, futuros y opciones.',
          '## Liquidez institucional y formación de volatilidad',
          'Con cientos de miles de millones de dólares en volumen trimestral de derivados, la infraestructura integrada refuerza las coberturas institucionales en Bitcoin y Ethereum, reduciendo diferenciales de precios ante episodios de volatilidad global.',
          '## Alcance regulatorio regional',
          'La oferta de derivados depende de cada marco nacional: en Brasil, Coinbase no ofrece servicios locales de derivados a residentes, manteniendo estos instrumentos exclusivamente en operaciones internacionales.',
        ],
      },
    },
  },
  {
    id: 'aladi-cosmeticos-exportacao-brasil-2026',
    isoDate: '2026-11-18',
    imageUrl: '/assets/aistudio/image_559daecb.png',
    translations: {
      pt: {
        tag: 'Comércio Exterior & Economia Regional',
        title:
          'Comércio Exterior: Brasil Simplifica Exportação de Cosméticos para a América Latina via Acordo da Aladi',
        summary:
          'Síntese DinhEuro: A internalização do acordo sanitário da Aladi reduz custos não tarifários em um mercado regional de US$ 55 bilhões que já absorve 76,3% das exportações brasileiras do setor, impulsionando margens de PMEs exportadoras.',
        dateAuthor: '18/11/2026 • Redação DinhEuro',
        source: 'Referência oficial: MDIC / MRE / Anvisa / Aladi',
        readingTime: '3 min',
        keywords: [
          'exportação cosméticos brasil',
          'acordo aladi comércio exterior',
          'balança comercial brasil 2026',
          'comércio américa latina mdic',
          'exportações brasileiras superávit',
        ],
        imageAlt:
          'Vista aérea de terminal portuário de contêineres e navio cargueiro operando exportações brasileiras para a América Latina',
        fullContent: [
          'Análise da Redação DinhEuro sobre decreto federal coordenado por MDIC, MRE e Anvisa: o Brasil tornou-se o primeiro signatário a internalizar o acordo da Associação Latino-Americana de Integração (Aladi) voltado à eliminação de barreiras técnicas no comércio de higiene pessoal, perfumaria e cosméticos, sem alteração de alíquotas tarifárias.',
          '## Peso regional na balança comercial setorial',
          'Segundo o MDIC, o setor brasileiro exportou US$ 1,06 bilhão em 2025 (+20,1% anual e superávit de US$ 29,6 milhões), com 76,3% (~US$ 791 milhões) destinados aos parceiros da Aladi — liderados por Argentina (US$ 222 milhões), México (US$ 115 milhões), Colômbia (US$ 104 milhões), Chile (US$ 100 milhões) e Paraguai (US$ 73 milhões). A convergência atinge um mercado latino-americano estimado em mais de US$ 55 bilhões.',
          '## Ganho de eficiência cambial e competitividade para PMEs',
          'Ao extinguir o Certificado de Livre Venda, padronizar boas práticas de fabricação e substituir registros lentos por notificação simplificada após a adesão de pelo menos dois países (60 dias após notificação à Aladi), a medida encurta prazos de embarque e eleva a geração de divisas de mais de 3 mil indústrias brasileiras.',
        ],
      },
      en: {
        tag: 'Foreign Trade & Regional Economy',
        title:
          'Foreign Trade: Brazil Simplifies Cosmetics Exports to Latin America Under ALADI Accord',
        summary:
          'DinhEuro Synthesis: Domestic enactment of the ALADI technical accord trims non-tariff compliance costs across a US$ 55 billion regional market that absorbs 76.3% of Brazil’s cosmetics exports, boosting SME margins and FX inflows.',
        dateAuthor: 'Nov 18, 2026 • DinhEuro Editorial',
        source: 'Official reference: MDIC / MRE / Anvisa / ALADI',
        readingTime: '3 min read',
        keywords: [
          'brazil cosmetics exports',
          'aladi foreign trade agreement',
          'brazil trade balance 2026',
          'latin america trade mdic',
          'brazilian exports surplus',
        ],
        imageAlt:
          'Aerial view of a container port terminal and cargo vessel handling Brazilian exports to Latin America',
        fullContent: [
          'DinhEuro Editorial synthesis of the federal decree coordinated by MDIC, MRE, and Anvisa: Brazil became the first signatory to complete domestic ratification of the ALADI agreement removing technical barriers in personal care, perfumery, and cosmetics trade without altering customs tariffs.',
          '## Strategic weight in Brazil’s trade surplus',
          'MDIC data show Brazilian exports in the sector hit US$ 1.06 billion in 2025 (+20.1% YoY, delivering a US$ 29.6 million surplus), with 76.3% (~US$ 791 million) shipped to ALADI members led by Argentina (US$ 222M), Mexico (US$ 115M), Colombia (US$ 104M), Chile (US$ 100M), and Paraguay (US$ 73M) inside a regional market exceeding US$ 55 billion.',
          '## Faster shipments and lower overhead for exporters',
          'Eliminating the Certificate of Free Sale, harmonizing GMP rules, and adopting risk-based simplified notifications—taking operational effect 60 days after at least two countries notify ALADI—shortens time-to-market and boosts foreign-exchange earnings across over 3,000 Brazilian manufacturers.',
        ],
      },
      es: {
        tag: 'Comercio Exterior y Economía Regional',
        title:
          'Comercio Exterior: Brasil Simplifica la Exportación de Cosméticos hacia América Latina mediante Acuerdo de la Aladi',
        summary:
          'Síntesis DinhEuro: La internalización del acuerdo sanitario de la Aladi reduce costos no arancelarios en un mercado regional de US$ 55 mil millones que concentra el 76,3% de los envíos brasileños del rubro, impulsando a las PyMEs.',
        dateAuthor: '18/11/2026 • Redacción DinhEuro',
        source: 'Referencia oficial: MDIC / MRE / Anvisa / Aladi',
        readingTime: '3 min',
        keywords: [
          'exportacion cosmeticos brasil',
          'acuerdo aladi comercio exterior',
          'balanza comercial brasil 2026',
          'comercio america latina mdic',
          'exportaciones brasilenas superavit',
        ],
        imageAlt:
          'Vista aérea de terminal portuario de contenedores y buque de carga operando exportaciones brasileñas hacia América Latina',
        fullContent: [
          'Análisis de la Redacción DinhEuro sobre el decreto coordinado por el MDIC, MRE y Anvisa: Brasil se convirtió en el primer país signatario en internalizar el acuerdo de la Aladi que suprime obstáculos técnicos en higiene personal, perfumería y cosméticos sin modificar alícuotas arancelarias.',
          '## Peso regional en la balanza comercial',
          'Según el MDIC, el sector exportó US$ 1,06 mil millones en 2025 (+20,1% interanual y superávit de US$ 29,6 millones), con un 76,3% (~US$ 791 millones) absorbido por socios de la Aladi encabezados por Argentina (US$ 222M), México (US$ 115M), Colombia (US$ 104M), Chile (US$ 100M) y Paraguay (US$ 73M) en un mercado de más de US$ 55 mil millones.',
          '## Menor burocracia y competitividad exportadora',
          'La eliminación del Certificado de Libre Venta, la convergencia en buenas prácticas y la notificación sanitaria simplificada —vigente 60 días después de la ratificación de al menos dos países— agilizan despachos e incrementan la generación de divisas de más de 3 mil firmas brasileñas.',
        ],
      },
    },
  },
  {
    id: 'apec-2026-trump-xi-putin-shenzhen',
    isoDate: '2026-11-18',
    imageUrl: '/assets/aistudio/image_e7fa591e.png',
    translations: {
      pt: {
        tag: 'Geopolítica & Comércio Global',
        title:
          'Cúpula da APEC 2026: Trump, Xi Jinping e Putin Fazem Primeiro Contato na China Antes de Reunião Trilateral Histórica',
        summary:
          'Síntese DinhEuro: A agenda em Shenzhen envolvendo trégua tarifária de 2027, restrições a chips de IA e oferta energética coloca dólar, ouro, petróleo e fluxos agrícolas brasileiros no centro da precificação de risco global.',
        dateAuthor: '18/11/2026 • Redação DinhEuro',
        source: 'Referência institucional: Cúpula APEC 2026 • Shenzhen',
        readingTime: '3 min',
        keywords: [
          'trump xi putin apec 2026',
          'reunião trilateral china',
          'comércio global tarifas',
          'semicondutores inteligência artificial nvidia',
          'geopolítica e dólar hoje',
          'mercados globais shenzhen',
        ],
        imageAlt:
          'Donald Trump, Xi Jinping e Vladimir Putin durante encontro na Cúpula da APEC 2026 em Shenzhen, na China',
        fullContent: [
          'Síntese analítica da Redação DinhEuro sobre a agenda diplomática em Shenzhen: o encontro preliminar entre Donald Trump, Xi Jinping e Vladimir Putin na abertura da Cúpula da APEC 2026 concentrou atenções das mesas de câmbio e commodities antes da reunião trilateral.',
          '## Três vetores decisivos para os mercados globais',
          'Mesmo com duração curta prevista para o diálogo trilateral, três eixos dominam a formação de preços: (1) renovação ou ruptura da trégua tarifária EUA–China antes do vencimento no início de 2027, contrapondo protecionismo à defesa chinesa da OMC; (2) controles americanos sobre exportação de semicondutores avançados de IA e possíveis retaliações regulatórias de Pequim; e (3) negociações de segurança energética e conflitos na Ucrânia e no Irã, com reflexo imediato no petróleo e na busca por proteção em dólar e ouro.',
          '## Efeitos potenciais para o Brasil e o Mercosul',
          'Para a economia brasileira e o Ibovespa, eventuais concessões comerciais de compra agrícola entre Washington e Pequim podem alterar o prêmio de exportação da soja e do milho nacionais em 2027, enquanto o desfecho sobre tarifas e energia dita a direção do dólar comercial frente ao Real.',
        ],
      },
      en: {
        tag: 'Geopolitics & Global Trade',
        title:
          'APEC Summit 2026: Trump, Xi Jinping, and Putin Make First Contact in China Ahead of Historic Trilateral Meeting',
        summary:
          'DinhEuro Synthesis: Shenzhen talks spanning the early-2027 tariff truce, AI chip curbs, and global energy supply place the U.S. dollar, gold, crude oil, and Brazilian agricultural trade at the center of global risk pricing.',
        dateAuthor: 'Nov 18, 2026 • DinhEuro Editorial',
        source: 'Institutional reference: 2026 APEC Summit • Shenzhen',
        readingTime: '3 min read',
        keywords: [
          'trump xi putin apec 2026',
          'china trilateral summit',
          'global trade tariffs',
          'ai semiconductors nvidia',
          'geopolitics us dollar',
          'shenzhen global markets',
        ],
        imageAlt:
          'Donald Trump, Xi Jinping, and Vladimir Putin during a meeting at the 2026 APEC Summit in Shenzhen, China',
        fullContent: [
          'DinhEuro Editorial synthesis on the diplomatic agenda in Shenzhen: initial in-person exchanges among Donald Trump, Xi Jinping, and Vladimir Putin ahead of their trilateral summit at APEC 2026 put FX, bond, and commodity desks on high alert.',
          '## Three market-moving pillars in Shenzhen',
          'Investor focus centers on three cross-border risk catalysts: (1) avoiding renewed U.S.–China tariff escalation before the existing trade truce expires in early 2027; (2) export restrictions on advanced AI semiconductors and potential Chinese regulatory countermeasures; and (3) negotiations affecting Ukraine, Iran, and energy supply security, directly shaping oil benchmarks alongside safe-haven flows into gold and the U.S. dollar.',
          '## Spillover to Brazil and emerging markets',
          'For Brazil and Mercosur exporters, any bilateral U.S.–China agricultural purchase commitments could shift 2027 soybean and corn trade premiums, while tariff signals guide USD/BRL and emerging-market risk appetite.',
        ],
      },
      es: {
        tag: 'Geopolítica y Comercio Global',
        title:
          'Cumbre APEC 2026: Trump, Xi Jinping y Putin Tienen Primer Contacto en China Antes de Histórica Reunión Trilateral',
        summary:
          'Síntesis DinhEuro: La agenda en Shenzhen sobre la tregua arancelaria de 2027, chips de IA y seguridad energética sitúa al dólar, oro, petróleo y exportaciones agrícolas brasileñas en el centro del mercado global.',
        dateAuthor: '18/11/2026 • Redacción DinhEuro',
        source: 'Referencia institucional: Cumbre APEC 2026 • Shenzhen',
        readingTime: '3 min',
        keywords: [
          'trump xi putin apec 2026',
          'reunion trilateral china',
          'comercio global aranceles',
          'semiconductores inteligencia artificial',
          'geopolitica dolar mercados shenzhen',
        ],
        imageAlt:
          'Donald Trump, Xi Jinping y Vladimir Putin durante un encuentro en la Cumbre de la APEC 2026 en Shenzhen, China',
        fullContent: [
          'Síntesis analítica de la Redacción DinhEuro sobre la cumbre diplomática en Shenzhen: el primer encuentro presencial entre Donald Trump, Xi Jinping y Vladimir Putin en el marco de la APEC 2026 concentró la atención de las mesas de divisas y materias primas.',
          '## Tres ejes de impacto para los mercados financieros',
          'Las expectativas giran en torno a tres vectores: (1) evitar una nueva escalada arancelaria entre Washington y Pekín antes de que venza la tregua vigente a comienzos de 2027; (2) las restricciones sobre semiconductores avanzados de IA; y (3) negociaciones ligadas a Ucrania, Irán y el suministro energético global, con incidencia directa en el crudo, el oro y el dólar.',
          '## Efectos potenciales sobre Brasil y el Mercosur',
          'Eventuales compromisos agrícolas entre EE. UU. y China podrían modificar los premios de exportación de soja y maíz sudamericanos en 2027, condicionando el saldo comercial brasileño y el tipo de cambio USD/BRL.',
        ],
      },
    },
  },
];
