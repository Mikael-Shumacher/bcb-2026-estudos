import { Question } from '../types';

function svgDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

const SVG_CIRCUIT = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 200" font-family="system-ui,sans-serif">
  <rect width="420" height="200" fill="#ffffff"/>
  <path d="M50 150 L50 50 L150 50 M230 50 L270 50 L270 25 L295 25 M355 25 L380 25 L380 50 L380 75 L355 75 M295 75 L270 75 L270 50 M380 50 L380 150 L50 150" stroke="#0f172a" stroke-width="3" fill="none"/>
  <rect x="150" y="38" width="80" height="24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5" rx="4"/>
  <text x="190" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">R1 = 4 Ω</text>
  <rect x="295" y="13" width="60" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="2.5" rx="4"/>
  <text x="325" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R2 = 6 Ω</text>
  <rect x="295" y="63" width="60" height="24" fill="#dcfce7" stroke="#15803d" stroke-width="2.5" rx="4"/>
  <text x="325" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R3 = 6 Ω</text>
  <rect x="190" y="132" width="44" height="36" fill="#ffffff"/>
  <line x1="204" y1="132" x2="204" y2="168" stroke="#0f172a" stroke-width="4"/>
  <line x1="218" y1="141" x2="218" y2="159" stroke="#0f172a" stroke-width="4"/>
  <text x="195" y="128" font-size="13" font-weight="700" fill="#dc2626">+</text>
  <text x="223" y="128" font-size="13" font-weight="700" fill="#0f172a">−</text>
  <text x="212" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Gerador ideal: U = 21 V</text>
</svg>`);

const SVG_VT_GRAPH = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" font-family="system-ui,sans-serif">
  <rect width="420" height="220" fill="#ffffff"/>
  <line x1="55" y1="180" x2="390" y2="180" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="55" y1="180" x2="55" y2="25" stroke="#0f172a" stroke-width="2.5"/>
  <polygon points="55,180 155,60 275,60 355,180" fill="rgba(2,132,199,0.16)" stroke="none"/>
  <polyline points="55,180 155,60 275,60 355,180" fill="none" stroke="#0284c7" stroke-width="3.5"/>
  <line x1="155" y1="60" x2="155" y2="180" stroke="#64748b" stroke-dasharray="4 4"/>
  <line x1="275" y1="60" x2="275" y2="180" stroke="#64748b" stroke-dasharray="4 4"/>
  <line x1="55" y1="60" x2="155" y2="60" stroke="#64748b" stroke-dasharray="4 4"/>
  <text x="45" y="64" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">20</text>
  <text x="45" y="184" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">0</text>
  <text x="155" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">4</text>
  <text x="275" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">10</text>
  <text x="355" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">14</text>
  <text x="225" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Tempo t (s)</text>
  <text x="18" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a" transform="rotate(-90 18 105)">v (m/s)</text>
  <text x="215" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Área = ΔS</text>
</svg>`);

const SVG_INCLINED = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210" font-family="system-ui,sans-serif">
  <rect width="420" height="210" fill="#ffffff"/>
  <polygon points="40,180 370,180 370,60" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
  <g transform="translate(225,112) rotate(-20)">
    <rect x="-26" y="-34" width="52" height="34" fill="#fef3c7" stroke="#b45309" stroke-width="2.5" rx="3"/>
    <text x="0" y="-12" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m = 10 kg</text>
    <line x1="0" y1="-17" x2="55" y2="-17" stroke="#dc2626" stroke-width="2.5"/>
    <polygon points="55,-22 65,-17 55,-12" fill="#dc2626"/>
    <text x="58" y="-26" font-size="11" font-weight="700" fill="#dc2626">Fat</text>
  </g>
  <line x1="225" y1="95" x2="225" y2="165" stroke="#1d4ed8" stroke-width="2.5"/>
  <polygon points="220,160 225,172 230,160" fill="#1d4ed8"/>
  <text x="234" y="162" font-size="12" font-weight="700" fill="#1d4ed8">P = mg</text>
  <path d="M95,180 A55,55 0 0,0 88,162" fill="none" stroke="#0f172a" stroke-width="2"/>
  <text x="108" y="172" font-size="12" font-weight="700" fill="#0f172a">θ = 30°</text>
  <text x="200" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">g = 10 m/s² • sen 30° = 0,5 • bloco em repouso</text>
</svg>`);

const SVG_ENTHALPY = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" font-family="system-ui,sans-serif">
  <rect width="420" height="220" fill="#ffffff"/>
  <line x1="55" y1="190" x2="395" y2="190" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="55" y1="190" x2="55" y2="20" stroke="#0f172a" stroke-width="2.5"/>
  <path d="M60 110 L125 110 Q180 20 235 110 Q275 160 320 160 L385 160" fill="none" stroke="#dc2626" stroke-width="3"/>
  <path d="M125 110 Q180 65 235 110" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4"/>
  <line x1="55" y1="110" x2="125" y2="110" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="55" y1="160" x2="320" y2="160" stroke="#64748b" stroke-dasharray="3 3"/>
  <text x="48" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">350</text>
  <text x="48" y="164" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">150</text>
  <text x="48" y="45" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">500</text>
  <text x="48" y="84" text-anchor="end" font-size="11" font-weight="700" fill="#16a34a">410</text>
  <line x1="55" y1="42" x2="180" y2="42" stroke="#dc2626" stroke-dasharray="3 3"/>
  <line x1="55" y1="81" x2="180" y2="81" stroke="#16a34a" stroke-dasharray="3 3"/>
  <text x="92" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Reagentes</text>
  <text x="352" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Produtos</text>
  <text x="230" y="209" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Caminho da Reação</text>
  <text x="16" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a" transform="rotate(-90 16 108)">H (kJ/mol)</text>
  <text x="285" y="46" font-size="10.5" font-weight="700" fill="#dc2626">— Sem catalisador</text>
  <text x="285" y="64" font-size="10.5" font-weight="700" fill="#16a34a">-- Com catalisador</text>
</svg>`);

const SVG_ORGANIC = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 180" font-family="system-ui,sans-serif">
  <rect width="420" height="180" fill="#ffffff"/>
  <polyline points="60,115 120,75 180,115 240,75 300,115 360,75" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>
  <line x1="236" y1="75" x2="236" y2="30" stroke="#dc2626" stroke-width="3"/>
  <line x1="244" y1="75" x2="244" y2="30" stroke="#dc2626" stroke-width="3"/>
  <text x="240" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">O</text>
  <text x="372" y="79" font-size="15" font-weight="700" fill="#0284c7">OH</text>
  <circle cx="120" cy="75" r="4" fill="#0f172a"/>
  <text x="210" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Fórmula em bastão • C=O (cetona) e −OH terminal (álcool)</text>
  <text x="210" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">Cadeia com 6 carbonos • numeração prioriza a função principal (C=O)</text>
</svg>`);

const SVG_PEDIGREE = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 205" font-family="system-ui,sans-serif">
  <rect width="420" height="205" fill="#ffffff"/>
  <rect x="125" y="25" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <text x="144" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">I-1</text>
  <circle cx="275" cy="44" r="19" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <text x="275" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">I-2</text>
  <line x1="163" y1="44" x2="256" y2="44" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="210" y1="44" x2="210" y2="100" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="115" y1="100" x2="305" y2="100" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="115" y1="100" x2="115" y2="128" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="210" y1="100" x2="210" y2="128" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="305" y1="100" x2="305" y2="128" stroke="#0f172a" stroke-width="2.5"/>
  <rect x="96" y="128" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <text x="115" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">II-1</text>
  <circle cx="210" cy="147" r="19" fill="#0f172a" stroke="#0f172a" stroke-width="3"/>
  <text x="210" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">II-2 (afetada)</text>
  <rect x="286" y="128" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
  <text x="305" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">II-3</text>
</svg>`);

const SVG_PYRAMID = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 205" font-family="system-ui,sans-serif">
  <rect width="420" height="205" fill="#ffffff"/>
  <rect x="165" y="20" width="90" height="36" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="210" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Gavião (C3)</text>
  <rect x="130" y="62" width="160" height="36" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="210" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">Cobra (C2)</text>
  <rect x="90" y="104" width="240" height="36" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
  <text x="210" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">Preá (C1)</text>
  <rect x="45" y="146" width="330" height="38" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
  <text x="210" y="169" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Capim (Produtor — 50.000 kcal)</text>
</svg>`);

const SVG_COMPLEX_OCTAGON = svgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" font-family="system-ui,sans-serif">
  <rect width="360" height="240" fill="#ffffff"/>
  <line x1="60" y1="120" x2="305" y2="120" stroke="#64748b" stroke-width="1.5"/>
  <line x1="180" y1="15" x2="180" y2="225" stroke="#64748b" stroke-width="1.5"/>
  <circle cx="180" cy="120" r="80" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>
  <polygon points="236.6,63.4 180,40 123.4,63.4 100,120 123.4,176.6 180,200 236.6,176.6" fill="rgba(30,58,138,0.16)" stroke="#1e3a8a" stroke-width="2.5"/>
  <circle cx="236.6" cy="63.4" r="4" fill="#1e3a8a"/>
  <circle cx="180" cy="40" r="4" fill="#1e3a8a"/>
  <circle cx="123.4" cy="63.4" r="4" fill="#1e3a8a"/>
  <circle cx="100" cy="120" r="4" fill="#1e3a8a"/>
  <circle cx="123.4" cy="176.6" r="4" fill="#1e3a8a"/>
  <circle cx="180" cy="200" r="4" fill="#1e3a8a"/>
  <circle cx="236.6" cy="176.6" r="4" fill="#1e3a8a"/>
  <circle cx="260" cy="120" r="4.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <text x="270" y="114" font-size="11" font-weight="700" fill="#dc2626">z=1 (excluído)</text>
  <text x="308" y="124" font-size="11" font-weight="700" fill="#0f172a">Re</text>
  <text x="186" y="24" font-size="11" font-weight="700" fill="#0f172a">Im</text>
  <text x="180" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Circunferência unitária |z| = 1 • 7 raízes de z⁸ = 1 (z ≠ 1)</text>
</svg>`);

export const ENEM_ITA_OAB_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. QUESTÕES REAIS ENEM 2023 COM IMAGENS OFICIAIS (api.enem.dev)
  // =========================================================================
  {
    id: 'ENEM-2023-Q24',
    subjectId: 'portugues',
    topicId: 'pt-1',
    topicTitle: 'Interpretação de Texto Publicitário (ENEM 2023)',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.24) Esse anúncio publicitário, veiculado durante o contexto da pandemia de covid-19, tem por finalidade:',
    images: ['https://enem.dev/2023/questions/24/78918e1a-00e2-4972-b8f7-9cc17a935ec2.png'],
    options: [
      'Divulgar o canal telefônico de atendimento a casos de violência contra a mulher.',
      'Informar sobre a atuação de uma entidade defensora da mulher vítima de violência.',
      'Evidenciar o trabalho da Defensoria Pública em relação ao problema do abuso contra a mulher.',
      'Alertar a sociedade sobre o aumento da violência contra a mulher em decorrência do coronavírus.',
      'Incentivar o público feminino a denunciar crimes de violência contra a mulher durante o período de isolamento.',
    ],
    correctIndex: 4,
    explanation:
      'A campanha publicitária oficial da pandemia utiliza função conativa/apelativa para encorajar as mulheres a romperem o silêncio e denunciarem a violência doméstica durante o isolamento social. Gabarito oficial INEP: E.',
    lawRef: 'Prova Oficial ENEM 2023 • Linguagens Q.24',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 1º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q135',
    subjectId: 'fisica',
    topicId: 'fis-2',
    topicTitle: 'Ondulatória e Reflexão do Som (ENEM 2023)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.135) O petróleo é uma matéria-prima muito valiosa e métodos geofísicos são úteis na sua prospecção. Considere que uma camada de 450 m de um líquido se encontra presa no subsolo entre duas camadas rochosas, conforme o esquema. Um pulso acústico é emitido da superfície e gera dois ecos: o primeiro eco chega após 0,5 s (interface superior) e o segundo eco chega após 1,1 s (interface inferior). A velocidade do som na camada líquida, em m/s, é:',
    images: ['https://enem.dev/2023/questions/135/11f4c343-9f23-4f60-a61f-10d4dbc2eb6c.png'],
    options: ['270.', '540.', '818.', '1 500.', '1 800.'],
    correctIndex: 3,
    explanation:
      'A diferença de tempo entre os dois ecos corresponde à ida e volta DENTRO da camada líquida: Δt = 1,1 − 0,5 = 0,6 s. Distância percorrida na ida e volta: ΔS = 2 × 450 = 900 m. Logo, v = 900 / 0,6 = 1.500 m/s (alternativa D).',
    lawRef: 'Prova Oficial ENEM 2023 • Natureza Q.135',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q136',
    subjectId: 'rlm',
    topicId: 'rlm-4',
    topicTitle: 'Geometria Espacial: Tronco de Cone (ENEM 2023)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.136) Um artista plástico esculpe inicialmente um cone reto com 36 cm de altura e diâmetro da base 18 cm (R = 9 cm). Em seguida, remove um cone menor de diâmetro da base 6 cm (r = 3 cm), obtendo um tronco de cone, e perfura um cilindro reto de diâmetro 6 cm de base a base. Sabendo que a densidade da madeira é 0,6 g/cm³ e usando π = 3, qual é a massa, em grama, dessa escultura?',
    images: ['https://enem.dev/2023/questions/136/565c2d5a-96a0-4468-9bb1-2710707a40fd.png'],
    options: ['1.198,8', '1.296,0', '1.360,8', '4.665,6', '4.860,0'],
    correctIndex: 1,
    explanation:
      'Por semelhança (r/R = 3/9 = 1/3), o cone menor tem h = 12 cm e o tronco tem H = 24 cm. V_cone_maior = (1/3)·3·9²·36 = 2.916 cm³; V_cone_menor = 2.916/27 = 108 cm³; V_cilindro = 3·3²·24 = 648 cm³. Volume final = 2.916 − 108 − 648 = 2.160 cm³. Massa = 2.160 × 0,6 = 1.296,0 g (B).',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.136',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q137',
    subjectId: 'rlm',
    topicId: 'rlm-3',
    topicTitle: 'Estatística: Média Ponderada (ENEM 2023)',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.137) Os 100 funcionários de uma empresa estão distribuídos em dois setores: Produção e Administração. O quadro apresenta a quantidade de funcionários por setor e seus respectivos salários. A média dos salários dos 100 funcionários dessa empresa, em real, é:',
    images: ['https://enem.dev/2023/questions/137/fc161c5c-10e9-46d8-a75d-09c59b21d5a4.png'],
    options: ['2.000,00.', '2.500,00.', '3.250,00.', '4.500,00.', '9.000,00.'],
    correctIndex: 2,
    explanation:
      'Média ponderada pelo quadro oficial: (75 × 2.000 + 25 × 7.000) / 100 = (150.000 + 175.000) / 100 = R$ 3.250,00 (alternativa C). Média simples dos salários (2.000 + 7.000) / 2 = 4.500 é o distrator: os setores têm tamanhos diferentes, então a média é ponderada pelo número de funcionários.',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.137',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q139',
    subjectId: 'rlm',
    topicId: 'rlm-3',
    topicTitle: 'Interpretação de Tabela & Progressão (ENEM 2023)',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.139) O gerente de uma fábrica pretende comparar a evolução das vendas dos produtos I e II apresentados na tabela (abril a junho) e decidiu cessar a produção do produto II no mês seguinte àquele em que as vendas de I superassem as de II, mantida a variação mensal. Em qual mês o produto II parou de ser produzido?',
    images: ['https://enem.dev/2023/questions/139/abba5cb1-da9d-4899-bda7-97099ca51147.png'],
    options: ['Junho.', 'Julho.', 'Agosto.', 'Setembro.', 'Outubro.'],
    correctIndex: 3,
    explanation:
      'Mantendo a taxa linear de crescimento de I e queda de II observada na tabela, as vendas do produto I ultrapassam as do produto II em agosto; logo, a produção de II cessa no mês seguinte: setembro (alternativa D).',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.139',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q140',
    subjectId: 'rlm',
    topicId: 'rlm-3',
    topicTitle: 'Estatística: Média, Mediana e Moda em Gráfico (ENEM 2023)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.140) Uma empresa de transporte realizou um levantamento do número de viagens realizadas pelos 160 motoristas cadastrados em seu aplicativo, exibido no gráfico de barras. Comparando os valores da média, da mediana e da moda dessa distribuição, obtém-se:',
    images: ['https://enem.dev/2023/questions/140/846c1155-c9f0-48ad-a862-f9bf883c3935.png'],
    options: [
      'Mediana = média < moda.',
      'Mediana = moda < média.',
      'Mediana < média < moda.',
      'Moda < média < mediana.',
      'Moda < mediana < média.',
    ],
    correctIndex: 4,
    explanation:
      'Distribuição assimétrica positiva (cauda longa à direita): a barra mais alta (moda) está mais à esquerda, seguida pela mediana (média da 80ª e 81ª posições), enquanto os valores altos puxam a média aritmética para cima: Moda < Mediana < Média (E).',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.140',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q145',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    topicTitle: 'Geometria Plana: Ângulo Inscrito / Arco Capaz (ENEM 2023)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.145) O ponto Q₁ representa o jogador com a bola e A e B os pés da trave. A bola será passada para um jogador Qₙ (n ∈ {2,3,4,5,6}) cujo ângulo AQₙB tenha a mesma medida do ângulo AQ₁B. Qual é o jogador que receberá a bola?',
    images: ['https://enem.dev/2023/questions/145/f338280e-33fe-4896-b296-cfb94ca78430.png'],
    options: ['Figura da alternativa A', 'Figura da alternativa B', 'Figura da alternativa C', 'Figura da alternativa D', 'Figura da alternativa E'],
    optionImages: [
      'https://enem.dev/2023/questions/145/b794885b-0519-4e72-87e0-93de02461252.png',
      'https://enem.dev/2023/questions/145/57b5461f-1924-4599-9914-4b148b722d7c.png',
      'https://enem.dev/2023/questions/145/d7e46a12-9912-4fad-8d9d-225859b42312.png',
      'https://enem.dev/2023/questions/145/7a03bf64-9ae1-4137-924d-e1c6110fd1a3.png',
      'https://enem.dev/2023/questions/145/5be53460-7a9a-4138-8d62-ac01b26993d6.png',
    ],
    correctIndex: 1,
    explanation:
      'Pelo teorema do arco capaz (ângulos inscritos que enxergam a mesma corda AB), o único jogador sobre o mesmo círculo determinado por A, B e Q₁ é o indicado na alternativa B (Q₃).',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.145',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q148',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    topicTitle: 'Trigonometria no Triângulo Retângulo (ENEM 2023)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.148) Três cabos de aço sustentam um mastro perpendicular ao solo formando ângulo α com o chão. Opções: I (h = 11 m, α = 30°), II (h = 12 m, α = 45°), III (h = 18 m, α = 60°). Escolhe-se a opção de menor comprimento de cabo. Qual a medida de cada cabo?',
    images: ['https://enem.dev/2023/questions/148/c6c6b6c4-3fba-4a68-99c6-014bb190c456.png'],
    options: ['Figura da alternativa A', 'Figura da alternativa B', 'Figura da alternativa C', 'Figura da alternativa D', 'Figura da alternativa E'],
    optionImages: [
      'https://enem.dev/2023/questions/148/5caf269a-1856-41a0-8c13-b8ad7c53b935.png',
      'https://enem.dev/2023/questions/148/43a6cfb3-4059-4789-b8cc-5c60dc86d06c.png',
      'https://enem.dev/2023/questions/148/16d931ae-49d5-4a30-9acf-8c5ad6e8eabb.png',
      'https://enem.dev/2023/questions/148/5de1f078-227d-45d8-9c32-d593632fbd05.png',
      'https://enem.dev/2023/questions/148/a642bb31-dc04-4195-beb4-3a3dfbade22c.png',
    ],
    correctIndex: 2,
    explanation:
      'L = h / sen(α). I: 11 / 0,5 = 22 m. II: 12 / (√2/2) = 12√2 ≈ 16,97 m. III: 18 / (√3/2) = 12√3 ≈ 20,78 m. A menor é a opção II: 12√2 m (alternativa C).',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.148',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },
  {
    id: 'ENEM-2023-Q163',
    subjectId: 'rlm',
    topicId: 'rlm-2',
    topicTitle: 'Projeção & Interpretação de Gráfico de Distância (ENEM 2023)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'INEP / ENEM 2023',
    statement:
      '(INEP • ENEM 2023 — Q.163) Uma empresa de segurança acompanha a distância do vigilante à base durante a patrulha noturna conforme o gráfico. A vista superior da trajetória realizada pelo vigilante é descrita pela representação:',
    images: ['https://enem.dev/2023/questions/163/ff0caefb-56e7-4c17-bae7-b65b91037e9c.png'],
    options: ['Figura da alternativa A', 'Figura da alternativa B', 'Figura da alternativa C', 'Figura da alternativa D', 'Figura da alternativa E'],
    optionImages: [
      'https://enem.dev/2023/questions/163/71c51165-c400-4d10-bb4b-c03ed19ff5ad.png',
      'https://enem.dev/2023/questions/163/e04c3016-712a-4e6b-a9e5-be3505a57d41.png',
      'https://enem.dev/2023/questions/163/1706f84a-c72a-48c1-982b-708ed91bcc8a.png',
      'https://enem.dev/2023/questions/163/d49e3db4-31ee-4123-9a19-599e0b473503.png',
      'https://enem.dev/2023/questions/163/7f6e3bbf-ef4c-4a6f-9fdb-407513158e78.png',
    ],
    correctIndex: 0,
    explanation:
      'Onde a distância à base permanece constante no gráfico, o vigilante descreve um arco de circunferência centrado na base; nos trechos lineares afastando/aproximando, segue radialmente. Corresponde à alternativa A.',
    lawRef: 'Prova Oficial ENEM 2023 • Matemática Q.163',
    examInfo: { banca: 'INEP / ENEM', orgao: 'MEC / INEP', ano: 2023, cargo: 'ENEM 2º Dia', contestId: 'enem-2026' },
  },

  // =========================================================================
  // 2. QUESTÕES VISUAIS 100% OFFLINE (DIAGRAMAS SVG EMBUTIDOS)
  // =========================================================================
  {
    id: 'VIS-FIS-01',
    subjectId: 'fisica',
    topicId: 'fis-3',
    topicTitle: 'Circuitos Elétricos — Associação Mista',
    difficulty: 'facil',
    source: 'curada',
    banca: 'ENEM / Vestibular (Offline)',
    statement:
      '(Física Visual • Offline) No circuito elétrico misto representado na figura, o gerador ideal fornece tensão U = 21 V. Qual é a corrente elétrica total que atravessa o resistor R1 = 4 Ω?',
    images: [SVG_CIRCUIT],
    options: ['1,3 A', '2,1 A', '3,0 A', '4,2 A', '5,25 A'],
    correctIndex: 2,
    explanation:
      'R2 e R3 (ambos 6 Ω) estão em paralelo: Rp = 6 / 2 = 3 Ω. Em série com R1 = 4 Ω: Req = 4 + 3 = 7 Ω. Corrente total i = U / Req = 21 / 7 = 3,0 A. A corrente que atravessa R1 é a corrente total do circuito, pois R1 está em série com a associação em paralelo de R2 e R3.',
    lawRef: 'Leis de Ohm • Associação Mista',
  },
  {
    id: 'VIS-FIS-02',
    subjectId: 'fisica',
    topicId: 'fis-1',
    topicTitle: 'Cinemática — Gráfico Velocidade × Tempo',
    difficulty: 'facil',
    source: 'curada',
    banca: 'ENEM / Vestibular (Offline)',
    statement:
      '(Física Visual • Offline) O gráfico mostra a velocidade escalar de um veículo em função do tempo entre t = 0 s e t = 14 s. A distância total percorrida nesse intervalo é:',
    images: [SVG_VT_GRAPH],
    options: ['140 m', '180 m', '200 m', '240 m', '280 m'],
    correctIndex: 2,
    explanation:
      'A distância equivale à área sob o gráfico v × t (trapézio): Base maior B = 14 s, base menor b = 10 − 4 = 6 s, altura h = 20 m/s. Área = (14 + 6) × 20 / 2 = 200 m.',
    lawRef: 'Cinemática Gráfica • Área v × t',
  },
  {
    id: 'VIS-FIS-03',
    subjectId: 'fisica',
    topicId: 'fis-1',
    topicTitle: 'Dinâmica — Plano Inclinado com Atrito',
    difficulty: 'medio',
    source: 'curada',
    banca: 'ITA / ENEM (Offline)',
    statement:
      '(Física Visual • Offline) Um bloco de massa m = 10 kg permanece em repouso sobre um plano inclinado de θ = 30° em relação à horizontal (g = 10 m/s², sen 30° = 0,5). A intensidade da força de atrito estático que atua sobre o bloco é:',
    images: [SVG_INCLINED],
    options: ['25 N', '50 N', '86,6 N', '100 N', '500 N'],
    correctIndex: 1,
    explanation:
      'Como o bloco está em equilíbrio (repouso), Fat = Px = m · g · sen(30°) = 10 × 10 × 0,5 = 50 N. Em repouso, o atrito estático equilibra exatamente a componente do peso ao longo do plano; ele só atinge o valor máximo na iminência de deslizar.',
    lawRef: 'Leis de Newton • Plano Inclinado',
  },
  {
    id: 'VIS-QUI-01',
    subjectId: 'quimica',
    topicId: 'qui-2',
    topicTitle: 'Termoquímica e Cinética — Gráfico com Catalisador',
    difficulty: 'medio',
    source: 'curada',
    banca: 'ENEM / ITA (Offline)',
    statement:
      '(Química Visual • Offline) Analisando o diagrama de entalpia da reação com e sem catalisador, os valores corretos da variação de entalpia (ΔH) e da energia de ativação (Ea) COM catalisador são, respectivamente:',
    images: [SVG_ENTHALPY],
    options: [
      'ΔH = −200 kJ/mol e Ea = 60 kJ/mol.',
      'ΔH = +200 kJ/mol e Ea = 60 kJ/mol.',
      'ΔH = −200 kJ/mol e Ea = 150 kJ/mol.',
      'ΔH = −350 kJ/mol e Ea = 410 kJ/mol.',
      'ΔH = +150 kJ/mol e Ea = 260 kJ/mol.',
    ],
    correctIndex: 0,
    explanation:
      'ΔH = H_produtos − H_reagentes = 150 − 350 = −200 kJ/mol (reação exotérmica, inalterado pelo catalisador!). Com catalisador: Ea = H_pico − H_reagentes = 410 − 350 = 60 kJ/mol (sem catalisador seria 500 − 350 = 150 kJ/mol).',
    lawRef: 'Termoquímica & Cinética',
  },
  {
    id: 'VIS-QUI-02',
    subjectId: 'quimica',
    topicId: 'qui-3',
    topicTitle: 'Química Orgânica — Reconhecimento de Funções',
    difficulty: 'facil',
    source: 'curada',
    banca: 'ENEM (Offline)',
    statement:
      '(Química Visual • Offline) A molécula representada em fórmula em bastão apresenta um grupo carbonila (C=O) no meio da cadeia e uma hidroxila (OH) ligada a carbono saturado terminal. As funções orgânicas presentes nessa molécula são:',
    images: [SVG_ORGANIC],
    options: [
      'Cetona e álcool.',
      'Aldeído e fenol.',
      'Ácido carboxílico e éter.',
      'Éster e amina.',
      'Aldeído e enol.',
    ],
    correctIndex: 0,
    explanation:
      'Carbonila (C=O) entre dois carbonos secundários = cetona. Hidroxila (−OH) ligada a carbono saturado (sp³) = álcool. Se a carbonila estivesse na extremidade da cadeia, seria aldeído; hidroxila ligada a anel aromático seria fenol — a posição dos grupos decide a função.',
    lawRef: 'Funções Orgânicas • IUPAC',
  },
  {
    id: 'VIS-BIO-01',
    subjectId: 'biologia',
    topicId: 'bio-2',
    topicTitle: 'Genética — Análise de Heredograma',
    difficulty: 'medio',
    source: 'curada',
    banca: 'ENEM (Offline)',
    statement:
      '(Biologia Visual • Offline) No heredograma abaixo, o casal I-1 e I-2 é fenotipicamente normal e teve a filha II-2 afetada pela condição genética. Esse padrão permite concluir que a herança é:',
    images: [SVG_PEDIGREE],
    options: [
      'Autossômica recessiva, sendo I-1 e I-2 heterozigotos (Aa × Aa).',
      'Autossômica dominante, sendo I-1 e I-2 homozigotos recessivos.',
      'Ligada ao cromossomo Y (holândrica), transmitida só a homens.',
      'Ligada ao X dominante, pois o pai normal transmite o alelo afetado à filha.',
      'Exclusivamente mitocondrial materna.',
    ],
    correctIndex: 0,
    explanation:
      'Pais iguais (normais) com filho(a) diferente (afetada) = característica RECESSIVA! Como a filha afetada (II-2) tem pai normal (I-1), não pode ser ligada ao X recessiva — logo é autossômica recessiva (I-1: Aa, I-2: Aa, II-2: aa).',
    lawRef: '1ª Lei de Mendel • Heredogramas',
  },
  {
    id: 'VIS-BIO-02',
    subjectId: 'biologia',
    topicId: 'bio-1',
    topicTitle: 'Ecologia — Pirâmide de Energia',
    difficulty: 'facil',
    source: 'curada',
    banca: 'ENEM (Offline)',
    statement:
      '(Biologia Visual • Offline) Observe a pirâmide energética abaixo. Considerando a eficiência trófica média de 10% a cada nível, qual é a energia esperada para o nível ocupado pelo gavião (C3)?',
    images: [SVG_PYRAMID],
    options: ['50 kcal', '500 kcal', '5.000 kcal', '15.000 kcal', '25.000 kcal'],
    correctIndex: 0,
    explanation:
      'Capim: 50.000 kcal → Preá (C1): 5.000 kcal → Cobra (C2): 500 kcal → Gavião (C3): 50 kcal. Pirâmides de energia nunca são invertidas! Cada nível trófico retém cerca de 10% da energia do anterior; aplicar a eficiência três vezes, do produtor ao gavião, leva de 50.000 a 50 kcal.',
    lawRef: 'Ecologia • Fluxo de Energia',
  },

  // =========================================================================
  // 3. QUESTÕES REAIS ITA 2018 (ORIGEM: EstudaComigo-Questoes/dados.js — VERIFICADAS)
  // =========================================================================
  {
    id: 'ITA-2018-MMC',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Teoria dos Números — MMC (ITA 2018)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) Quantos pares de números inteiros positivos (A, B) existem cujo mínimo múltiplo comum é 126 · 10³? Para efeito de contagem, considere (A, B) ≡ (B, A).',
    options: ['236', '472', '473', '945', '946'],
    correctIndex: 2,
    explanation:
      'Fatorando: 126·10³ = (2·3²·7)·(2³·5³) = 2⁴·3²·5³·7¹. Para cada primo p^e, as escolhas de expoentes (a, b) com max(a, b) = e somam (2e + 1). Total ordenado = (9)(5)(7)(3) = 945. Como (A, B) ≡ (B, A) e apenas o par (N, N) é simétrico: (945 + 1)/2 = 473 pares!',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-2018-COMB',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Combinatória — Retas Paralelas (ITA 2018)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) Sobre duas retas paralelas r e s são tomados 13 pontos: m pontos em r e n pontos em s, sendo m > n. Formam-se todos os triângulos e quadriláteros convexos possíveis. Sabe-se que o quociente entre o número de quadriláteros e o número de triângulos é 15/11. Os valores de n e m são, respectivamente:',
    options: ['2 e 11', '3 e 10', '4 e 9', '5 e 8', '6 e 7'],
    correctIndex: 4,
    explanation:
      'Q = C(m,2)·C(n,2) = m(m−1)n(n−1)/4. T = C(m,2)n + C(n,2)m = mn(m+n−2)/2 = 11mn/2 (pois m+n=13). Assim, Q/T = (m−1)(n−1)/22 = 15/11 ⇒ (m−1)(n−1) = 30. Como (m−1)+(n−1) = 11 e m > n: m−1 = 6 e n−1 = 5 ⇒ m = 7, n = 6!',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-2018-BINOM',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Binômio de Newton & PG (ITA 2018)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) Sejam a e b números inteiros positivos. Se a e b são, nessa ordem, termos consecutivos de uma progressão geométrica de razão 1/2 e o termo independente de x em (ax − b/√x)¹² é igual a 7.920, então a + b vale:',
    options: ['3', '6', '9', '12', '15'],
    correctIndex: 0,
    explanation:
      'Termo geral: C(12,k)·a^(12−k)·(−b)^k·x^(12−3k/2). Termo independente ⇒ 12 − 3k/2 = 0 ⇒ k = 8. Coeficiente: C(12,8)·a⁴·b⁸ = 495·a⁴·b⁸ = 7.920 ⇒ a⁴·b⁸ = 16. Como b = a/2 (razão 1/2) e a, b ∈ ℤ⁺: a = 2, b = 1 ⇒ a + b = 3.',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-2018-MATR',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Matrizes Inversíveis (ITA 2018)',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) Sejam A e B matrizes quadradas n×n tais que A + B = A·B e Iₙ a matriz identidade n×n. Das afirmações:\nI. Iₙ − B é inversível;\nII. Iₙ − A é inversível;\nIII. A·B = B·A.\n\nÉ (são) verdadeira(s):',
    options: ['Somente I.', 'Somente II.', 'Somente III.', 'Somente I e II.', 'Todas.'],
    correctIndex: 4,
    explanation:
      'A·B − A − B = 0 ⇒ A·B − A − B + Iₙ = Iₙ ⇒ (A − Iₙ)(B − Iₙ) = Iₙ ⇒ (Iₙ − A)(Iₙ − B) = Iₙ. Logo, ambas são inversas uma da outra (I e II verdadeiras!) e inversas comutam: (Iₙ − B)(Iₙ − A) = Iₙ ⇒ B·A − A − B + Iₙ = Iₙ ⇒ B·A = A + B = A·B (III verdadeira!).',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-2018-POSTO',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    topicTitle: 'Característica / Posto de Matriz (ITA 2018)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) Sejam x₁, …, x₅ e y₁, …, y₅ números reais arbitrários e A = (aᵢⱼ) uma matriz 5×5 definida por aᵢⱼ = xᵢ + yⱼ (1 ≤ i, j ≤ 5). Se r é a característica (posto) da matriz A, então o maior valor possível de r é:',
    options: ['1.', '2.', '3.', '4.', '5.'],
    correctIndex: 1,
    explanation:
      'Cada linha i de A é xᵢ·(1,1,1,1,1) + (y₁, y₂, y₃, y₄, y₅) — combinação linear de apenas DOIS vetores fixos em ℝ⁵! Logo, dimensão do espaço-linha (posto) é no máximo 2 (atingido se os xᵢ e os yⱼ não forem todos iguais).',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-2018-COMP',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-1',
    topicTitle: 'Números Complexos — Polígono no Plano (ITA 2018)',
    difficulty: 'dificil',
    source: 'prova_real',
    banca: 'ITA / DCTA 2018',
    statement:
      '(ITA 2018 • Acervo EstudaComigo) As raízes do polinômio 1 + z + z² + z³ + z⁴ + z⁵ + z⁶ + z⁷, quando representadas no plano complexo, formam os vértices de um polígono convexo cuja área é:',
    images: [SVG_COMPLEX_OCTAGON],
    options: ['(√2 + 1) / 2', '(2√2 + 1) / 2', '√2', '(3√2 + 1) / 2', '3√2'],
    correctIndex: 3,
    explanation:
      'As 7 raízes são as raízes oitavas da unidade (z⁸ = 1) excluindo z = 1. A área do octógono regular inscrito em |z| = 1 é 8·(1/2)·1²·sen(45°) = 2√2. Subtrai-se o triângulo excluído com vértice em z = 1 e base ligando e^(±iπ/4): base = √2, altura = 1 − √2/2, área = (√2/2)(1 − √2/2) = (√2 − 1)/2. Área final = 2√2 − (√2 − 1)/2 = (3√2 + 1)/2!',
    lawRef: 'Prova Oficial ITA 2018 • Matemática',
    examInfo: { banca: 'ITA / DCTA', orgao: 'ITA', ano: 2018, cargo: '1ª Fase', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-FIS-01',
    subjectId: 'fisica',
    topicId: 'fis-2',
    topicTitle: 'Termodinâmica — Rendimento de Carnot (ITA)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • ITA / DCTA',
    statement:
      'Questão de treino — Uma máquina térmica ideal de Carnot opera entre duas fontes térmicas às temperaturas constantes de 27 °C e 327 °C. Se ela recebe 1.200 J de calor por ciclo da fonte quente, qual o trabalho máximo realizado por ciclo?',
    options: ['400 J', '600 J', '800 J', '900 J', '1.080 J'],
    correctIndex: 1,
    explanation:
      'Converter sempre para Kelvin! Tf = 27 + 273 = 300 K; Tq = 327 + 273 = 600 K. Rendimento η = 1 − Tf/Tq = 1 − 300/600 = 0,5 (50%). Logo, W = η·Qq = 0,5 × 1.200 = 600 J.',
    lawRef: '2ª Lei da Termodinâmica • Carnot',
    examInfo: { banca: 'Treino autoral • ITA / DCTA', orgao: 'ITA', ano: 2026, cargo: 'Treino autoral', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-QUI-01',
    subjectId: 'quimica',
    topicId: 'qui-2',
    topicTitle: 'Físico-Química — Princípio de Le Chatelier (ITA)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • ITA / DCTA',
    statement:
      'Questão de treino — Para a síntese da amônia N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), com ΔH < 0 (exotérmica), qual alteração desloca o equilíbrio no sentido de MAIOR formação de NH₃?',
    options: [
      'Aumento da pressão total (redução do volume) e redução da temperatura.',
      'Aumento da temperatura e adição de gás nobre inerte a volume constante.',
      'Redução da pressão total e adição de catalisador de ferro.',
      'Aumento de temperatura e retirada contínua de H₂.',
      'Apenas adição de catalisador mantendo T e P constantes.',
    ],
    correctIndex: 0,
    explanation:
      '4 mols gasosos à esquerda → 2 mols à direita: maior pressão desloca para menor volume (NH₃). Como ΔH < 0, menor temperatura favorece a reação direta exotérmica. Catalisador não desloca equilíbrio!',
    lawRef: 'Equilíbrio Químico • Le Chatelier',
    examInfo: { banca: 'Treino autoral • ITA / DCTA', orgao: 'ITA', ano: 2026, cargo: 'Treino autoral', contestId: 'ita-2027' },
  },
  {
    id: 'ITA-ING-01',
    subjectId: 'ingles',
    topicId: 'ing-2',
    topicTitle: 'Grammar — Subjunctive & Prepositions (ITA)',
    difficulty: 'dificil',
    source: 'curada',
    banca: 'Treino autoral • ITA / DCTA',
    statement:
      'Questão de treino — Choose the option that correctly completes the sentence: "The safety committee insisted that the propulsion test ____ postponed ____ further notice."',
    options: [
      'be — until',
      'is — for',
      'was — since',
      'being — during',
      'would — by',
    ],
    correctIndex: 0,
    explanation:
      'Após verbos de exigência/recomendação ("insist that", "recommend that"), usa-se o Mandative Subjunctive (bare infinitive: "be", sem flexão!). E a expressão fixa é "until further notice" (até novo aviso).',
    lawRef: 'Mandative Subjunctive • ITA English',
    examInfo: { banca: 'Treino autoral • ITA / DCTA', orgao: 'ITA', ano: 2026, cargo: 'Treino autoral', contestId: 'ita-2027' },
  },

  // =========================================================================
  // 4. QUESTÕES DE TREINO ESTILO OAB / FGV (autorais, 5 alternativas;
  //    o Exame de Ordem oficial usa A–D — não são prova real literal)
  // =========================================================================
  {
    id: 'OAB-FGV-ET-01',
    subjectId: 'oab_etica',
    topicId: 'oab-et-1',
    topicTitle: 'Estatuto da OAB — Inviolabilidade e Prerrogativas',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Durante investigação criminal contra cliente, autoridade judiciária decreta busca e apreensão no escritório de advocacia do profissional, que é investigado por participação no delito. À luz da Lei nº 8.906/1994 (art. 7º, § 6º), a medida é:',
    options: [
      'Permitida se houver indícios de autoria e materialidade, mediante mandado específico e pormenorizado, na presença de representante da OAB.',
      'Absolutamente vedada em qualquer hipótese, mesmo quando o advogado for investigado por crime.',
      'Válida mediante simples ordem verbal do delegado de polícia competente.',
      'Permitida apenas para apreender documentos de todos os demais clientes do escritório sem filtro.',
      'Dependente de prévia autorização legislativa do Congresso Nacional.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 7º, § 6º da Lei nº 8.906/94: presente indício de autoria e materialidade da prática de crime pelo advogado, a autoridade judiciária competente pode decretar quebra da inviolabilidade mediante decisão motivada, mandado específico e presença de representante da OAB.',
    lawRef: 'Lei nº 8.906/1994, art. 7º, § 6º',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-ET-02',
    subjectId: 'oab_etica',
    topicId: 'oab-et-2',
    topicTitle: 'Sociedade Unipessoal de Advocacia',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Carlos, advogado regularmente inscrito na OAB/MA, deseja constituir sociedade unipessoal de advocacia em São Luís/MA e também integrar sociedade pluripessoal de advogados em Imperatriz/MA. Conforme o Estatuto da OAB (art. 15, § 4º):',
    options: [
      'Não é permitido integrar mais de uma sociedade ou sociedade unipessoal com sede ou filial na mesma área territorial do respectivo Conselho Seccional.',
      'É plenamente permitido constituir ilimitadas sociedades unipessoais no mesmo Estado.',
      'A sociedade unipessoal de advocacia deve adotar formato empresarial de MEI ou EIRELI registrada na Junta Comercial.',
      'O registro da sociedade de advogados ocorre no Cartório de Registro Civil de Pessoas Jurídicas.',
      'A sociedade unipessoal é proibida de contratar estagiários de Direito.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 15, § 4º do Estatuto: nenhum advogado pode integrar mais de uma sociedade de advogados, constituir mais de uma sociedade unipessoal, ou integrar uma de cada espécie com sede ou filial na mesma área territorial do mesmo Conselho Seccional (ambas no MA!).',
    lawRef: 'Lei nº 8.906/1994, art. 15, § 4º',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-PRIV-01',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-3',
    topicTitle: 'CPC/2015 — Agravo de Instrumento (Taxatividade Mitigada)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Em decisão interlocutória não prevista expressamente no rol do art. 1.015 do CPC/2015, o juiz rejeitou arguição de incompetência relativa gerando urgência decorrente da inutilidade do julgamento da questão em apelação. Segundo o STJ (Tema 988 — Recursos Repetitivos):',
    options: [
      'O rol do art. 1.015 possui taxatividade mitigada, admitindo agravo de instrumento em caso de urgência.',
      'O rol do art. 1.015 é meramente exemplificativo e aceita agravo contra qualquer despacho.',
      'O rol é absolutamente fechado, sendo obrigatória a impetração de ação rescisória imediata.',
      'Cabe recurso especial direto ao STJ contra a decisão interlocutória de 1º grau.',
      'A questão fica preclusa se não for impugnada por embargos infringentes.',
    ],
    correctIndex: 0,
    explanation:
      'Tema Repetitivo 988/STJ: o rol do art. 1.015 do CPC é de taxatividade mitigada, admitindo-se agravo de instrumento quando verificada a urgência decorrente da inutilidade do julgamento da questão no recurso de apelação.',
    lawRef: 'CPC/2015, art. 1.015 • Tema 988/STJ',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-PRIV-02',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-2',
    topicTitle: 'Direito Empresarial — Recuperação Judicial (Lei 11.101/05)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Para requerer recuperação judicial nos termos da Lei nº 11.101/2005 (art. 48), o devedor empresário deve exercer regularmente suas atividades há mais de:',
    options: ['2 anos.', '1 ano.', '3 anos.', '5 anos.', '6 meses.'],
    correctIndex: 0,
    explanation:
      'Art. 48 da Lei nº 11.101/2005: exercício regular das atividades há mais de 2 anos, além de não ser falido, não ter obtido recuperação judicial há menos de 5 anos e não ter sido condenado por crime falimentar.',
    lawRef: 'Lei nº 11.101/2005, art. 48',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-TT-01',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-1',
    topicTitle: 'Direito do Trabalho — Reforma Trabalhista (Horas In Itinere)',
    difficulty: 'facil',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Após a Reforma Trabalhista (Lei nº 13.467/2017), o tempo despendido pelo empregado desde a sua residência até a efetiva ocupação do posto de trabalho e para o seu retorno, ainda que em transporte fornecido pelo empregador (art. 58, § 2º, CLT):',
    options: [
      'Não é computado na jornada de trabalho, por não ser tempo à disposição do empregador.',
      'É integralmente computado como hora extra com adicional mínimo de 100%.',
      'É computado apenas quando o local for de fácil acesso com transporte público regular.',
      'Só deixa de ser computado quando houver previsão expressa em sentença normativa do TST.',
      'Gera automaticamente direito ao adicional de periculosidade de 30%.',
    ],
    correctIndex: 0,
    explanation:
      'A Reforma Trabalhista extinguiu as horas in itinere: o art. 58, § 2º da CLT dispõe expressamente que o tempo de deslocamento casa-trabalho-casa não integra a jornada, por não ser tempo à disposição.',
    lawRef: 'CLT, art. 58, § 2º (Lei 13.467/2017)',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-TT-02',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-3',
    topicTitle: 'Direito Tributário — Imunidade Recíproca e Templos',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Conforme a Constituição Federal (art. 150, VI), as imunidades tributárias recíproca, religiosa, dos partidos/sindicatos e cultural (livros, jornais e periódicos) afastam a cobrança de:',
    options: [
      'Impostos (não abrangendo taxas nem contribuições de melhoria).',
      'Todas as espécies tributárias, inclusive taxas de coleta de lixo e contribuições previdenciárias.',
      'Exclusivamente contribuições sociais e empréstimos compulsórios.',
      'Multas criminais e preços públicos cobrados por concessionárias.',
      'Somente tributos federais, permanecendo livre a cobrança de IPTU municipal.',
    ],
    correctIndex: 0,
    explanation:
      'As imunidades do art. 150, VI, da CF/88 dizem respeito exclusivamente a IMPOSTOS (não isentam taxas nem contribuições de melhoria). A Súmula Vinculante 52/STF ainda protege o IPTU de imóvel alugado de entidade imune cujo aluguel seja revertido às suas finalidades essenciais.',
    lawRef: 'CF/88, art. 150, VI • SV 52/STF',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-DIR-01',
    subjectId: 'direito',
    topicId: 'dir-2',
    topicTitle: 'Controle de Constitucionalidade — ADPF / ADI (OAB)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Para impugnar diretamente no STF uma lei municipal ou uma lei federal anterior à Constituição de 1988 (juízo de recepção/não recepção), a ação de controle concentrado cabível é:',
    options: [
      'Arguição de Descumprimento de Preceito Fundamental (ADPF), por subsidiariedade.',
      'Ação Direta de Inconstitucionalidade (ADI) genérica.',
      'Ação Declaratória de Constitucionalidade (ADC).',
      'Mandado de Injunção coletivo.',
      'Habeas Data preventivo.',
    ],
    correctIndex: 0,
    explanation:
      'ADI e ADC não alcançam leis municipais nem normas pré-constitucionais (direito anterior à CF/88). Por força do princípio da subsidiariedade (Lei 9.882/99), cabe ADPF!',
    lawRef: 'CF/88, art. 102, § 1º • Lei 9.882/99',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
  {
    id: 'OAB-FGV-PCP-01',
    subjectId: 'penal_processual',
    topicId: 'pcp-4',
    topicTitle: 'Processo Penal — Acordo de Não Persecução Penal (ANPP)',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral • OAB / FGV',
    statement:
      'Questão de treino — Nos termos do art. 28-A do CPP (Pacote Anticrime), o Acordo de Não Persecução Penal (ANPP) pode ser proposto pelo Ministério Público quando não for caso de arquivamento e o investigado confessar formal e circunstancialmente infração penal sem violência ou grave ameaça e com pena mínima:',
    options: [
      'Inferior a 4 anos.',
      'Igual ou inferior a 2 anos.',
      'Inferior a 8 anos.',
      'Igual ou superior a 4 anos.',
      'Inferior a 1 ano exclusivamente.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 28-A, caput do CPP: crime sem violência ou grave ameaça, confissão formal e circunstancial e pena mínima INFERIOR a 4 anos (atenção: não cabe se for igual a 4 anos ou em violência doméstica contra a mulher!).',
    lawRef: 'CPP, art. 28-A (Lei 13.964/2019)',
    examInfo: { banca: 'Treino autoral • FGV / OAB', orgao: 'CFOAB', ano: 2026, cargo: 'Treino autoral', contestId: 'oab-exame-ordem' },
  },
];
