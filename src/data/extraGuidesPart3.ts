import { StudyArticle, SubjectId } from '../types';

interface GuideSeed {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  editalCode: string;
  title: string;
  subtitle: string;
  readTimeMin: number;
  tags: string[];
  s1: [string, string, string[]];
  s2: [string, string, string[]];
  s3: [string, string, string[]];
  table: string;
  glossary: [string, string, string][];
  example: [string, string, string];
  trap: string;
  q1: [string, [string, string, string, string], number, string];
  q2: [string, [string, string, string, string], number, string];
}

function buildGuide(g: GuideSeed): StudyArticle {
  return {
    id: g.id,
    subjectId: g.subjectId,
    topicId: g.topicId,
    editalCode: g.editalCode,
    title: g.title,
    subtitle: g.subtitle,
    readTimeMin: g.readTimeMin,
    tags: g.tags,
    sections: [
      { heading: g.s1[0], body: g.s1[1], keyPoints: g.s1[2] },
      { heading: g.s2[0], body: g.s2[1], keyPoints: g.s2[2] },
      { heading: g.s3[0], body: g.s3[1], keyPoints: g.s3[2], codeBlock: g.table },
    ],
    glossary: g.glossary.map(([term, definition, example]) => ({ term, definition, example })),
    concreteExample: { title: g.example[0], scenario: g.example[1], resolution: g.example[2] },
    fgvTrap: g.trap,
    activities: [
      { id: `${g.id}-act1`, type: 'quiz', prompt: g.q1[0], options: g.q1[1], correctIndex: g.q1[2], feedback: g.q1[3] },
      { id: `${g.id}-act2`, type: 'caso_pratico', prompt: g.q2[0], options: g.q2[1], correctIndex: g.q2[2], feedback: g.q2[3] },
    ],
  };
}

const SEEDS: GuideSeed[] = [
  // ===================== FÍSICA (ENEM & ITA) =====================
  {
    id: 'guide-fis-1',
    subjectId: 'fisica',
    topicId: 'fis-1',
    editalCode: 'FIS 1',
    title: 'Mecânica Clássica, Dinâmica, Energia, Impulso e Gravitação',
    subtitle: 'Da cinemática gráfica do ENEM às colisões e Leis de Kepler cobradas no ITA.',
    readTimeMin: 16,
    tags: ['ENEM', 'ITA', 'Mecânica', 'Newton', 'Energia'],
    s1: [
      '1. Cinemática Escalar, Vetorial e Gráficos',
      'No ENEM e no ITA, saber ler gráficos de posição, velocidade e aceleração economiza páginas de conta. A inclinação da curva s × t fornece a velocidade; a inclinação de v × t fornece a aceleração; e a área sob v × t fornece o deslocamento escalar ΔS. No lançamento oblíquo, a componente horizontal (vx = v₀·cos θ) permanece constante em MRU, enquanto a vertical (vy) obedece ao MRUV sob ação da gravidade.',
      [
        'MRU: s = s₀ + v·t (velocidade constante, aceleração nula).',
        'MRUV: v = v₀ + a·t | ΔS = v₀·t + a·t²/2 | v² = v₀² + 2a·ΔS (Torricelli).',
        'Queda livre e lançamento vertical: no ponto mais alto, v_y = 0, mas a = g ≠ 0!',
        'MCU: aceleração centrípeta acp = v²/R = ω²·R (muda direção, não módulo).',
      ],
    ],
    s2: [
      '2. Leis de Newton, Atrito, Trabalho e Energia',
      'Para resolver qualquer questão de dinâmica, isole o corpo e desenhe o diagrama de corpo livre (Peso, Normal, Tração e Atrito). No plano inclinado sem atrito, a componente motora é Px = m·g·sen(θ) e a Normal equilibra Py = m·g·cos(θ). Quando só há forças conservativas (peso e elástica), a energia mecânica se conserva (Em = Ec + Epg + Epe).',
      [
        'Atrito estático máximo: Fat_max = μe·N (enquanto parado, Fat = força solicitadora ≤ μe·N).',
        'Teorema da Energia Cinética: Trabalho da força resultante W_res = ΔEc.',
        'Potência média: P = W/Δt = F·v (em watts; 1 kWh = 3,6 × 10⁶ J).',
        'Força elástica (Hooke): F = k·x e energia potencial Epe = k·x²/2.',
      ],
    ],
    s3: [
      '3. Impulso, Quantidade de Movimento e Gravitação',
      'Em colisões e explosões sem força externa resultante, conserva-se sempre a quantidade de movimento vetorial Q = m·v. A energia cinética só se conserva em colisões perfeitamente elásticas (coeficiente de restituição e = 1). Na gravitação, as órbitas planetárias são elipses com o Sol em um foco (1ª Lei), áreas iguais são varridas em tempos iguais (2ª Lei) e T²/R³ = constante (3ª Lei).',
      [
        'Impulso I = F·Δt = ΔQ (área do gráfico F × t).',
        'Colisão inelástica (e = 0): corpos seguem juntos com máxima perda de energia cinética.',
        'Lei da Gravitação Universal: F = G·M·m / d² (velocidade orbital v = √(GM/r)).',
      ],
    ],
    table: `GRANDEZA               | FÓRMULA PRINCIPAL              | UNIDADE SI
-----------------------+--------------------------------+-----------
Velocidade média       | v_m = ΔS / Δt                  | m/s
Torricelli (MRUV)      | v² = v₀² + 2·a·ΔS              | (m/s)²
Energia Cinética       | Ec = m·v² / 2                  | Joule (J)
Impulso / Momento      | I = F·Δt = Δ(m·v)              | N·s = kg·m/s
Gravitação / Kepler    | F = G·M·m/d²  |  T²/R³ = cte   | N`,
    glossary: [
      ['Conservação de Em', 'Em = Ec + Ep constante na ausência de forças dissipativas.', 'Montanha-russa ideal sem atrito.'],
      ['Atrito estático', 'Força variável que impede o início do escorregamento.', 'Bloco parado no plano inclinado: Fat = Px.'],
      ['Coeficiente de restituição (e)', 'Razão entre velocidade relativa de afastamento e aproximação.', 'Elástica: e = 1; inelástica: e = 0.'],
      ['Velocidade de escape', 'Velocidade mínima para vencer a gravidade sem propulsão.', 'v_e = √(2GM/R).'],
    ],
    example: [
      'Bloco em plano inclinado (ENEM/ITA)',
      'Um caixote de 10 kg está em repouso em uma rampa de 30° (g = 10 m/s², μe = 0,8, sen 30° = 0,5, cos 30° = 0,86). Qual o valor do atrito estático?',
      'Px = 10·10·0,5 = 50 N. N = 10·10·0,86 = 86 N. Fat_max = 0,8·86 = 68,8 N. Como Px < Fat_max, o bloco NÃO escorrega e Fat = Px = 50 N (não 68,8 N!).',
    ],
    trap: 'Cuidado clássico: no ponto máximo de um lançamento vertical a aceleração NÃO é zero (vale g ≈ 10 m/s²), e em repouso o atrito estático vale exatamente o necessário para equilibrar (≤ μe·N), não μe·N.',
    q1: [
      'Um corpo dobra sua velocidade escalar mantendo a massa constante. Sua energia cinética fica multiplicada por:',
      ['2 vezes.', '4 vezes.', '8 vezes.', 'Permanece igual.'],
      1,
      'Como Ec = m·v²/2, dobrar v multiplica Ec por 2² = 4.',
    ],
    q2: [
      'Em uma colisão perfeitamente inelástica entre dois carros de mesma massa m (um a v e outro parado), a velocidade final do conjunto será:',
      ['v', 'v/2', 'v/4', '2v'],
      1,
      'Conservando Q: m·v = (2m)·v_f ⇒ v_f = v/2.',
    ],
  },
  {
    id: 'guide-fis-2',
    subjectId: 'fisica',
    topicId: 'fis-2',
    editalCode: 'FIS 2',
    title: 'Hidrostática, Termodinâmica, Óptica e Ondulatória',
    subtitle: 'Stevin, Arquimedes, máquinas térmicas (Carnot), lentes, Snell e efeito Doppler.',
    readTimeMin: 16,
    tags: ['ENEM', 'ITA', 'Termodinâmica', 'Óptica', 'Ondas'],
    s1: [
      '1. Hidrostática e Termologia',
      'A pressão hidrostática depende apenas da densidade do líquido, da gravidade e da profundidade (P = P₀ + ρ·g·h — Stevin). Pelo princípio de Pascal, a variação de pressão transmite-se integralmente (prensa hidráulica). O empuxo de Arquimedes equivale ao peso do fluido deslocado (E = ρ_líq·V_sub·g). Em calorimetria, use Q = m·c·ΔT para calor sensível e Q = m·L para mudança de fase.',
      [
        'Equação dos gases ideais (Clapeyron): P·V = n·R·T (sempre T em Kelvin!).',
        '1ª Lei da Termodinâmica: ΔU = Q − W (isotérmica ΔU = 0; adiabática Q = 0).',
        'Ciclo de Carnot: rendimento máximo η = 1 − T_f/T_q (T em Kelvin!).',
        'Propagação do calor: condução (sólidos), convecção (fluidos) e irradiação (vácuo).',
      ],
    ],
    s2: [
      '2. Óptica Geométrica e Fenômenos Ondulatórios',
      'Na refração, a luz muda de velocidade e comprimento de onda, mas sua FREQUÊNCIA jamais muda ao trocar de meio! A Lei de Snell-Descartes relaciona ângulos e índices (n₁·sen i = n₂·sen r). Espelhos esféricos e lentes obedecem à equação de Gauss: 1/f = 1/p + 1/p′. Para fenômenos ondulatórios, lembre da equação fundamental v = λ·f.',
      [
        'Interferência: superposição de ondas (ex.: dupla fenda de Young e cancelamento de ruído).',
        'Difração: capacidade de contornar obstáculos (exige fenda com tamanho ≈ λ).',
        'Polarização: exclusiva de ondas TRANSVERSAIS (luz sim; som no ar não!).',
        'Efeito Doppler: aproximação aumenta frequência aparente (mais agudo); afastamento reduz.',
      ],
    ],
    s3: [
      '3. Acústica, Ecos e Resumo Esquemático',
      'Na acústica (muito cobrada no ENEM — ex.: Q.135 de 2023), a reflexão sonora gera eco quando o intervalo ida e volta Δt ≥ 0,1 s (distância mínima 17 m no ar). Em cordas vibrantes e tubos sonoros, os harmônicos definem o timbre e a frequência estacionária.',
      [
        'Qualidades do som: Altura (frequência), Intensidade (amplitude/dB) e Timbre (forma de onda).',
        'Reflexão de pulso (sonar/radar): lembre sempre de usar 2·d = v·Δt!',
        'Lentes corretivas: miopia → divergente (f < 0); hipermetropia → convergente (f > 0).',
      ],
    ],
    table: `LEI / FÓRMULA          | EXPRESSÃO                      | ATENÇÃO EM PROVA
-----------------------+--------------------------------+-----------------------------
Empuxo (Arquimedes)    | E = ρ_fluido · V_sub · g       | Use densidade do FLUIDO
Carnot (máx. rend.)    | η = 1 − (T_fria / T_quente)    | SEMPRE em Kelvin (T + 273)
Equação de Gauss       | 1/f = 1/p + 1/p'               | Virtual: p' < 0
Equação das ondas      | v = λ · f                      | Na refração, f é constante!
Snell-Descartes        | n₁·sen(θ₁) = n₂·sen(θ₂)        | Reflexão total: só de +n p/ −n`,
    glossary: [
      ['Calor latente (L)', 'Calor trocado para mudar de fase sem alterar temperatura.', 'Fusão do gelo: 80 cal/g.'],
      ['Adiabática', 'Transformação sem troca de calor (Q = 0).', 'Descompressão rápida de gás em aerossol.'],
      ['Polarização', 'Filtragem de planos de oscilação de onda transversal.', 'Óculos escuros polarizados (não ocorre no som!).'],
      ['Índice de refração (n)', 'n = c / v (quanto maior n, menor a velocidade da luz).', 'Vidro (n ≈ 1,5) vs. ar (n ≈ 1).'],
    ],
    example: [
      'Sonar marítimo e camada geológica (ENEM 2023 Q.135)',
      'Dois ecos retornam em t₁ = 0,5 s e t₂ = 1,1 s delimitando camada de 450 m. Qual a velocidade do som na camada?',
      'Δt = 1,1 − 0,5 = 0,6 s (ida e volta na camada). Logo ΔS = 2 × 450 = 900 m e v = 900 / 0,6 = 1.500 m/s.',
    ],
    trap: 'Nunca calcule rendimento de Carnot em graus Celsius! Em 27 °C e 327 °C o erro é clássico: 1 − 27/327 ≠ 1 − 300/600 = 50%.',
    q1: [
      'Qual fenômeno ondulatório comprova que a luz é uma onda transversal e NÃO ocorre com ondas sonoras no ar?',
      ['Difração.', 'Refração.', 'Polarização.', 'Interferência.'],
      2,
      'Som no ar é longitudinal; apenas ondas transversais (como a luz) podem ser polarizadas.',
    ],
    q2: [
      'Uma onda passa do ar para a água. Qual grandeza física permanece rigorosamente inalterada?',
      ['Velocidade de propagação.', 'Comprimento de onda.', 'Frequência.', 'Direção de propagação.'],
      2,
      'A frequência depende apenas da fonte emissora e não muda durante a refração.',
    ],
  },
  {
    id: 'guide-fis-3',
    subjectId: 'fisica',
    topicId: 'fis-3',
    editalCode: 'FIS 3',
    title: 'Eletrostática, Circuitos, Eletromagnetismo e Física Moderna',
    subtitle: 'Coulomb, Ohm, Kirchhoff, potência, indução de Faraday-Lenz e efeito fotoelétrico.',
    readTimeMin: 16,
    tags: ['ENEM', 'ITA', 'Eletricidade', 'Magnetismo', 'Física Moderna'],
    s1: [
      '1. Eletrostática e Capacitores',
      'Cargas de mesmo sinal se repelem e de sinais opostos se atraem com força F = k·|q₁·q₂|/d² (Coulomb). O campo elétrico aponta para fora de cargas positivas e para dentro de negativas; em um condutor em equilíbrio eletrostático, o campo interno é NULO (blindagem eletrostática / gaiola de Faraday) e o potencial interno é constante.',
      [
        'Trabalho elétrico: W = q·(V_A − V_B); campo uniforme: U = E·d.',
        'Capacitores: Q = C·U e energia armazenada E = C·U²/2.',
        'Associação de capacitores é o OPOSTO de resistores (em paralelo soma C!).',
      ],
    ],
    s2: [
      '2. Eletrodinâmica: Leis de Ohm, Potência e Kirchhoff',
      'Em resistores em série, a corrente é igual e a tensão se divide (Req = R₁ + R₂). Em paralelo, a tensão é igual e a corrente se divide (1/Req = 1/R₁ + 1/R₂; para dois resistores: produto pela soma). A potência elétrica dissipada vale P = U·i = R·i² = U²/R. No gerador real: U = ε − r·i.',
      [
        '1ª Lei de Kirchhoff (Nós): soma das correntes que entram = soma das que saem.',
        '2ª Lei de Kirchhoff (Malhas): soma algébrica das ddp em malha fechada = 0.',
        'Chuveiro elétrico (U constante): menor resistência = MAIOR potência (P = U²/R)!',
        'Amperímetro (série, R ≈ 0) vs. Voltímetro (paralelo, R ≈ ∞).',
      ],
    ],
    s3: [
      '3. Magnetismo, Indução e Física Moderna (ITA)',
      'Cargas em movimento perpendicular a campo magnético sofrem força de Lorentz F = |q|·v·B·sen(θ), que não realiza trabalho (só desvia a trajetória!). Na indução eletromagnética (Faraday-Lenz), a variação do fluxo magnético gera corrente induzida que se OPÕE à variação que a causou. Em Física Moderna, fótons têm energia E = h·f = h·c/λ.',
      [
        'Força em fio retilíneo: F = B·i·L·sen(θ) (regra da mão direita/esquerda).',
        'Transformador: funciona apenas em corrente alternada (V₁/V₂ = N₁/N₂).',
        'Efeito fotoelétrico (Einstein): Ec_max = h·f − Φ (intensidade controla corrente, frequência controla energia).',
      ],
    ],
    table: `COMPONENTE / LEI      | SÉRIE                   | PARALELO / REGRA
----------------------+-------------------------+-----------------------------
Resistores            | Req = R₁ + R₂           | 1/Req = 1/R₁ + 1/R₂
Capacitores           | 1/Ceq = 1/C₁ + 1/C₂     | Ceq = C₁ + C₂
Potência Elétrica     | P = R · i²              | P = U² / R  (geral: P = U·i)
Transformador (CA)    | V₁/V₂ = N₁/N₂ = i₂/i₁   | Só varia fluxo em CA!
Fóton (Einstein)      | E = h · f = h·c / λ     | Ec_max = h·f − Φ`,
    glossary: [
      ['Gaiola de Faraday', 'Blindagem onde E_interno = 0 em condutor fechado em equilíbrio.', 'Interior metálico de um carro em tempestade.'],
      ['Lei de Lenz', 'A corrente induzida cria campo oposto à variação de fluxo.', 'Conservação de energia na geração elétrica.'],
      ['Função trabalho (Φ)', 'Energia mínima para arrancar um elétron da superfície metálica.', 'Define a frequência de corte f₀ = Φ/h.'],
      ['Curto-circuito', 'Ligação de resistência desprezível desviando toda corrente.', 'Fio ideal em paralelo apaga a lâmpada.'],
    ],
    example: [
      'Resistência de chuveiro 127 V / 220 V',
      'Um resistor de 10 Ω dissipa quanta potência ligado em 20 V em vez de 10 V?',
      'P = U²/R. Em 10 V: 100/10 = 10 W. Em 20 V: 400/10 = 40 W (quadruplica!).',
    ],
    trap: 'Transformadores NÃO funcionam em corrente contínua (pilha/bateria constante), porque sem variação de fluxo magnético ΔΦ/Δt = 0 não há fem induzida!',
    q1: [
      'Para obter maior aquecimento (modo Inverno) em um chuveiro ligado em tensão fixa de 220 V, a chave elétrica deve:',
      ['Aumentar o comprimento do resistor (maior R).', 'Diminuir o comprimento do resistor (menor R).', 'Adicionar um voltímetro em série.', 'Conectar o chuveiro em série com uma lâmpada.'],
      1,
      'Em tensão constante, P = U²/R: diminuir a resistência aumenta a potência dissipada!',
    ],
    q2: [
      'A força magnética sobre uma carga elétrica que se move em campo magnético uniforme realiza trabalho mecânico?',
      ['Sim, igual a q·v·B·d.', 'Não, pois é sempre perpendicular à velocidade.', 'Sim, mas apenas para prótons.', 'Apenas se a velocidade for paralela a B.'],
      1,
      'Como F_mag ⊥ v, a força magnética apenas muda a direção da velocidade (trabalho = 0).',
    ],
  },

  // ===================== QUÍMICA (ENEM & ITA) =====================
  {
    id: 'guide-qui-1',
    subjectId: 'quimica',
    topicId: 'qui-1',
    editalCode: 'QUI 1',
    title: 'Atomística, Tabela Periódica, Ligações, Inorgânica e Estequiometria',
    subtitle: 'Base obrigatória para Química Geral no ENEM e cálculos de rendimento/pureza no ITA.',
    readTimeMin: 16,
    tags: ['ENEM', 'ITA', 'Atomística', 'Ligações', 'Estequiometria'],
    s1: [
      '1. Modelos Atômicos e Propriedades Periódicas',
      'Dalton (bola de bilhar), Thomson (pudim de passas — elétron), Rutherford (núcleo denso e eletrosfera vazia), Bohr (níveis quantizados de energia) e Schrödinger (orbitais / probabilidade). Na Tabela Periódica, o raio atômico cresce para baixo e para a esquerda; já eletronegatividade, afinidade eletrônica e energia de ionização crescem para cima e para a direita (excluindo gases nobres na eletronegatividade).',
      [
        'Ordem de eletronegatividade (FONClBrISCH): Flúor é o mais eletronegativo!',
        'Números quânticos (n, l, m, s): nenhum elétron compartilha os 4 (Pauli).',
        'Isótopos (mesmo Z), Isóbaros (mesmo A) e Isótonos (mesmo N).',
      ],
    ],
    s2: [
      '2. Ligações, Geometria (VSEPR) e Forças Intermoleculares',
      'Ligação iônica: metal + ametal (transferência de elétrons, sólidos de alto PF que conduzem corrente fundidos ou em solução). Covalente: ametal + ametal (compartilhamento). Metálica: mar de elétrons. Entre moléculas, as forças crescem de Dipolo Induzido (London/apolares) < Dipolo Permanente (polares) < Ligação de Hidrogênio (H ligado a F, O ou N).',
      [
        'Semelhante dissolve semelhante: polar dissolve polar; apolar dissolve apolar.',
        'Geometria: CO₂ (linear, apolar), H₂O (angular, polar), NH₃ (piramidal, polar), CH₄ (tetraédrica, apolar).',
        'Funções inorgânicas: ácidos (H⁺), bases (OH⁻), sais (neutralização) e óxidos (O mais eletronegativo).',
      ],
    ],
    s3: [
      '3. Estequiometria: Mol, Pureza, Rendimento e Limitante',
      '1 mol contém 6,02 × 10²³ entidades e ocupa 22,4 L nas CNTP (0 °C e 1 atm) para gases ideais. Em todo problema estequiométrico do ENEM ou ITA: (1) balanceie a equação, (2) converta os dados para mol, (3) aplique a pureza nos reagentes ANTES da regra de três, (4) identifique o reagente limitante e (5) aplique o rendimento ao produto no FINAL.',
      [
        'Óxidos ácidos (CO₂, SO₃, NO₂) reagem com água gerando ácidos (chuva ácida!).',
        'Óxidos básicos (CaO, Na₂O) reagem com água gerando bases (calagem do solo!).',
      ],
    ],
    table: `FORÇA INTERMOLECULAR   | EXEMPLO               | EFEITO NO PONTO DE EBULIÇÃO
-----------------------+-----------------------+-----------------------------
Ligação de Hidrogênio  | H₂O, NH₃, HF, etanol  | MAIS ALTO (forte atração)
Dipolo Permanente      | HCl, acetona, SO₂     | Intermediário
Dipolo Induzido        | O₂, CO₂, CH₄, hexano  | MAIS BAIXO (apolares)`,
    glossary: [
      ['Reagente limitante', 'Aquele que acaba primeiro e determina o máximo de produto.', 'Compare (n disponível / coef. estequiométrico).'],
      ['Pureza', 'Percentual real de substância ativa numa amostra impura.', 'Desconta-se antes de calcular o produto.'],
      ['Rendimento', 'Razão entre produto obtido e produto teórico esperado.', 'Aplica-se no produto final.'],
      ['Ligação de H', 'Interação entre H (ligado a F, O ou N) e par livre de F, O ou N.', 'Explica o alto PE da água (100 °C).'],
    ],
    example: [
      'Pureza + Estequiometria (CNTP)',
      '125 g de calcário com 80% de CaCO₃ (M = 100 g/mol) decompõem-se em CaO + CO₂. Qual o volume de CO₂ nas CNTP?',
      'Massa pura = 125 × 0,80 = 100 g = 1 mol de CaCO₃ ⇒ produz 1 mol de CO₂ = 22,4 L nas CNTP.',
    ],
    trap: 'Atenção à chuva ácida: o CO₂ natural forma ácido carbônico fraco; a chuva ácida severa decorre sobretudo de SO₂/SO₃ (queima de diesel/carvão) e NOₓ!',
    q1: [
      'Qual das substâncias abaixo apresenta ligações de hidrogênio entre suas moléculas no estado líquido?',
      ['CH₄ (metano)', 'CO₂ (gás carbônico)', 'CH₃CH₂OH (etanol)', 'CCl₄ (tetracloreto de carbono)'],
      2,
      'O etanol possui grupo −OH (H ligado a oxigênio), realizando ligações de hidrogênio.',
    ],
    q2: [
      'Para corrigir a acidez excessiva de solos do Cerrado (calagem), utiliza-se um sal/óxido de caráter:',
      ['Ácido (SO₃).', 'Básico/alcalino (CaO ou CaCO₃).', 'Neutro (NaCl).', 'Radioativo (Cs-137).'],
      1,
      'A calagem emprega calcário (CaCO₃) ou cal virgem (CaO) para neutralizar íons H⁺ do solo ácido.',
    ],
  },
  {
    id: 'guide-qui-2',
    subjectId: 'quimica',
    topicId: 'qui-2',
    editalCode: 'QUI 2',
    title: 'Físico-Química: Soluções, Termoquímica, Cinética, Equilíbrio e Eletroquímica',
    subtitle: 'Os cálculos mais rentáveis da 2ª prova do ENEM e do ITA (Hess, Le Chatelier, pH e pilhas).',
    readTimeMin: 17,
    tags: ['ENEM', 'ITA', 'Termoquímica', 'Equilíbrio', 'Eletroquímica'],
    s1: [
      '1. Soluções, Diluição e Propriedades Coligativas',
      'Concentração comum C = m₁/V (g/L); molaridade M = n₁/V (mol/L); relação C = M·MM. Na diluição, a quantidade de soluto não muda (C₁·V₁ = C₂·V₂). Nas propriedades coligativas, adicionar soluto não volátil reduz a pressão de vapor (tonoscopia), reduz a temperatura de congelamento (crioscopia — sal na neve!) e eleva o ponto de ebulição (ebulioscopia).',
      [
        'Depende do NÚMERO de partículas efetivas (fator de van’t Hoff i na dissociação).',
        'Osmose: solvente atravessa membrana semipermeável do meio menos p/ o mais concentrado.',
      ],
    ],
    s2: [
      '2. Termoquímica, Cinética e Equilíbrio Químico',
      'ΔH = H_produtos − H_reagentes (< 0 exotérmica, libera calor; > 0 endotérmica, absorve calor). Na Lei de Hess, somamos equações intermediárias ajustando sinal e multiplicador. Em cinética, o catalisador acelera a reação diminuindo a energia de ativação (Ea), SEM alterar o ΔH nem deslocar o equilíbrio! No equilíbrio, Kc e Kp só mudam de valor com a TEMPERATURA.',
      [
        'Le Chatelier: aumentar pressão favorece o lado com MENOR número de mols gasosos.',
        'Energia livre de Gibbs: ΔG = ΔH − T·ΔS (< 0 espontânea!).',
        'pH = −log[H⁺] | pOH = −log[OH⁻] | pH + pOH = 14 (a 25 °C).',
      ],
    ],
    s3: [
      '3. Eletroquímica: Pilhas e Eletrólise (Faraday)',
      'Pilha gera corrente espontânea (ΔE° > 0): o maior E°_red sofre redução (Cátodo, polo +) e o menor sofre oxidação (Ânodo, polo −). Eletrólise força reação não espontânea com corrente elétrica (polo invertido, mas Cátodo continua sendo Redução e Ânodo Oxidação!). Na estequiometria de Faraday: 1 mol de e⁻ = 96.500 C (Q = i·t).',
      [
        'Macete universal: CRAO (Cátodo = Redução | Ânodo = Oxidação).',
        'Pilha: elétrons pelo fio do ânodo → cátodo; ponte salina conduz íons!',
      ],
    ],
    table: `SISTEMA      | ÂNODO (OXIDAÇÃO) | CÁTODO (REDUÇÃO) | ΔE° / ESPONTÂNEO
-------------+------------------+------------------+------------------
Pilha        | Polo (−)         | Polo (+)         | ΔE° > 0 (Sim)
Eletrólise   | Polo (+)         | Polo (−)         | ΔE° < 0 (Não)
Faraday      | Q = i · t (C)    | 1 mol e⁻ = 96500 C| m = (MM·i·t)/(z·F)`,
    glossary: [
      ['Catalisador', 'Aumenta a velocidade criando rota alternativa com menor Ea.', 'Não altera ΔH nem o rendimento de equilíbrio.'],
      ['Solução Tampão', 'Resiste a variações bruscas de pH (ácido fraco + sal conjugado).', 'Sistema H₂CO₃/HCO₃⁻ no sangue humano.'],
      ['Lei de Hess', 'ΔH depende apenas dos estados inicial e final.', 'Permite somar/inverter equações químicas.'],
      ['Efeito iônico (van’t Hoff)', 'Multiplicador i de partículas dissolvidas (ex.: NaCl i ≈ 2).', 'Eleva mais o PE que a glicose (i = 1).'],
    ],
    example: [
      'Eletroquímica com Faraday (ITA)',
      'Uma corrente de 9,65 A passa por solução de CuSO₄ (Cu²⁺ + 2e⁻ → Cu, MM = 63,5 g/mol) por 1.000 s. Que massa de Cu deposita?',
      'Q = 9,65 × 1.000 = 9.650 C = 0,1 mol de e⁻. Como são 2 e⁻ por Cu²⁺: n(Cu) = 0,05 mol ⇒ m = 0,05 × 63,5 = 3,175 g.',
    ],
    trap: 'Nunca diga que um catalisador "aumenta a quantidade de produto" ou "torna a reação mais exotérmica": ele apenas reduz o tempo para atingir o equilíbrio!',
    q1: [
      'Ao adicionar um catalisador a uma reação reversível em equilíbrio, o que ocorre com ΔH e com a constante Kc?',
      ['Ambos aumentam.', 'ΔH diminui e Kc aumenta.', 'Ambos permanecem inalterados.', 'ΔH permanece igual e Kc dobra.'],
      2,
      'Catalisador reduz apenas a energia de ativação (Ea), sem alterar ΔH nem deslocar Kc.',
    ],
    q2: [
      'Qual solução aquosa de mesma concentração (0,1 mol/L) apresenta o MAIOR ponto de ebulição?',
      ['Glicose (C₆H₁₂O₆).', 'NaCl.', 'CaCl₂.', 'Ureia (CO(NH₂)₂).'],
      2,
      'O CaCl₂ dissocia-se em 3 íons (Ca²⁺ + 2 Cl⁻), tendo maior número de partículas (i ≈ 3) → maior ebulioscopia.',
    ],
  },
  {
    id: 'guide-qui-3',
    subjectId: 'quimica',
    topicId: 'qui-3',
    editalCode: 'QUI 3',
    title: 'Química Orgânica, Isomeria, Reações, Polímeros e Ambiental',
    subtitle: 'Funções orgânicas, quiralidade, transesterificação (biodiesel), saponificação e polímeros.',
    readTimeMin: 15,
    tags: ['ENEM', 'ITA', 'Orgânica', 'Isomeria', 'Polímeros'],
    s1: [
      '1. Hibridização, Cadeias e Funções Orgânicas',
      'O carbono é tetravalente: só ligações simples → sp³ (tetraédrico, 109,5°); uma dupla → sp² (trigonal, 120°); uma tripla ou duas duplas → sp (linear, 180°). Reconhecer funções é o ponto mais garantido do ENEM: álcool (−OH em C sp³), fenol (−OH em anel aromático), cetona (C=O entre carbonos), aldeído (C=O na ponta), ácido carboxílico (−COOH), éster (−COO−), éter (−O−), amina (−NH₂) e amida (−CONH₂).',
      [
        'Anel benzênico: ressonância estabilizada, todas as ligações C–C iguais (híbridas).',
        'Acidez relativa (ITA): Ácido carboxílico > Fenol > Água > Álcool.',
        'Basicidade de aminas: alifática secundária/primária > amônia > aromática (anilina).',
      ],
    ],
    s2: [
      '2. Isomeria Plana e Espacial (Geométrica e Óptica)',
      'Isômeros possuem a MESMA fórmula molecular, mas estruturas diferentes. Isomeria plana: função, cadeia, posição, metameria e tautomeria (enol ⇌ aldeído/cetona). Isomeria geométrica (cis-trans / Z-E): exige dupla ligação ou ciclo com dois ligantes diferentes em cada carbono. Isomeria óptica: exige carbono quiral/assimétrico (4 ligantes distintos) → 2ⁿ isômeros opticamente ativos (enantiômeros).',
      [
        'Mistura racêmica: 50% dextrógiro + 50% levógiro (desvio óptico líquido = zero).',
        'Isômeros cis/trans diferem em polaridade e ponto de ebulição.',
      ],
    ],
    s3: [
      '3. Reações Orgânicas, Biodiesel e Polímeros',
      'Saponificação: triglicerídeo (óleo/gordura) + base forte (NaOH) → sabão (sal orgânico anfifílico) + glicerol. Transesterificação (biodiesel): triglicerídeo + álcool (metanol/etanol) → ésteres (biodiesel) + glicerol. Esterificação: ácido carboxílico + álcool ⇌ éster + água. Polímeros de adição (polietileno, PVC, PTFE) vs. condensação (náilon, PET, proteínas).',
      [
        'Sabão possui cabeça polar (hidrofílica, solúvel em água) e cauda apolar (lipofílica, dissolve gordura → micela!).',
        'Adição em alcenos assimétricos: regra de Markovnikov (H vai ao C mais hidrogenado).',
      ],
    ],
    table: `REAÇÃO ORGÂNICA      | REAGENTES                        | PRODUTO PRINCIPAL
---------------------+----------------------------------+----------------------------
Esterificação        | Ácido carboxílico + Álcool       | Éster + H₂O (aromas!)
Saponificação        | Triglicerídeo + NaOH/KOH         | Sabão + Glicerol
Transesterificação   | Óleo vegetal + Metanol/Etanol    | Biodiesel (ésteres) + Glicerol
Neutralização        | Ácido + Base / Amina             | Sal orgânico`,
    glossary: [
      ['Carbono quiral', 'Carbono sp³ ligado a quatro grupos diferentes.', 'Gera atividade óptica (enantiômeros).'],
      ['Micela', 'Agrupamento esférico de moléculas anfifílicas do sabão.', 'Aprisiona gordura no interior apolar.'],
      ['Esterificação', 'Reação reversível de ácido carboxílico com álcool.', 'Produz essências de frutas.'],
      ['Tautomeria', 'Equilíbrio dinâmico entre isômeros funcionais.', 'Ceto-enólica (cetona ⇌ enol).'],
    ],
    example: [
      'Por que o sabão limpa óleo em água?',
      'Óleo é apolar e água é polar. Como o sabão tem estrutura anfifílica?',
      'A cauda carbônica apolar dissolve na gota de óleo e a ponta iônica polar (−COO⁻Na⁺) interage com a água, formando uma micela emulsificada.',
    ],
    trap: 'Cuidado clássico: −OH ligado diretamente a anel aromático é FENOL (ácido fraco), e NÃO álcool (quase neutro)!',
    q1: [
      'A reação de um óleo vegetal com etanol em presença de catalisador para obtenção de biodiesel denomina-se:',
      ['Saponificação.', 'Transesterificação.', 'Hidrogenação catalítica.', 'Craqueamento térmico.'],
      1,
      'Triglicerídeo + álcool → ésteres (biodiesel) + glicerol é transesterificação!',
    ],
    q2: [
      'A molécula CH₃–CH(OH)–COOH possui quantos carbonos quirais (assimétricos)?',
      ['0', '1', '2', '3'],
      1,
      'Apenas o carbono central (C2), ligado a −H, −OH, −CH₃ e −COOH (ácido lático).',
    ],
  },

  // ===================== BIOLOGIA (ENEM) =====================
  {
    id: 'guide-bio-1',
    subjectId: 'biologia',
    topicId: 'bio-1',
    editalCode: 'BIO 1',
    title: 'Ecologia, Ciclos Biogeoquímicos, Evolução e Origem da Vida',
    subtitle: 'Os assuntos que mais caem em Biologia no ENEM (relações ecológicas, impacto ambiental e Darwin).',
    readTimeMin: 15,
    tags: ['ENEM', 'Ecologia', 'Evolução', 'Ciclos'],
    s1: [
      '1. Cadeias Alimentares, Pirâmides e Relações Ecológicas',
      'Energia tem fluxo UNIDIRECIONAL e decrescente (~10% passa para o nível seguinte); por isso, a pirâmide de energia NUNCA pode ser invertida. Já substâncias não biodegradáveis (mercúrio, DDT, microplásticos) acumulam-se ao longo da cadeia (magnificação trófica / bioacumulação), prejudicando mais os predadores de topo! Relações harmônicas: mutualismo (obrigatório), protocooperação (facultativo), comensalismo e inquilinismo. Desarmônicas: competição, predação, parasitismo e amensalismo.',
      [
        'Produtores (autótrofos) → Consumidores → Decompositores (reciclam matéria!).',
        'Sucessão ecológica: líquens (pioneiros) → comunidade clímax (maior biomassa e equilíbrio).',
      ],
    ],
    s2: [
      '2. Ciclos do Nitrogênio, Carbono e Impactos Ambientais',
      'O nitrogênio atmosférico (N₂) não é absorvido diretamente por plantas: bactérias fixadoras (Rhizobium nas leguminosas) convertem N₂ em amônia (NH₃); bactérias nitrificantes convertem em nitrito (NO₂⁻) e nitrato (NO₃⁻ — absorvido pelas plantas); desnitrificantes devolvem N₂. Impactos recorrentes: eutrofização, inversão térmica, efeito estufa intensificado e fragmentação de hábitats.',
      [
        'Rotação de culturas com leguminosas aduba o solo naturalmente com nitrogênio!',
        'Eutrofização: esgoto/fertilizantes → algas → bloqueio de luz → decomposição aeróbia → hipóxia.',
      ],
    ],
    s3: [
      '3. Teorias Evolutivas: Lamarck, Darwin e Neodarwinismo',
      'Lamarck propôs lei do uso e desuso + herança dos caracteres adquiridos (refutada). Darwin propôs ancestralidade comum e seleção natural (variação pré-existente + adaptação ao meio). O Neodarwinismo (Teoria Sintética) incorporou genética: mutação e recombinação gênica (crossing-over, segregação independente) criam variabilidade; a seleção natural direciona.',
      [
        'Antibiótico NÃO causa mutação na bactéria: apenas SELECIONA as resistentes pré-existentes!',
        'Especiação alopátrica: isolamento geográfico impede fluxo gênico → novas espécies.',
        'Órgãos homólogos (mesma origem → irradiação adaptativa) vs. análogos (mesma função → convergência).',
      ],
    ],
    table: `RELAÇÃO ECOLÓGICA  | PARCEIROS | EXEMPLO CLÁSSICO
-------------------+-----------+---------------------------------------
Mutualismo         | + / + (obr)| Líquens (alga + fungo), Rhizobium
Protocooperação    | + / + (fac)| Pássaro-palito e crocodilo
Comensalismo       | + / 0     | Rêmora e tubarão
Amensalismo        | 0 / −     | Fungo Penicillium liberando antibiótico
Parasitismo        | + / −     | Carrapato em boi, tênia em humano`,
    glossary: [
      ['Magnificação trófica', 'Acúmulo crescente de toxinas nos níveis tróficos superiores.', 'Mercúrio em peixes predadores.'],
      ['Rhizobium', 'Bactéria fixadora de N₂ em raízes de leguminosas (soja, feijão).', 'Substitui fertilizantes nitrogenados.'],
      ['Deriva genética', 'Alteração aleatória das frequências alélicas (efeito gargalo/fundador).', 'Forte em populações pequenas.'],
      ['Eutrofização', 'Excesso de nutrientes causando hipóxia em rios/lagos.', 'Mortandade de peixes após floração de algas.'],
    ],
    example: [
      'Seleção natural de bactérias (ENEM)',
      'Paciente interrompe antibiótico pela metade; semanas depois, a infecção volta mais resistente. Por quê?',
      'As bactérias mais sensíveis morreram primeiro, sobrando as mutantes resistentes (já existentes), que se multiplicaram livremente sob seleção natural.',
    ],
    trap: 'Nunca escreva no ENEM que "o ambiente induziu a espécie a se adaptar" (isso é lamarckismo!); o ambiente SELECIONA variantes pré-existentes.',
    q1: [
      'Na magnificação trófica de um rio contaminado por mercúrio, qual organismo apresenta a MAIOR concentração do metal por quilograma?',
      ['Algas (produtores).', 'Larvas herbívoras (C1).', 'Peixes pequenos (C2).', 'Aves piscívoras de topo (C3).'],
      3,
      'Toxinas não biodegradáveis acumulam-se em concentração crescente rumo ao topo da cadeia alimentar.',
    ],
    q2: [
      'As nadadeiras peitorais da baleia (mamífero) e do tubarão (peixe cartilaginoso) são órgãos:',
      ['Homólogos, fruto de irradiação adaptativa.', 'Análogos, fruto de convergência adaptativa.', 'Vestigiais sem função.', 'Resultado do uso e desuso de Lamarck.'],
      1,
      'Têm origens embrionárias distintas mas função semelhante (natação) — convergência adaptativa.',
    ],
  },
  {
    id: 'guide-bio-2',
    subjectId: 'biologia',
    topicId: 'bio-2',
    editalCode: 'BIO 2',
    title: 'Bioquímica, Citologia, Metabolismo, Genética e Biotecnologia',
    subtitle: 'Organelas, respiração/fotossíntese, Leis de Mendel, heredogramas, PCR e CRISPR.',
    readTimeMin: 16,
    tags: ['ENEM', 'Citologia', 'Genética', 'Biotecnologia'],
    s1: [
      '1. Organelas Celulares e Membrana Plasmática',
      'Modelo mosaico fluido: bicamada fosfolipídica com proteínas integradas. Transporte passivo (difusão simples, facilitada e osmose — sem gasto de ATP) vs. ativo (bomba de Na⁺/K⁺ — gasta ATP). Em células vegetais há parede celular de celulose, vacúolo central e cloroplastos. Funções-chave: ribossomo (proteínas), retículo liso (lipídios/detoxificação), Golgi (secreção e acrossomo), lisossomo (digestão intracelular) e mitocôndria (respiração celular e DNA próprio).',
      [
        'Hipótese endossimbiótica: mitocôndrias e cloroplastos possuem DNA circular próprio e dupla membrana.',
        'Meiose gera variabilidade genética (crossing-over na Prófase I) e reduz cromossomos (2n → n).',
      ],
    ],
    s2: [
      '2. Bioenergética: Respiração Celular, Fermentação e Fotossíntese',
      'Respiração aeróbia (glicose + O₂ → CO₂ + H₂O + ATP): Glicólise (citosol, 2 ATP), Ciclo de Krebs (matriz mitocondrial) e Cadeia Respiratória/Fosforilação Oxidativa (cristas mitocondriais, maior produção de ATP; O₂ é aceptor final!). Fermentação (lática nos músculos/iogurte; alcoólica em leveduras/pão) rende só 2 ATP. Fotossíntese: fase clara (tilacoides, fotólise da água libera O₂!) e ciclo de Calvin (estroma, fixa CO₂ em glicose).',
      [
        'Atenção: o O₂ liberado na fotossíntese vem da ÁGUA (H₂O), e NÃO do CO₂!',
        'Plantas fazem respiração celular 24h por dia; fotossíntese só na presença de luz.',
      ],
    ],
    s3: [
      '3. Genética Clássica, Síntese Proteica e Biotecnologia',
      'Regra de ouro de heredogramas: pais iguais (ambos normais ou ambos afetados) com filho(a) diferente → característica do filho é RECESSIVA! No dogma central: DNA → (transcrição) RNAm → (tradução no ribossomo) Proteína. Na biotecnologia: PCR amplifica DNA, enzimas de restrição cortam sequências específicas, transgênicos recebem gene de outra espécie e CRISPR-Cas9 edita genes com precisão.',
      [
        'Código genético é degenerado (vários códons para 1 aminoácido) e quase universal.',
        'Tipagem ABO: alelos Iᴬ e Iᴮ codominantes entre si e dominantes sobre i (O = ii).',
      ],
    ],
    table: `PROCESSO BIOENERGÉTICO | LOCAL CELULAR        | SALDO / RESULTADO
-----------------------+----------------------+---------------------------
Glicólise              | Citosol              | 2 ATP + piruvato
Ciclo de Krebs         | Matriz mitocondrial  | CO₂ + NADH/FADH₂
Cadeia Respiratória    | Cristas mitocondriais| ~26–28 ATP (O₂ → H₂O)
Fotossíntese (Clara)   | Tilacoides           | ATP, NADPH e O₂ (da H₂O)
Ciclo de Calvin        | Estroma cloroplasto  | Fixa CO₂ → Glicose`,
    glossary: [
      ['Codominância', 'Ambos os alelos se expressam simultaneamente no heterozigoto.', 'Sangue AB (IᴬIᴮ).'],
      ['Osmose', 'Difusão de água do meio hipotônico para o hipertônico.', 'Hemácia murcha em solução salina concentrada.'],
      ['Enzima', 'Proteína catalisadora específica (sítio ativo; desnatura em pH/T extremos).', 'Amilase salivar (pH ≈ 7).'],
      ['Transgênico', 'Organismo com gene inserido de outra espécie (GMO).', 'Bactéria produzindo insulina humana.'],
    ],
    example: [
      'Cruzamento ABO (ENEM)',
      'Pai tipo A heterozigoto (Iᴬi) e mãe tipo B heterozigota (Iᴮi) podem ter filho tipo O?',
      'Sim! Probabilidade de i × i = 1/4 (25%). Podem ter filhos A, B, AB ou O (25% cada).',
    ],
    trap: 'Nunca associe "mitocôndria apenas em animais": plantas também possuem mitocôndrias e respiram o tempo todo!',
    q1: [
      'O oxigênio (O₂) liberado para a atmosfera durante a fotossíntese provém diretamente da quebra da molécula de:',
      ['Gás carbônico (CO₂).', 'Glicose (C₆H₁₂O₆).', 'Água (H₂O).', 'ATP.'],
      2,
      'A fotólise da água (reação de Hill), na fase clara dos tilacoides, libera o O₂ atmosférico.',
    ],
    q2: [
      'Qual organela tem função direta de modificar, empacotar e secretar proteínas (como enzimas digestivas) e formar o acrossomo do espermatozoide?',
      ['Complexo de Golgi.', 'Peroxissomo.', 'Centríolo.', 'Retículo liso.'],
      0,
      'O Complexo de Golgi atua na maturação/secreção vesicular e origina o acrossomo.',
    ],
  },
  {
    id: 'guide-bio-3',
    subjectId: 'biologia',
    topicId: 'bio-3',
    editalCode: 'BIO 3',
    title: 'Fisiologia Humana, Botânica, Microbiologia e Imunologia',
    subtitle: 'Hormônios, néfrons, vacina vs. soro, principais doenças endêmicas e fisiologia vegetal.',
    readTimeMin: 15,
    tags: ['ENEM', 'Fisiologia', 'Imunologia', 'Botânica'],
    s1: [
      '1. Sistemas Digestório, Circulatório, Excretor e Endócrino',
      'Digestão: boca (amilase, amido, pH 7), estômago (pepsina, proteínas, pH 2) e duodeno (bile emulsifica gorduras sem enzima + suco pancreático em pH 8). Circulação humana dupla e completa (4 câmaras). No néfron, ADH (antidiurético) aumenta reabsorção de água (urina concentrada); álcool inibe ADH! No pâncreas, insulina reduz glicemia (guarda glicogênio) e glucagon eleva glicemia.',
      [
        'Bile é produzida no FÍGADO e armazenada na vesícula (não contém enzimas!).',
        'Diabetes tipo 1 (autoimune, falta insulina) vs. tipo 2 (resistência à insulina).',
      ],
    ],
    s2: [
      '2. Imunologia, Vírus, Bactérias, Protozoários e Verminoses',
      'Vacina (antígeno → imunização ativa artificial, cria memória imunológica → prevenção). Soro (anticorpos prontos → imunização passiva artificial, ação imediata → tratamento de veneno/tétano). Vírus são parasitas intracelulares obrigatórios (não combatidos por antibióticos!). Protozooses: Doença de Chagas (barbeiro, Trypanosoma), Malária (Anopheles, Plasmodium) e Leishmaniose.',
      [
        'Esquistossomose (barriga d’água): caramujo Biomphalaria + larva cercária.',
        'Dengue, Zika, Chikungunya e Febre Amarela urbana: vetor Aedes aegypti (vírus!).',
      ],
    ],
    s3: [
      '3. Botânica: Vasos Condutores e Hormônios Vegetais',
      'Xilema (lenho) transporta seiva bruta (água e sais minerais) da raiz às folhas (teoria da coesão-tensão-transpiração). Floema (líber) transporta seiva elaborada (açúcares) para toda a planta (corte do anel de Malpighi mata a raiz por inanição!). Auxina controla fototropismo e dominância apical; etileno amadurece frutos; ácido abscísico fecha estômatos em seca.',
      [
        'Briófitas (avasculares, dependem de água p/ reprodução) → Pteridófitas → Gimnospermas (sementes nuas) → Angiospermas (flores e frutos!).',
      ],
    ],
    table: `IMUNIZAÇÃO | O QUE CONTÉM          | TIPO    | DURAÇÃO / USO
-----------+-----------------------+---------+----------------------------
Vacina     | Antígeno atenuado/mRNA| Ativa   | Longa (memória) • Prevenção
Soro       | Anticorpos prontos    | Passiva | Curta (imediata) • Tratamento
Colostro   | Anticorpos maternos   | Passiva | Natural • Proteção do bebê`,
    glossary: [
      ['ADH (Vasopressina)', 'Hormônio da neuro-hipófise que reabsorve água nos néfrons.', 'Inibido pelo álcool → urina diluída.'],
      ['Bile', 'Emulsificante lipídico produzido pelo fígado.', 'Atua como detergente das gorduras.'],
      ['Anel de Malpighi', 'Retirada circular do floema ao redor do caule.', 'Interrompe seiva elaborada para as raízes.'],
      ['Etileno', 'Hormônio vegetal gasoso que acelera amadurecimento de frutos.', 'Banana em saco fechado amadurece mais rápido.'],
    ],
    example: [
      'Fruto verde no saco de papel (ENEM)',
      'Por que embrulhar uma banana verde junto com uma madura acelera seu amadurecimento?',
      'A fruta madura libera gás etileno (hormônio vegetal volátil); o saco aprisiona o gás e estimula a maturação das demais.',
    ],
    trap: 'Atenção: vacina NÃO cura picada aguda de cobra nem substitui soro antiofídico; e antibióticos NÃO tratam dengue, gripe ou covid-19!',
    q1: [
      'Após picada de cobra peçonhenta, o procedimento correto de emergência em hospital é administrar:',
      ['Vacina antiofídica para gerar células de memória.', 'Soro antiofídico contendo anticorpos prontos.', 'Antibiótico de amplo espectro.', 'Glicose e insulina endovenosas.'],
      1,
      'Em situações agudas usa-se soro (imunização passiva imediata com anticorpos prontos).',
    ],
    q2: [
      'O consumo de álcool inibe a secreção do hormônio ADH, provocando:',
      ['Retenção intensa de líquidos nos rins.', 'Aumento do volume de urina mais diluída.', 'Produção acelerada de bile.', 'Fechamento dos estômatos pulmonares.'],
      1,
      'Sem ADH, os túbulos renais reabsorvem menos água → diurese aumentada e desidratação.',
    ],
  },

  // ===================== HUMANAS / FILO / SOCIO (ENEM) =====================
  {
    id: 'guide-hum-1',
    subjectId: 'humanas_filosofia',
    topicId: 'hum-1',
    editalCode: 'HUM 1',
    title: 'História Geral: Antiguidade, Idade Média, Moderna e Século XX',
    subtitle: 'Linha causal essencial para Ciências Humanas no ENEM (democracia, revoluções e Guerra Fria).',
    readTimeMin: 15,
    tags: ['ENEM', 'História Geral', 'Revoluções', 'Guerra Fria'],
    s1: [
      '1. Antiguidade Clássica e Idade Média',
      'A democracia ateniense era direta e restrita (excluía mulheres, estrangeiros/metecos e escravizados). Roma evoluiu de Monarquia → República (Senado e luta entre patrícios e plebeus) → Império. Na Idade Média ocidental, o feudalismo combinava economia agrária/autossuficiente, descentralização política, relações de suserania/vassalagem (nobres) e servidão (camponeses), sob forte hegemonia cultural da Igreja Católica.',
      [
        'Cruzadas e Renascimento Comercial reaqueceram o comércio e as cidades (burguesia).',
        'Humanismo e Renascimento valorizaram antropocentrismo, racionalismo e clássicos greco-romanos.',
      ],
    ],
    s2: [
      '2. Idade Moderna: Absolutismo, Iluminismo e Revoluções',
      'Expansão marítima e mercantilismo (metalismo, balança favorável, pacto colonial). No século XVIII, o Iluminismo combateu o absolutismo e o privilégio estamental (Locke, Montesquieu, Voltaire, Rousseau). A Revolução Industrial (Inglaterra) consolidou o capitalismo fabril, cercamentos (enclosures) e proletariado urbano. A Revolução Francesa (1789) consagrou a Declaração dos Direitos do Homem e do Cidadão.',
      [
        '1ª Rev. Industrial (vapor/têxtil/carvão) vs. 2ª (eletricidade/petróleo/aço/fordismo).',
        'Congresso de Viena (1815) tentou restaurar o absolutismo após Napoleão.',
      ],
    ],
    s3: [
      '3. Século XX: Imperialismo, Guerras Mundiais e Guerra Fria',
      'O neocolonialismo (Conferência de Berlim, 1884–1885) partilhou a África e a Ásia ignorando etnias locais, gerando tensões duradouras. As disputas imperialistas culminaram na 1ª Guerra (1914–1918), Crise de 1929 (New Deal), ascensão fascista/nazista e 2ª Guerra (1939–1945). Na Guerra Fria (1947–1991), bipolaridade EUA (OTAN, Plano Marshall) × URSS (Pacto de Varsóvia), corrida espacial e descolonização afro-asiática.',
      [
        'Conferência de Bandung (1955): origem dos países não alinhados na descolonização.',
        'Queda do Muro de Berlim (1989) e fim da URSS (1991) encerram a Guerra Fria.',
      ],
    ],
    table: `PERÍODO / MARCO     | EIXO PRINCIPAL
--------------------+----------------------------------------------------
Atenas Clássica     | Democracia direta (restrita a cidadãos homens)
Feudalismo          | Suserania/vassalagem (nobres) + servidão (terra)
Iluminismo (XVIII)  | Montesquieu (3 poderes) • Rousseau (vontade geral)
Guerra Fria (47–91) | EUA (OTAN/Marshall) vs. URSS (Varsóvia/Comecon)`,
    glossary: [
      ['Pacto colonial', 'Exclusivo comercial obrigando a colônia a negociar só com a metrópole.', 'Base do mercantilismo europeu.'],
      ['Suserania/Vassalagem', 'Contrato de fidelidade mútua e terra entre nobres feudais.', 'Diferente de servidão (nobre × camponês).'],
      ['Neocolonialismo', 'Partilha afro-asiática do séc. XIX por matérias-primas e mercados.', 'Conferência de Berlim (1884–1885).'],
      ['New Deal', 'Intervenção estatal de Roosevelt para conter a Crise de 1929.', 'Inspirado em ideias keynesianas.'],
    ],
    example: [
      'Atenas × Democracia Moderna (ENEM)',
      'Qual a diferença essencial entre a democracia ateniense e a brasileira atual?',
      'A ateniense era DIRETA (ágora), porém excludente (sem mulheres, metecos ou escravos); a atual é representativa e universal.',
    ],
    trap: 'Atenção: não confunda "servidão" (vínculo senhor–servo com tributos como corveia/talha/banalidade) com "escravidão" (pessoa como mercadoria)!',
    q1: [
      'A partilha do continente africano entre potências europeias, traçando fronteiras artificiais que ignoravam povos locais, ficou conhecida como:',
      ['Tratado de Tordesilhas.', 'Conferência de Berlim (1884–1885).', 'Congresso de Viena (1815).', 'Paz de Vestfália.'],
      1,
      'A Conferência de Berlim formalizou a partilha imperialista da África no final do século XIX.',
    ],
    q2: [
      'O plano econômico norte-americano destinado a reconstruir a Europa Ocidental e conter o avanço soviético após 1945 foi o:',
      ['Plano Marshall.', 'Pacto de Varsóvia.', 'Plano Cruzado.', 'Tratado de Versalhes.'],
      0,
      'O Plano Marshall (1947) injetou bilhões em infraestrutura europeia ocidental na Guerra Fria.',
    ],
  },
  {
    id: 'guide-hum-2',
    subjectId: 'humanas_filosofia',
    topicId: 'hum-2',
    editalCode: 'HUM 2',
    title: 'História do Brasil: Colônia, Império, República e Era Contemporânea',
    subtitle: 'Escravidão, resistência, Império, Era Vargas, Ditadura Militar e Constituição Cidadã de 1988.',
    readTimeMin: 15,
    tags: ['ENEM', 'História do Brasil', 'Vargas', 'Constituição 1988'],
    s1: [
      '1. Brasil Colônia e Império',
      'Economia colonial baseada em plantation (latifúndio, monocultura exportadora e trabalho escravizado), com destaque para açúcar, mineração (séc. XVIII, deslocando o eixo ao Sudeste) e resistência negra (quilombos como Palmares, revoltas). No Império: 1º Reinado (Carta outorgada de 1824 e Poder Moderador), Período Regencial (revoltas como Balaiada no MA, Cabanagem, Sabinada e Farroupilha) e 2º Reinado (café, Guerra do Paraguai, Lei Áurea em 1888).',
      [
        'Lei de Terras (1850): exigiu compra paga da terra, dificultando acesso a ex-escravizados e imigrantes pobres.',
        'Constituição de 1824: Poder Moderador concentrava decisões nas mãos do Imperador.',
      ],
    ],
    s2: [
      '2. República Velha (1889–1930) e Era Vargas (1930–1945)',
      'A República Oligárquica apoiou-se no coronelismo, voto de cabresto e política dos governadores ("café com leite"), enfrentando revoltas como Canudos, Vacina e Chibata. Em 1930, Getúlio Vargas assumiu: Governo Provisório (1930–34), Constitucional (1934–37, voto feminino!) e Estado Novo (1937–45, ditadura com DIP, CSN e CLT em 1943).',
      [
        'Constituição de 1934: instituiu voto secreto, voto feminino e Justiça Eleitoral.',
        'CLT (1943): consolidou direitos trabalhistas urbanos (excluiu inicialmente trabalhadores rurais).',
      ],
    ],
    s3: [
      '3. Populismo, Regime Militar (1964–1985) e Redemocratização',
      'Período 1945–1964: JK ("50 anos em 5", Plano de Metas e Brasília), Jânio Quadros e João Goulart (Reformas de Base). Regime Militar (1964–1985): Atos Institucionais (AI-5/1968 endureceu censura e suspendeu habeas corpus para crimes políticos), "milagre econômico" com concentração de renda e dívida externa. Redemocratização: Anistia (1979), Diretas Já (1984) e Constituição Cidadã de 1988.',
      [
        'CF/88: voto universal (inclusive analfabetos — facultativo!), SUS e amplos direitos sociais.',
        'Plano Real (1994): combateu a hiperinflação com a URV e estabilizou a moeda.',
      ],
    ],
    table: `CONSTITUIÇÃO BR | MARCO HISTÓRICO CHAVE
----------------+------------------------------------------------------
1824 (Império)  | Outorgada • Poder Moderador • Voto censitário
1891 (1ª Rep.)  | Federalismo • Laica • Sem voto feminino/analfabetos
1934 (Vargas)   | Voto feminino e secreto • Direitos trabalhistas
1937 (Est. Novo)| Outorgada ("Polaca") • Censura (DIP) e centralização
1988 (Cidadã)   | SUS, direitos fundamentais, voto facultativo analfabetos`,
    glossary: [
      ['Plantation', 'Latifúndio monocultor voltado à exportação com mão de obra escravizada.', 'Ciclo açucareiro no Nordeste colonial.'],
      ['Lei de Terras (1850)', 'Determinou que terras devolutas só poderiam ser adquiridas por compra.', 'Perpetuou concentração fundiária.'],
      ['AI-5 (1968)', 'Ato que fechou Congresso, cassou mandatos e suspendeu habeas corpus político.', 'Início dos "Anos de Chumbo".'],
      ['Coronelismo', 'Poder político local baseado no voto de cabresto e clientelismo.', 'Base da República Oligárquica.'],
    ],
    example: [
      'Por que o ENEM cobra tanto a Lei de Terras (1850)?',
      'Por que foi aprovada no mesmo ano da Lei Eusébio de Queirós (fim do tráfico negreiro)?',
      'Para impedir que ex-escravizados e imigrantes pobres ocupassem terras devolutas livremente, mantendo mão de obra dependente das grandes fazendas.',
    ],
    trap: 'Nunca confunda o voto feminino (1932/1934, Vargas) com o voto do analfabeto (somente em 1985/CF de 1988!).',
    q1: [
      'A Revolta da Balaiada (1838–1841), ocorrida na província do Maranhão com participação de vaqueiros, artesãos e escravizados, inseriu-se no:',
      ['Primeiro Reinado.', 'Período Regencial.', 'Estado Novo.', 'Regime Militar.'],
      1,
      'A Balaiada foi uma das grandes revoltas populares do Período Regencial brasileiro.',
    ],
    q2: [
      'A Consolidação das Leis do Trabalho (CLT, 1943) foi promulgada durante qual fase da Era Vargas?',
      ['Governo Provisório (1930–1934).', 'Governo Constitucional (1934–1937).', 'Estado Novo (1937–1945).', 'Segundo Governo Vargas (1951–1954).'],
      2,
      'Promulgada em 1º de maio de 1943, em pleno Estado Novo (1937–1945).',
    ],
  },
  {
    id: 'guide-hum-3',
    subjectId: 'humanas_filosofia',
    topicId: 'hum-3',
    editalCode: 'HUM 3',
    title: 'Filosofia e Sociologia: Clássicos, Ética, Política e Brasil',
    subtitle: 'De Sócrates a Foucault + Durkheim, Marx, Weber, Freyre, Sérgio Buarque e Darcy Ribeiro.',
    readTimeMin: 15,
    tags: ['ENEM', 'Filosofia', 'Sociologia', 'Redação'],
    s1: [
      '1. Filosofia Antiga e Moderna (Política e Epistemologia)',
      'Pré-Socráticos buscaram a arché pela razão (logos), superando o mito. Sócrates (maiêutica), Platão (mundo das ideias) e Aristóteles (ética da justa medida e política). Na Modernidade, Maquiavel separou política da moral cristã (virtù e fortuna); os contratualistas explicaram o Estado: Hobbes (absolutismo, "homem lobo do homem"), Locke (direitos naturais/propriedade, liberalismo) e Rousseau (vontade geral/soberania popular).',
      [
        'Racionalismo (Descartes: razão inata) vs. Empirismo (Locke/Hume: tábula rasa e experiência).',
        'Immanuel Kant: ética do dever e imperativo categórico (fim em si mesmo, nunca só meio).',
      ],
    ],
    s2: [
      '2. Filosofia Contemporânea e Escola de Frankfurt',
      'Hannah Arendt formulou a "banalidade do mal" (ausência de pensamento crítico). Michel Foucault analisou biopoder, sociedade disciplinar e microfísica do poder. Adorno e Horkheimer criaram o conceito de Indústria Cultural (padronização da arte como mercadoria de consumo). Jürgen Habermas destacou o agir comunicativo e a esfera pública democrática.',
      [
        'Repertórios curinga para Redação ENEM: Bauman (modernidade líquida), Foucault, Arendt e Paulo Freire!',
      ],
    ],
    s3: [
      '3. Sociologia Clássica e Intérpretes do Brasil',
      'Émile Durkheim: fato social (coercitivo, exterior e geral) e solidariedade mecânica vs. orgânica. Karl Marx: materialismo histórico, luta de classes, mais-valia e alienação. Max Weber: ação social com sentido, tipos de dominação (tradicional, carismática, racional-legal) e desencantamento do mundo. No Brasil: Gilberto Freyre (casa-grande e senzala), Sérgio Buarque (homem cordial/patrimonialismo) e Darcy Ribeiro (O Povo Brasileiro).',
      [
        'Atenção: "homem cordial" em Sérgio Buarque NÃO significa gentil — significa agir pelo coração/afeto pessoal em vez da regra impessoal!',
      ],
    ],
    table: `PENSADOR         | CONCEITO-CHAVE                           | APLICAÇÃO EM PROVA
-----------------+------------------------------------------+------------------------
Durkheim         | Fato social (CEG) e anomia               | Coesão social e regras
Marx             | Mais-valia e luta de classes             | Alienação no trabalho
Weber            | Ação social e burocracia racional-legal  | Dominação e Estado
Sérgio Buarque   | Homem cordial (Raízes do Brasil)         | Patrimonialismo no BR`,
    glossary: [
      ['Maiêutica', 'Método socrático de perguntas para "dar à luz" o conhecimento.', 'Oposto ao relativismo pago dos sofistas.'],
      ['Imperativo categórico', 'Dever moral universalizável proposto por Kant.', 'Tratar a humanidade sempre como fim.'],
      ['Fato social', 'Padrão coletivo coercitivo, exterior e geral (Durkheim).', 'Idioma, moeda e leis.'],
      ['Indústria cultural', 'Mercantilização e padronização da cultura de massa.', 'Conceito de Adorno e Horkheimer.'],
    ],
    example: [
      'Homem cordial na prova do ENEM',
      'Um texto descreve um cidadão tentando usar amizade pessoal com um fiscal para furar uma fila. Qual conceito sociológico explica isso?',
      'O "homem cordial" de Sérgio Buarque de Holanda: predominância do afeto e da intimidade pessoal sobre a impessoalidade da esfera pública.',
    ],
    trap: 'Nunca associe "homem cordial" a "educado e pacífico": na sociologia brasileira ele indica mistura entre público e privado (coração/emoção)!',
    q1: [
      'Segundo Émile Durkheim, um fato social pode ser identificado pelas três características:',
      ['Subjetividade, isolamento e espontaneidade.', 'Coercitividade, exterioridade e generalidade.', 'Mais-valia, alienação e luta de classes.', 'Carisma, tradição e afeto pessoal.'],
      1,
      'Macete CEG de Durkheim: Coercitivo, Exterior ao indivíduo e Geral na sociedade.',
    ],
    q2: [
      'Na filosofia política de John Locke, o contrato social tem como finalidade primordial proteger:',
      ['O poder absoluto e ilimitado do monarca.', 'Os direitos naturais (vida, liberdade e propriedade).', 'A abolição total da propriedade privada.', 'A censura estatal sobre a ciência.'],
      1,
      'Locke é pai do liberalismo político: o Estado nasce para preservar vida, liberdade e propriedade.',
    ],
  },

  // ===================== INGLÊS (ENEM & ITA) =====================
  {
    id: 'guide-ing-1',
    subjectId: 'ingles',
    topicId: 'ing-1',
    editalCode: 'ING 1',
    title: 'Leitura Instrumental, Charges, Poemas e Inferência (ENEM)',
    subtitle: 'Skimming, scanning, cognatos, false friends e ironia em tirinhas e artigos.',
    readTimeMin: 12,
    tags: ['ENEM', 'Inglês', 'Reading', 'False Friends'],
    s1: [
      '1. Estratégias de Leitura: Skimming e Scanning',
      'No ENEM, você NÃO precisa traduzir cada palavra! Comece lendo o comando da questão em português e a fonte do texto (jornal, blog, poema, ONU). Use skimming (leitura rápida do título, subtítulos e 1ª frase de cada parágrafo) para captar o tema central, e scanning (varredura visual por números, nomes próprios e palavras-chave) para localizar a resposta exata.',
      [
        'Atenção à ironia em charges/tirinhas: observe expressão facial, contraste visual e pontuação.',
        'Evite alternativas extremas com "only", "never", "always" sem respaldo literal.',
      ],
    ],
    s2: [
      '2. Cognatos Verdadeiros vs. Falsos Cognatos (False Friends)',
      'Cognatos facilitam a leitura (important, energy, innovation). Já os falsos cognatos geram pegadinhas fatais tanto no ENEM quanto no ITA!',
      [
        'actually = na verdade (atualmente = currently).',
        'pretend = fingir (pretender = intend).',
        'parents = pais (parentes = relatives).',
        'push = empurrar (puxar = pull) | library = biblioteca (livraria = bookstore).',
        'support = apoiar/sustentar | fabric = tecido | novel = romance literário.',
      ],
    ],
    s3: [
      '3. Referenciação Pronominal e Sufixos/Prefixos',
      'Identifique a que termos "it", "they", "them", "this", "which", "whose" se referem. Prefixos negativos (un-, dis-, in-, im-, non-, mis-) invertem completamente o sentido da alternativa.',
      [
        'Sufixo -less = sem (wireless, careless, harmless).',
        'Sufixo -ful = cheio de (harmful, useful, powerful).',
      ],
    ],
    table: `FALSE FRIEND  | SIGNIFICADO REAL | TRADUÇÃO CORRETA DA PALAVRA BR
--------------+------------------+-------------------------------
actually      | na verdade       | atualmente = currently
pretend       | fingir           | pretender = intend
eventually    | finalmente       | eventualmente = occasionally
attend        | comparecer       | atender (telefone) = answer
realize       | perceber         | realizar = accomplish`,
    glossary: [
      ['Skimming', 'Leitura panorâmica para captar ideia central do texto.', 'Título + primeiras frases de cada parágrafo.'],
      ['Scanning', 'Busca dirigida por dado específico (data, número, termo).', 'Procurar "2023" ou "%".'],
      ['False friend', 'Palavra parecida com o português mas de sentido diferente.', 'Push = empurrar (não puxar!).'],
      ['Affix (-less)', 'Sufixo de negação / ausência.', 'Harmless = inofensivo.'],
    ],
    example: [
      'Pegadinha de falso cognato em prova',
      '"Scientists actually realized that the fabric was harmless." Como traduzir com precisão?',
      '"Os cientistas na verdade perceberam que o tecido era inofensivo." (3 falsos cognatos + sufixo -less!).',
    ],
    trap: 'Cuidado com "eventually": em inglês significa "por fim / eventualmente no final de tudo" (não "às vezes", que é "occasionally").',
    q1: [
      'No contexto "She pretended to attend the lecture, although her parents were unaware", os termos destacados significam:',
      ['Pretendeu — atender — parentes.', 'Fingiu — comparecer — pais.', 'Preparou — tentar — amigos.', 'Acreditou — assistir — avós.'],
      1,
      'Pretend = fingir; attend = comparecer; parents = pais.',
    ],
    q2: [
      'O adjetivo "unreliable" em um artigo científico significa:',
      ['Confiável.', 'Não confiável.', 'Renovável.', 'Reutilizável.'],
      1,
      'Prefixo negativo "un-" + rely (confiar) + "-able" = não confiável.',
    ],
  },
  {
    id: 'guide-ing-2',
    subjectId: 'ingles',
    topicId: 'ing-2',
    editalCode: 'ING 2',
    title: 'Gramática Avançada ITA: Tenses, Conditionals, Subjunctive & Phrasal Verbs',
    subtitle: 'Os tópicos mais técnicos da 1ª Fase de Inglês do Instituto Tecnológico de Aeronáutica.',
    readTimeMin: 15,
    tags: ['ITA', 'Inglês', 'Grammar', 'Phrasal Verbs'],
    s1: [
      '1. Tempos Perfeitos, Modais e Passive Voice',
      'Present Perfect (have/has + V3) liga o passado ao presente ou indica tempo indeterminado (since, for, yet, already, just) — nunca use com data fechada passada ("yesterday" pede Simple Past!). Past Perfect (had + V3) marca o "passado do passado". Modais de dedução passada: "must have + V3" (certeza positiva) vs. "can’t have + V3" (impossibilidade).',
      [
        'For + duração ("for three years"); Since + ponto inicial ("since 2021").',
        'Passive voice: be (no tempo da ativa) + past participle (V3).',
      ],
    ],
    s2: [
      '2. Conditionals, Inversão Formal e Mandative Subjunctive',
      'O ITA adora inversões condicionais (sem "if"): 1st ("Should you need..."), 2nd ("Were I you..."), 3rd ("Had they checked..."). Também cobra o Mandative Subjunctive após verbos/adjetivos de exigência (insist, demand, recommend, essential, vital): usa-se sempre o bare infinitive (sem -s e sem to!): "The committee insisted that he be present."',
      [
        '3rd Conditional: If + Past Perfect → would/could/might + have + V3.',
        'Inversão negativa: Never have I seen / Rarely does it rain / Not only did he pass...',
      ],
    ],
    s3: [
      '3. Phrasal Verbs Recorrentes em Provas Militares/ITA',
      'Um verbo + partícula altera radicalmente o sentido literal. Memorize os blocos mais frequentes: put off (adiar), call off (cancelar), turn down (recusar/abaixar), bring about (provocar), come across (encontrar por acaso), look up to (admirar), run out of (ficar sem), carry out (realizar/executar).',
      [
        'Diferença: "put off" (adiar) vs. "put out" (apagar fogo) vs. "put up with" (tolerar).',
      ],
    ],
    table: `ESTRUTURA ITA          | EXEMPLO CORRETO
-----------------------+--------------------------------------------------
Inverted 3rd Cond.     | Had he studied, he would have passed.
Mandative Subjunctive  | It is vital that the report be submitted today.
Negative Inversion     | Never before had the team launched such a rocket.
Used to vs. Be used to | Used to work (hábito) | Be used to working (acostumado)`,
    glossary: [
      ['Mandative Subjunctive', 'Verbo na forma base após insist/demand/suggest/vital + that.', '"Suggested that she go" (não "goes").'],
      ['Be used to + -ing', 'Estar acostumado a algo (gerúndio!).', '"I am used to studying late."'],
      ['Call off / Put off', 'Cancelar / Adiar.', 'Clássicos de phrasal verbs no ITA.'],
      ['Tag question', 'Pergunta curta final invertida.', '"She hasn’t left, has she?"'],
    ],
    example: [
      'Substituição formal de Conditional (ITA)',
      'Como reescrever "If the sensor had failed, the mission would have aborted" sem usar "if"?',
      '"Had the sensor failed, the mission would have aborted." (Inversão de auxiliar + sujeito).',
    ],
    trap: 'Cuidado com "suggest/recommend": em inglês NUNCA diga "He suggested me to study" — o correto é "He suggested that I study" (bare infinitive)!',
    q1: [
      'Assinale a frase gramaticalmente correta segundo o padrão formal do ITA:',
      ['The director demanded that the test is repeated.', 'The director demanded that the test be repeated.', 'The director demanded the test to repeat.', 'The director demanded that the test repeating.'],
      1,
      'Após "demanded that", emprega-se o Mandative Subjunctive ("be repeated").',
    ],
    q2: [
      'O phrasal verb "put off" na frase "They decided to put off the launch due to heavy rain" equivale a:',
      ['Cancel.', 'Postpone.', 'Accelerate.', 'Investigate.'],
      1,
      'Put off = postpone (adiar); call off = cancel (cancelar).',
    ],
  },
  {
    id: 'guide-ing-3',
    subjectId: 'ingles',
    topicId: 'ing-3',
    editalCode: 'ING 3',
    title: 'Conectores, Coesão Discursiva e Textos Científicos/Aeroespaciais',
    subtitle: 'Domine linkers acadêmicos (whereas, despite, albeit, hence) e leitura técnica.',
    readTimeMin: 12,
    tags: ['ENEM', 'ITA', 'Linkers', 'Coesão'],
    s1: [
      '1. Família dos Conectores (Linkers) por Relação Lógica',
      'Conectores revelam a direção argumentativa antes mesmo de você entender o vocabulário técnico. Contraste/concessão: however, nevertheless, nonetheless, whereas, although, even though, albeit, despite, in spite of. Causa/razão: because, since, as, due to, owing to. Consequência: therefore, thus, hence, consequently. Adição: moreover, furthermore, besides, in addition.',
      [
        'Regra de sintaxe: although/even though + ORAÇÃO (verbo); despite/in spite of + SUBSTANTIVO/GERÚNDIO (e NUNCA "despite of"!).',
      ],
    ],
    s2: [
      '2. Colocações Preposicionais e Quantificadores',
      'Acompanham verbos/adjetivos fixos: interested in, capable of, responsible for, rely on, consist of, comply with, focus on. Quantificadores: few/a few (contáveis) vs. little/a little (incontáveis) — "few" sem "a" tem tom negativo (quase nenhum!).',
      [
        'Information, advice, equipment, research e knowledge são INCONTÁVEIS em inglês (sem plural com -s!).',
      ],
    ],
    s3: [
      '3. Leitura de Textos Científicos (Estilo ITA / Nature / IEEE)',
      'Artigos técnicos seguem estrutura lógica: Abstract → Hypothesis → Methodology → Results → Limitations/Conclusion. Preste atenção a "hedging" (linguagem cautelosa: may, might, suggests, appears to) — bancas cobram a diferença entre hipótese sugerida e certeza absoluta!',
      [
        'Unless = "if... not" (a menos que): "Unless fuel runs out..." = "If fuel does not run out...".',
      ],
    ],
    table: `RELAÇÃO    | + ORAÇÃO (S + V)             | + SUBSTANTIVO / -ING
-----------+------------------------------+---------------------------
Concessão  | although, though, even though| despite, in spite of
Causa      | because, since, as           | because of, due to, owing to
Condição   | if, unless, provided that    | in case of, without
Resultado  | therefore, thus, hence       | as a result of`,
    glossary: [
      ['Whereas / While', 'Enquanto (estabelecendo contraste direto).', '"A rises, whereas B falls."'],
      ['Albeit', 'Embora / ainda que (uso acadêmico conciso).', '"Accurate, albeit slow."'],
      ['Hence / Thus', 'Portanto / por conseguinte.', 'Introduz conclusão lógica.'],
      ['Hedging', 'Uso de verbos modais para indicar cautela científica.', '"The data suggest..." vs. "proves".'],
    ],
    example: [
      'Escolha de conector (ITA)',
      '"____ the severe turbulence, the aircraft landed safely." Qual opção: Although, Despite ou Despite of?',
      'Apenas "Despite" (ou "In spite of"), pois "the severe turbulence" é sintagma nominal (sem verbo!).',
    ],
    trap: 'Jamais marque "despite of" — "despite" nunca recebe a preposição "of"!',
    q1: [
      'Assinale a alternativa que completa corretamente: "____ it was raining heavily, the launch proceeded."',
      ['Despite', 'Because of', 'Although', 'Due to'],
      2,
      '"It was raining" é uma oração completa (sujeito + verbo), exigindo "Although".',
    ],
    q2: [
      'O termo "nevertheless" no início de um parágrafo estabelece relação de:',
      ['Adição.', 'Consequência.', 'Contraste / concessão.', 'Finalidade.'],
      2,
      'Nevertheless equivale a "todavia / no entanto / contudo".',
    ],
  },

  // ===================== MATEMÁTICA ITA/IME =====================
  {
    id: 'guide-ita-mat-1',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-1',
    editalCode: 'ITAM 1',
    title: 'Números Complexos, Raízes da Unidade, Polinômios e Equações Algébricas',
    subtitle: 'Argand-Gauss, De Moivre, Teorema do Resto, Girard e raízes conjugadas no nível ITA.',
    readTimeMin: 18,
    tags: ['ITA', 'IME', 'Complexos', 'Polinômios'],
    s1: [
      '1. Números Complexos: Forma Trigonométrica, Euler e Geometria',
      'Um complexo z = a + bi = |z|(cos θ + i·sen θ) = |z|·e^(iθ) opera como vetor e rotação no plano de Argand-Gauss. Multiplicar por i gira 90° no sentido anti-horário. As n raízes de zⁿ = w formam os vértices de um polígono regular de n lados centrado na origem (com ângulo central 2π/n). O polinômio 1 + z + ... + z^(n−1) = (zⁿ − 1)/(z − 1) anula-se exatamente nas raízes n-ésimas da unidade exceto z = 1!',
      [
        'Potências cíclicas de i (mod 4): i⁰ = 1 | i¹ = i | i² = −1 | i³ = −i.',
        'Fórmula de De Moivre: zⁿ = |z|ⁿ·cis(nθ).',
        'Módulo: |z·w| = |z|·|w| e |z|² = z·z̄.',
      ],
    ],
    s2: [
      '2. Polinômios: Resto, D’Alembert e Briot-Ruffini',
      'Teorema do Resto: o resto de P(x) ÷ (x − a) é P(a). Se P(a) = 0, a é raiz (D’Alembert) e podemos reduzir o grau por Briot-Ruffini. Se P(x) é divisível por (x − a)·(x − b) (a ≠ b), então P(a) = 0 e P(b) = 0. Para multiplicidade k, a raiz anula P e suas (k − 1) primeiras derivadas!',
      [
        'P(1) = soma de todos os coeficientes; P(0) = termo independente.',
        'Teorema Fundamental da Álgebra: grau n ≥ 1 ⇒ exatamente n raízes em ℂ (contando multiplicidade).',
      ],
    ],
    s3: [
      '3. Relações de Girard e Raízes Conjugadas',
      'Para aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₀ = 0: soma das raízes = −aₙ₋₁/aₙ; soma dos produtos dois a dois = +aₙ₋₂/aₙ; produto de todas = (−1)ⁿ·a₀/aₙ. Se todos os coeficientes forem REAIS e a + bi for raiz, a − bi também é raiz (mesma multiplicidade) — logo, polinômios reais de grau ímpar têm sempre pelo menos 1 raiz real!',
      [
        'Teorema das raízes racionais: p/q (p divisor de a₀; q divisor de aₙ).',
      ],
    ],
    table: `CONCEITO               | EXPRESSÃO CHAVE
-----------------------+--------------------------------------------------
Forma exponencial      | z = |z| · e^(iθ) = |z|(cos θ + i·sen θ)
Raízes da unidade      | 1 + z + ... + z^(n−1) = (zⁿ − 1)/(z − 1), z ≠ 1
Girard (grau 3)        | r₁+r₂+r₃ = −b/a | r₁r₂+r₁r₃+r₂r₃ = c/a | prod = −d/a
Multiplicidade k       | P(a) = P'(a) = ... = P^(k−1)(a) = 0`,
    glossary: [
      ['Argand-Gauss', 'Plano cartesiano que representa z = a + bi como ponto (a, b).', 'Eixo horizontal = Re; vertical = Im.'],
      ['De Moivre', 'Fórmula para potências e raízes complexas.', 'zⁿ = rⁿ·cis(nθ).'],
      ['Raízes conjugadas', 'Pares a ± bi que ocorrem juntos em P(x) ∈ ℝ[x].', 'Polinômio real de grau ímpar tem raiz real.'],
      ['Multiplicidade', 'Quantas vezes (x − a) aparece fatorado em P(x).', 'Zera derivadas sucessivas até ordem k−1.'],
    ],
    example: [
      'Área das raízes de 1 + z + ... + z⁷ = 0 (ITA 2018)',
      'As 7 raízes estão em |z| = 1 e excluem z = 1 (vértice do octógono regular). Qual a área?',
      'Octógono regular = 8·(1/2)·1·1·sen 45° = 2√2. Triângulo retirado em z=1: base √2, altura 1−√2/2 → área (√2−1)/2. Total = (3√2 + 1)/2.',
    ],
    trap: 'Lembre-se: o Teorema das Raízes Conjugadas exige coeficientes REAIS! Se os coeficientes forem complexos, a + bi pode aparecer sem a − bi.',
    q1: [
      'O valor de i^(2027) (onde i² = −1) é:',
      ['1', '−1', 'i', '−i'],
      3,
      '2027 mod 4 = 3 → i^(2027) = i³ = −i.',
    ],
    q2: [
      'Um polinômio real P(x) de grau 3 tem raiz complexa 2 + 3i e P(0) = −26. Se o coeficiente líder é 1, a raiz real de P(x) é:',
      ['1', '2', '−2', '3'],
      1,
      'Raízes: 2+3i, 2−3i e r. Produto = −P(0)/1 = 26 ⇒ (4+9)·r = 26 ⇒ 13r = 26 ⇒ r = 2!',
    ],
  },
  {
    id: 'guide-ita-mat-2',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-2',
    editalCode: 'ITAM 2',
    title: 'Matrizes, Determinantes, Posto, Sistemas e Combinatória Avançada',
    subtitle: 'Identidades matriciais do ITA, Rouché-Capelli, Binômio de Newton e contagem de pares.',
    readTimeMin: 18,
    tags: ['ITA', 'IME', 'Matrizes', 'Binômio', 'Combinatória'],
    s1: [
      '1. Álgebra Matricial, Inversas e Característica (Posto)',
      'Multiplicação de matrizes NÃO é comutativa em geral, mas se (I − A)(I − B) = I, então (I − A) e (I − B) são inversas uma da outra e comutam (técnica clássica do ITA 2018!). O posto (característica r) é a dimensão do espaço-linha (número máximo de linhas linearmente independentes). Matriz A(n×n) é inversível ⇔ det(A) ≠ 0 ⇔ r = n.',
      [
        'det(k·A) = kⁿ · det(A) (cuidado: k sai elevado à ordem n!).',
        '(A·B)⁻¹ = B⁻¹·A⁻¹ e (A·B)ᵗ = Bᵗ·Aᵗ (inverte a ordem!).',
        'Rouché-Capelli: SPD (r_A = r_c = n), SPI (r_A = r_c < n), SI (r_A < r_c).',
      ],
    ],
    s2: [
      '2. Binômio de Newton e Termo Independente',
      'O termo geral de (x + y)ⁿ é T_{k+1} = C(n, k)·x^(n−k)·y^k. Para achar o termo independente de x em (ax^p + bx^q)^n, iguale o expoente total de x a zero: p(n − k) + qk = 0. A soma dos coeficientes numéricos obtém-se substituindo todas as variáveis por 1!',
      [
        'Relação de Stifel: C(n, k) + C(n, k+1) = C(n+1, k+1).',
        'Soma da linha n do Triângulo de Pascal: 2ⁿ.',
      ],
    ],
    s3: [
      '3. Teoria dos Números (MMC/MDC) e Combinatória em Geometria',
      'Se N = p₁^(e₁)·p₂^(e₂)·...·pₖ^(eₖ), o número de divisores positivos é ∏(eᵢ + 1). O número de pares ORDENADOS (A, B) com MMC(A, B) = N é ∏(2eᵢ + 1); para pares NÃO ORDENADOS {(A, B) ≡ (B, A)}, fazemos (∏(2eᵢ + 1) + 1)/2! Em combinatória geométrica, conte triângulos/quadriláteros excluindo pontos colineares.',
      [
        'Pequeno Teorema de Fermat (p primo, p ∤ a): a^(p−1) ≡ 1 (mod p).',
        'Lema de Kaplansky e soluções inteiras não negativas (barras e estrelas): C(n+k−1, k−1).',
      ],
    ],
    table: `PROPRIEDADE / FÓRMULA  | REGRA EXATA
-----------------------+----------------------------------------------------
det(k·Aₙₓₙ)            | kⁿ · det(A)
(A · B)⁻¹              | B⁻¹ · A⁻¹
Pares ordenados MMC=N  | ∏ (2·eᵢ + 1)  |  Não ordenados: (Total + 1) / 2
Termo geral binomial   | T_{k+1} = C(n, k) · a^(n−k) · b^k
Soluções x₁+...+xₖ=n   | C(n + k − 1, k − 1)  (inteiros ≥ 0)`,
    glossary: [
      ['Característica (posto)', 'Número de linhas LI após escalonamento.', 'Matriz aᵢⱼ = xᵢ + yⱼ tem posto máx. 2.'],
      ['Rouché-Capelli', 'Classificação de sistemas via posto da incompleta e ampliada.', 'SI se posto(A) < posto(A|b).'],
      ['Termo independente', 'Termo de grau zero em x na expansão binomial.', 'Resolve p(n−k) + qk = 0.'],
      ['Vandermonde', 'Matriz de potências crescentes de cada coluna/linha.', 'det = ∏(aⱼ − aᵢ) para j > i.'],
    ],
    example: [
      'Pares não ordenados com MMC = 126·10³ (ITA 2018)',
      'Quantos pares {A, B} de inteiros positivos têm MMC(A, B) = 126.000?',
      '126.000 = 2⁴·3²·5³·7¹ ⇒ ordenados = 9·5·7·3 = 945 ⇒ não ordenados = (945 + 1)/2 = 473.',
    ],
    trap: 'Nunca multiplique det(3A) apenas por 3: em matriz 4×4 o fator é 3⁴ = 81!',
    q1: [
      'Se A é uma matriz quadrada 3×3 com det(A) = 5, então det(2·A⁻¹) vale:',
      ['10/5 = 2', '8/5', '2/5', '40'],
      1,
      'det(2·A⁻¹) = 2³ · det(A⁻¹) = 8 · (1/5) = 8/5.',
    ],
    q2: [
      'A soma de todos os coeficientes numéricos no desenvolvimento de (3x − 2)⁶ é:',
      ['1', '64', '729', '−1'],
      0,
      'Substituindo x = 1: (3·1 − 2)⁶ = 1⁶ = 1!',
    ],
  },
  {
    id: 'guide-ita-mat-3',
    subjectId: 'matematica_ita',
    topicId: 'ita-mat-3',
    editalCode: 'ITAM 3',
    title: 'Geometria Analítica, Cônicas, Trigonometria Avançada e Cálculo Básico',
    subtitle: 'Elipse, hipérbole, parábola, prostaférese, arcos duplos e otimização por derivadas.',
    readTimeMin: 17,
    tags: ['ITA', 'IME', 'Cônicas', 'Trigonometria', 'Cálculo'],
    s1: [
      '1. Retas, Circunferências e Cônicas (Excentricidade)',
      'Distância de ponto (x₀, y₀) à reta Ax + By + C = 0: d = |Ax₀ + By₀ + C|/√(A² + B²). Elipse: a² = b² + c² e excentricidade e = c/a ∈ (0, 1). Hipérbole: c² = a² + b² e e = c/a > 1 (assíntotas y = ±(b/a)x). Parábola: e = 1 (equidistante de foco e diretriz).',
      [
        'Condição de tangência entre reta e cônica: substitua e imponha Δ = 0!',
        'Equação reduzida da circunferência: (x − x₀)² + (y − y₀)² = R².',
      ],
    ],
    s2: [
      '2. Trigonometria Avançada: Arcos e Transformação em Produto',
      'Domine as identidades fundamentais: sen(2a) = 2·sen a·cos a; cos(2a) = cos²a − sen²a = 2cos²a − 1 = 1 − 2sen²a; sen(3a) = 3sen a − 4sen³a. Na resolução de equações trigonométricas, não esqueça de checar o domínio da tangente/secante e restringir soluções ao intervalo dado!',
      [
        'Prostaférese: sen p + sen q = 2·sen((p+q)/2)·cos((p−q)/2).',
        'Equação auxiliar: a·sen x + b·cos x = √(a² + b²)·sen(x + φ).',
      ],
    ],
    s3: [
      '3. Limites, Derivadas e Otimização (Ferramenta de Velocidade no ITA)',
      'Mesmo quando o edital não exige cálculo formal, derivadas resolvem máximos/mínimos, tangentes e L’Hôpital em segundos! Regra da potência: (xⁿ)′ = n·x^(n−1). Ponto crítico: f′(x) = 0 (mínimo se f″ > 0; máximo se f″ < 0). Limite fundamental: lim (sen x)/x = 1 quando x → 0.',
      [
        'Regra da cadeia: [f(g(x))]′ = f′(g(x))·g′(x).',
        'Poliedros convexos (Euler): V − A + F = 2; soma dos ângulos das faces = 360°·(V − 2).',
      ],
    ],
    table: `CÔNICA     | RELAÇÃO FUNDAMENTAL | EXCENTRICIDADE (e) | SOMA / DIFERENÇA FOCAL
-----------+---------------------+--------------------+-----------------------
Elipse     | a² = b² + c²        | 0 < e = c/a < 1    | PF₁ + PF₂ = 2a
Hipérbole  | c² = a² + b²        | e = c/a > 1        | |PF₁ − PF₂| = 2a
Parábola   | y² = 2px (ou 4fx)   | e = 1              | d(P, F) = d(P, diretriz)`,
    glossary: [
      ['Excentricidade', 'Mede o quão "achatada" ou "aberta" é uma cônica.', 'e = 0 → circunferência; e = 1 → parábola.'],
      ['Prostaférese', 'Fórmulas que convertem soma/diferença trigonométrica em produto.', 'Vital para equações sen a + sen b = 0.'],
      ['Regra da cadeia', 'Derivada de função composta.', 'Ex.: (e^(3x))′ = 3·e^(3x).'],
      ['Assíntota', 'Reta da qual a curva da hipérbole se aproxima indefinidamente.', 'y = ±(b/a)x na hipérbole horizontal.'],
    ],
    example: [
      'Retângulo de área máxima com perímetro 20',
      'Quais dimensões x e y maximizam A = x·y com 2x + 2y = 20?',
      'y = 10 − x ⇒ A(x) = 10x − x². Derivando: A′(x) = 10 − 2x = 0 ⇒ x = 5, y = 5 (quadrado, A = 25!).',
    ],
    trap: 'Na elipse, "a" é SEMPRE o maior semieixo (a > b e a > c). Já na hipérbole, "c" é o maior (c > a e c > b)!',
    q1: [
      'Uma cônica de equação x²/25 + y²/9 = 1 possui excentricidade igual a:',
      ['3/5', '4/5', '5/4', '1'],
      1,
      'Elipse: a² = 25 (a=5), b² = 9 ⇒ c² = 25 − 9 = 16 (c=4). Logo, e = c/a = 4/5.',
    ],
    q2: [
      'O valor máximo da função f(x) = 3·sen(x) + 4·cos(x) para x ∈ ℝ é:',
      ['3', '4', '5', '7'],
      2,
      'Pelo método do ângulo auxiliar: máximo = √(a² + b²) = √(9 + 16) = √25 = 5!',
    ],
  },

  // ===================== OAB — ÉTICA PROFISSIONAL =====================
  {
    id: 'guide-oab-et-1',
    subjectId: 'oab_etica',
    topicId: 'oab-et-1',
    editalCode: 'OAB-E 1',
    title: 'Inscrição, Atividades Privativas, Prerrogativas e Honorários (EOAB)',
    subtitle: 'Os artigos mais cobrados pela FGV em Ética (8 das 80 questões da 1ª Fase!).',
    readTimeMin: 15,
    tags: ['OAB', 'FGV', 'Estatuto OAB', 'Prerrogativas'],
    s1: [
      '1. Atividades Privativas e Inscrição na OAB',
      'São privativos de advogado: postulação em juízo (salvo HC, Juizados Especiais até 20 SM em 1º grau, Justiça do Trabalho e revisão criminal) e atividades de consultoria, assessoria e direção jurídicas. Inscrição suplementar é obrigatória quando o advogado atua em mais de 5 causas por ano em outra seccional (não contam causas em substabelecimento eventual ou perante tribunais superiores!).',
      [
        'Art. 8º EOAB: capacidade civil, diploma, título eleitoral/quitação militar, aprovação no Exame de Ordem e idoneidade moral.',
        'Atos praticados por não inscrito ou impedido/suspenso são NULOS (art. 4º).',
      ],
    ],
    s2: [
      '2. Prerrogativas Essenciais do Advogado (Arts. 6º–7º)',
      'Não há hierarquia nem subordinação entre advogados, magistrados e membros do MP. Direito de comunicar-se reservadamente com cliente preso MESMO SEM PROCURAÇÃO. Inviolabilidade do escritório (só quebrada com indícios de crime pelo advogado + decisão motivada + mandado específico + representante da OAB). Prisão antes do trânsito em julgado: sala de Estado-Maior ou domiciliar.',
      [
        'Exame de autos findos sem procuração (salvo sigilo). Em andamento: sem sigilo pode consultar!',
        'Sustentação oral: assegurada em recursos específicos após leitura do relatório.',
      ],
    ],
    s3: [
      '3. Honorários Advocatícios (Contratuais, Arbitrados e Sucumbenciais)',
      'Os honorários pertencem ao ADVOGADO (SV 47/STF: natureza alimentar, privilégio concursal). Não podem ser inferiores à tabela da Seccional nem superiores ao proveito econômico do cliente (quota litis). Prescrição da ação de cobrança/execução: 5 anos (art. 25). Advogado que substabelece com reserva divide os honorários proporcionalmente.',
      [
        'Fato clássico FGV: se o cliente revogar o mandato sem culpa, não apaga o direito aos honorários proporcionais.',
        'O advogado pode destacar seus honorários contratuais juntando o contrato antes da expedição do precatório/mandado.',
      ],
    ],
    table: `TIPO DE HONORÁRIO | NATUREZA / QUEM PAGA       | PRESCRIÇÃO / REGRA
------------------+----------------------------+-----------------------------
Contratual        | Acordo livre (cliente)     | 5 anos (art. 25 EOAB)
Arbitrado         | Fixado pelo juiz (sem ct.) | Limite mínimo: tabela OAB
Sucumbencial      | Pago pela parte vencida    | Pertence ao advogado (SV 47)`,
    glossary: [
      ['Inscrição suplementar', 'Registro extra ao exercer mais de 5 causas/ano em outra UF.', 'Evita infração disciplinar.'],
      ['Sala de Estado-Maior', 'Dependência condigna sem grades antes do trânsito em julgado.', 'Na falta, prisão domiciliar.'],
      ['Quota litis', 'Honorários fixados em percentual sobre o êxito da causa.', 'Em regra em dinheiro (bens só excepcional).'],
      ['Substabelecimento', 'Transferência de poderes a outro advogado (com/sem reserva).', 'Sem reserva exige prévia ciência ao cliente.'],
    ],
    example: [
      'Busca em escritório de advocacia (FGV/OAB)',
      'Delegado determina busca sem mandado judicial e sem aviso à OAB. A diligência é válida?',
      'Não! Art. 7º, § 6º exige indícios contra o advogado, ordem judicial motivada, mandado específico e presença de representante da OAB.',
    ],
    trap: 'Nunca aceite que "advogado precisa de procuração para conversar com cliente preso": a Lei 8.906/94 garante o contato pessoal e reservado mesmo SEM procuração!',
    q1: [
      'A inscrição suplementar em outro Conselho Seccional da OAB torna-se obrigatória quando o advogado ultrapassa:',
      ['3 causas por ano.', '5 causas por ano.', '10 causas por ano.', '1 causa eventual por semestre.'],
      1,
      'Art. 10, § 2º EOAB: exercício habitual acima de 5 causas por ano na seccional diversa.',
    ],
    q2: [
      'A ação para cobrança de honorários advocatícios contratuais prescreve em:',
      ['2 anos.', '3 anos.', '5 anos.', '10 anos.'],
      2,
      'Art. 25 da Lei nº 8.906/94: prazo prescricional de 5 anos.',
    ],
  },
  {
    id: 'guide-oab-et-2',
    subjectId: 'oab_etica',
    topicId: 'oab-et-2',
    editalCode: 'OAB-E 2',
    title: 'Sociedade, Advogado Empregado, Incompatibilidades e Publicidade',
    subtitle: 'Regras societárias (unipessoal/simples), arts. 28 e 30 EOAB e limites do CED.',
    readTimeMin: 14,
    tags: ['OAB', 'FGV', 'CED', 'Incompatibilidade'],
    s1: [
      '1. Sociedade de Advogados e Advogado Empregado',
      'Registro EXCLUSIVO no Conselho Seccional da OAB (nunca Junta Comercial nem Cartório Civil!). Nenhum advogado pode integrar mais de uma sociedade ou sociedade unipessoal no mesmo território seccional. Denominação não pode adotar nome fantasia (apenas nome de sócios ou falecido previsto no contrato). Advogado empregado tem jornada máxima de 40h/semana (salvo regime de dedicação exclusiva expresso) e adicional noturno de 25% (20h às 5h).',
      [
        'Responsabilidade subsidiária e ilimitada dos sócios pelos danos causados aos clientes por ação/omissão.',
        'Sócio não pode representar clientes com interesses opostos na mesma sociedade.',
      ],
    ],
    s2: [
      '2. Incompatibilidade (Total) vs. Impedimento (Parcial)',
      'Incompatibilidade (art. 28) proíbe TOTALMENTE advogar, mesmo em causa própria (ex.: chefe do Executivo, juízes, MP, direção de órgãos públicos, policiais, militares e auditores fiscais). Impedimento (art. 30) proíbe PARCIALMENTE (ex.: servidores públicos comuns contra a Fazenda que os remunera; parlamentares contra ou a favor de pessoas jurídicas de direito público). Docentes de cursos jurídicos NÃO são impedidos!',
      [
        'Incompatibilidade definitiva = cancelamento da inscrição; temporária = licenciamento.',
      ],
    ],
    s3: [
      '3. Publicidade Informativa e Sigilo Profissional (CED)',
      'A publicidade na advocacia deve ser meramente informativa, discreta e sóbria — é vedada a mercantilização, captação de clientela, uso de rádio/TV para divulgação comercial, outdoor ou divulgação de valores de honorários/promessa de resultado. O sigilo profissional é de ordem pública (salvo grave ameaça à vida, honra ou defesa própria).',
      [
        'Redes sociais são permitidas para conteúdo jurídico educativo sem ostentação ou oferta agressiva.',
      ],
    ],
    table: `REGRA               | INCOMPATIBILIDADE (ART. 28)     | IMPEDIMENTO (ART. 30)
--------------------+---------------------------------+------------------------------
Alcance             | TOTAL (nem em causa própria!)   | PARCIAL (só certas causas)
Exemplos clássicos  | Juiz, MP, Policial, Prefeito    | Servidor comum, Parlamentar
Efeito na inscrição | Cancela (def.) / Licenciar (tmp)| Mantém com restrição averbada`,
    glossary: [
      ['Sociedade unipessoal', 'Sociedade individual de advocacia registrada na OAB.', 'Não admite nome fantasia.'],
      ['Advogado empregado', 'Profissional com vínculo CLT mantendo isenção técnica.', 'Adicional noturno: 25% (20h–5h).'],
      ['Docentes jurídicos', 'Professores de direito em universidades públicas.', 'Exceção expressa ao impedimento.'],
      ['Sigilo profissional', 'Dever ético permanente mesmo após fim do processo.', 'Cede em grave risco à vida/honra.'],
    ],
    example: [
      'Parlamentar advogado (FGV/OAB)',
      'Um deputado estadual deseja atuar em ação cível privada entre dois vizinhos (sem ente público). Pode?',
      'Sim! Parlamentares comuns (que não integram a Mesa Diretora) têm apenas impedimento contra/a favor de pessoas de direito público — causas puramente privadas são permitidas.',
    ],
    trap: 'Nunca marque que "servidor público comum é incompatível": salvo cargo de direção/chefia/polícia/fisco, servidor público sofre apenas IMPEDIMENTO!',
    q1: [
      'Assinale a alternativa que traz uma hipótese de INCOMPATIBILIDADE (proibição total de advogar):',
      ['Professor de Direito em universidade federal.', 'Policial militar ou delegado de polícia.', 'Vereador fora da Mesa Diretora.', 'Servidor administrativo sem poder de decisão.'],
      1,
      'Art. 28, V EOAB: atividades policiais e militares geram incompatibilidade total.',
    ],
    q2: [
      'A sociedade unipessoal de advocacia adquire personalidade jurídica mediante registro perante:',
      ['Junta Comercial Estadual.', 'Conselho Seccional da OAB.', 'Cartório de Registro Civil de PJ.', 'Receita Federal exclusivamente.'],
      1,
      'Art. 15, § 1º EOAB: o registro é exclusivo no Conselho Seccional da OAB.',
    ],
  },
  {
    id: 'guide-oab-et-3',
    subjectId: 'oab_etica',
    topicId: 'oab-et-3',
    editalCode: 'OAB-E 3',
    title: 'Infrações, Sanções Disciplinares, Processo na OAB e Órgãos/Eleições',
    subtitle: 'Censura, suspensão, exclusão (2/3), multa, prescrição e estrutura do CFOAB.',
    readTimeMin: 14,
    tags: ['OAB', 'FGV', 'Processo Disciplinar', 'Sanções'],
    s1: [
      '1. Sanções Disciplinares (Arts. 35–38 EOAB)',
      'Censura: infrações leves (conversível em advertência em ofício reservado se houver atenuante). Suspensão: de 30 dias a 12 meses, impedindo advogar em TODO o território nacional (reincidência, retenção abusiva de autos, inépcia profissional). Exclusão: exige quórum de 2/3 dos membros do Conselho Seccional (3 suspensões, crime infamante, inidoneidade moral, falsa prova de requisitos). Multa (1 a 10 anuidades): NUNCA isolada!',
      [
        'Reabilitação: 1 ano após cumprimento da sanção (se crime, exige reabilitação criminal!).',
      ],
    ],
    s2: [
      '2. Prescrição e Processo Disciplinar na OAB',
      'Prescrição da pretensão punitiva: 5 anos contados da constatação OFICIAL do fato pela OAB (atenção: não da data do fato!). Prescrição intercorrente: 3 anos com processo paralisado sem despacho ou julgamento. Processo sigiloso (acesso só às partes, procuradores e autoridade judiciária). Recurso com efeito suspensivo em regra (salvo eleição, suspensão preventiva e cancelamento por falsa prova).',
      [
        'Suspensão preventiva pelo TED (casos de repercussão prejudicial à dignidade): duração máx. 90 dias.',
      ],
    ],
    s3: [
      '3. Órgãos da OAB e Eleições',
      'Conselho Federal (CFOAB — personalidade jurídica própria, sede em Brasília, 3 conselheiros por UF, voto por delegação). Conselhos Seccionais (nos Estados e DF). Subseções (autonomia administrativa, sem personalidade jurídica própria). Caixa de Assistência dos Advogados (CAA — personalidade própria, gerida pelos Seccionais). Mandato de 3 anos; eleição na 2ª quinzena de novembro.',
      [
        'A OAB não tem vínculo funcional nem hierárquico com a Administração Pública (ADI 3.026/STF).',
      ],
    ],
    table: `SANÇÃO      | DURAÇÃO / QUÓRUM              | OBSERVAÇÃO CHAVE
------------+-------------------------------+-----------------------------------
Censura     | Não tem prazo                 | Conversível em advertência reservada
Suspensão   | 30 dias a 12 meses            | Vale no Brasil INTEIRO
Exclusão    | Quórum: 2/3 do Seccional      | 3 suspensões, crime infamante etc.
Multa       | 1 a 10 anuidades              | Só cumulada c/ censura ou suspensão`,
    glossary: [
      ['Prescrição intercorrente', 'Extinção após 3 anos de processo disciplinar paralisado.', 'Art. 43, § 1º EOAB.'],
      ['TED', 'Tribunal de Ética e Disciplina (julga em 1ª instância na OAB).', 'Suspensão preventiva até 90 dias.'],
      ['Quórum de exclusão', '2/3 dos membros do Conselho Seccional competente.', 'Única sanção que exige 2/3.'],
      ['Subseção', 'Parte autônoma do Seccional sem personalidade jurídica própria.', 'CAA e Seccional têm personalidade própria.'],
    ],
    example: [
      'Contagem da prescrição (FGV)',
      'Um advogado cometeu falta em 2019, mas a OAB só tomou ciência oficial em 2024. Quando prescreve?',
      'Em 2029! Os 5 anos contam da CONSTATAÇÃO OFICIAL pela OAB, e não da data do fato.',
    ],
    trap: 'Nunca caia na pegadinha: "a Subseção tem personalidade jurídica própria". Somente CFOAB, Seccionais e CAA têm!',
    q1: [
      'A aplicação da pena de exclusão ao advogado exige manifestação favorável de qual quórum no Conselho Seccional?',
      ['Maioria simples dos presentes.', 'Maioria absoluta.', '2/3 dos membros do Conselho Seccional.', 'Unanimidade absoluta.'],
      2,
      'Art. 38, parágrafo único da Lei nº 8.906/94: dois terços dos membros.',
    ],
    q2: [
      'O prazo geral de prescrição da pretensão punitiva disciplinar na OAB é de 5 anos, contados:',
      ['Da data da prática do fato infracional.', 'Da constatação oficial do fato pela OAB.', 'Da data de formatura do bacharel.', 'Da publicação da sentença cível.'],
      1,
      'Art. 43, caput EOAB: 5 anos contados da constatação oficial do fato.',
    ],
  },

  // ===================== OAB — PRIVADO (CIVIL / CDC / EMPRESARIAL / CPC) =====================
  {
    id: 'guide-oab-priv-1',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-1',
    editalCode: 'OAB-P 1',
    title: 'Direito Civil: Parte Geral, Obrigações, Contratos, Reais, Família e Sucessões',
    subtitle: 'Núcleo de maior peso na 1ª Fase OAB (nulos/anuláveis, prescrição, usucapião e herança).',
    readTimeMin: 17,
    tags: ['OAB', 'Civil', 'Prescrição', 'Contratos', 'Sucessões'],
    s1: [
      '1. Parte Geral: Capacidade, Negócios, Prescrição e Decadência',
      'Após o Estatuto da Pessoa com Deficiência, só são absolutamente incapazes os menores de 16 anos (atos NULOS — art. 166). Os de 16 a 18 anos, ébrios habituais, viciados e pródigos são relativamente incapazes (atos ANULÁVEIS — art. 171). Erro, dolo, coação, estado de perigo, lesão e fraude contra credores geram anulabilidade (prazo decadencial 4 anos!). Simulação gera nulidade absoluta.',
      [
        'Prescrição (art. 205/206 CC): regra geral 10 anos; reparação civil 3 anos; dívidas líquidas em instrumento 5 anos.',
        'Decadência legal não admite renúncia nem suspensão/interrupção em regra.',
      ],
    ],
    s2: [
      '2. Obrigações, Contratos e Direitos Reais',
      'Solidariedade NÃO se presume: decorre da lei ou da vontade das partes (art. 265 CC). Na evicção, o adquirente perde o bem por decisão judicial/administrativa anterior; no vício redibitório, há defeito oculto (ações edilícias: redibitória ou quanti minoris). Usucapião extraordinária (15 anos, ou 10 com moradia/obra), ordinária (10 anos com justo título e boa-fé) e especial urbana (5 anos, até 250 m²).',
      [
        'Bens públicos NÃO são sujeitos a usucapião (CF, art. 183, § 3º e SV/STF).',
      ],
    ],
    s3: [
      '3. Família e Sucessões (Ordem de Vocação Hereditária)',
      'Comunhão parcial é o regime legal supletivo (bens adquiridos onerosamente na constância comunicam-se; heranças e doações ficam excluídas). Na sucessão legítima (art. 1.829 CC): 1º descendentes em concorrência com cônjuge/companheiro (dependendo do regime!); 2º ascendentes (sempre concorrem com cônjuge!); 3º cônjuge sozinho; 4º colaterais até 4º grau. Herdeiros necessários têm direito à legítima (50% da herança).',
      [
        'STF (Tema 809): companheiro em união estável tem o mesmo regime sucessório do cônjuge!',
      ],
    ],
    table: `NEGÓCIO / INSTITUTO    | PRAZO / EFEITO
-----------------------+--------------------------------------------------
Nulidade absoluta      | Imprescritível (ex.: simulação, menor de 16 anos)
Anulabilidade (defeito)| 4 anos decadenciais (erro, dolo, coação, lesão)
Prescrição geral / civ.| Geral: 10 anos | Reparação civil: 3 anos
Herdeiros necessários  | Descendentes, ascendentes e cônjuge (50% legítima)`,
    glossary: [
      ['Evicção', 'Perda do bem adquirido por sentença que reconhece direito anterior de terceiro.', 'Garante indenização ao evicto.'],
      ['Ação redibitória', 'Rejeição do bem com defeito oculto e devolução do preço.', 'Alternativa: abatimento (quanti minoris).'],
      ['Legítima (50%)', 'Metade indisponível da herança reservada aos herdeiros necessários.', 'Testador dispõe livremente da outra metade.'],
      ['Solidariedade', 'Credor cobra tudo de um devedor (nunca se presume!).', 'Art. 265 do Código Civil.'],
    ],
    example: [
      'Simulação × Fraude contra credores (FGV)',
      'Devedor doa todos os bens a terceiro para lesar credores. É caso de simulação ou fraude contra credores?',
      'Se a doação foi real (com intuito de esvaziar patrimônio), é fraude contra credores (anulável, ação pauliana, 4 anos). Se foi fictícia (mantém o bem escondido), é simulação (nula, imprescritível!).',
    ],
    trap: 'Decore para a OAB: reparação civil (acidente de trânsito, dano moral) prescreve em 3 ANOS (art. 206, § 3º, V, CC), enquanto acidente de consumo (CDC) prescreve em 5 ANOS!',
    q1: [
      'No Código Civil de 2002, a simulação em um negócio jurídico gera qual consequência?',
      ['Anulabilidade em 4 anos.', 'Nulidade absoluta (sem prazo de convalidação).', 'Validade plena.', 'Perda apenas de juros moratórios.'],
      1,
      'Art. 167 do Código Civil: é nulo o negócio jurídico simulado (subsistindo o dissimulado se válido).',
    ],
    q2: [
      'A pretensão de reparação civil por acidente de trânsito entre particulares prescreve no Código Civil em:',
      ['1 ano.', '3 anos.', '5 anos.', '10 anos.'],
      1,
      'Art. 206, § 3º, V, do Código Civil: 3 anos.',
    ],
  },
  {
    id: 'guide-oab-priv-2',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-2',
    editalCode: 'OAB-P 2',
    title: 'Direito do Consumidor (CDC) e Direito Empresarial (CC & Lei 11.101/05)',
    subtitle: 'Vício vs. fato do produto, decadência 30/90d, sociedades, títulos e recuperação judicial.',
    readTimeMin: 15,
    tags: ['OAB', 'CDC', 'Empresarial', 'Falência'],
    s1: [
      '1. CDC: Relação de Consumo, Vício vs. Fato e Prazos',
      'Responsabilidade objetiva do fornecedor (salvo profissionais liberais, que respondem mediante culpa!). Vício do produto/serviço (problema de funcionamento/qualidade, art. 18): fornecedor tem 30 dias para sanar; decadência para reclamar = 30 dias (não duráveis) / 90 dias (duráveis). Fato/Acidente de consumo (dano à saúde/segurança, art. 12): prescrição de 5 ANOS (art. 27)!',
      [
        'Direito de arrependimento (art. 49): compras fora do estabelecimento (internet) em até 7 dias corridos.',
        'Cobrança indevida paga: restituição em dobro (salvo engano justificável — STJ modulação).',
      ],
    ],
    s2: [
      '2. Empresarial: Sociedades e Desconsideração',
      'Empresário individual tem responsabilidade ilimitada; Sociedade LTDA responde até o capital social integralizado (todos respondem solidariamente pela integralização!). Na Sociedade Anônima (S/A), responsabilidade limitada ao preço de emissão das ações subscritas. Desconsideração da personalidade jurídica no CC (art. 50) exige Teoria Maior (desvio de finalidade ou confusão patrimonial); no CDC (art. 28), Teoria Menor (obstáculo ao ressarcimento).',
      [
        'Nome empresarial e estabelecimento (trespasse exige contrato registrado e publicação + anuência de credores).',
      ],
    ],
    s3: [
      '3. Títulos de Crédito e Recuperação Judicial / Falência',
      'Princípios cambiários: cartularidade, literalidade e autonomia. Cheque: prazo de apresentação 30 dias (mesma praça) ou 60 dias (outra praça); execução em 6 meses após fim da apresentação. Recuperação Judicial (art. 48 Lei 11.101/05): exige atividade regular há mais de 2 anos; suspensão das ações (stay period) de 180 dias, prorrogável uma única vez!',
      [
        'Duplicata: título causal (só compra e venda mercantil ou prestação de serviços).',
        'Nota promissória e letra de câmbio: prazo prescricional de 3 anos contra emitente/aceitante.',
      ],
    ],
    table: `INSTITUTO          | REGRA / PRAZO
-------------------+--------------------------------------------------
Vício (CDC art. 26)| Decadência: 30d (não durável) | 90d (durável)
Fato (CDC art. 27) | Prescrição: 5 anos (acidente de consumo)
Arrependimento CDC | 7 dias (fora do estabelecimento comercial)
Recup. Judicial    | > 2 anos de atividade regular | stay period: 180d`,
    glossary: [
      ['Teoria Menor (CDC)', 'Desconsidera PJ apenas por obstáculo ao ressarcimento.', 'Mais favorável ao consumidor.'],
      ['Vício oculto', 'Defeito não aparente; prazo começa quando fica evidenciado.', 'Evita expirar antes do surgimento.'],
      ['Stay period', 'Suspensão de execuções por 180 dias na recuperação judicial.', 'Permite renegociar com credores.'],
      ['Protesto cambiário', 'Ato formal que comprova inadimplência do título.', 'Necessário para cobrar endossantes.'],
    ],
    example: [
      'Geladeira que explode vs. geladeira que não gela (CDC)',
      'Qual prazo corre em cada situação?',
      'Não gela = vício (decadência 90 dias, bem durável). Explode ferindo o consumidor = fato do produto (prescrição 5 anos!).',
    ],
    trap: 'Nunca troque "prazo de apresentação do cheque" (30/60d) por "prazo de execução do cheque" (6 meses após expirar a apresentação)!',
    q1: [
      'A pretensão de reparação pelos danos causados por fato do produto (acidente de consumo) prescreve, segundo o CDC, em:',
      ['90 dias.', '1 ano.', '3 anos.', '5 anos.'],
      3,
      'Art. 27 do CDC: 5 anos a partir do conhecimento do dano e de sua autoria.',
    ],
    q2: [
      'Um dos requisitos legais do art. 48 da Lei nº 11.101/2005 para pleitear Recuperação Judicial é exercer regularmente as atividades há mais de:',
      ['6 meses.', '1 ano.', '2 anos.', '5 anos.'],
      2,
      'Exige-se atividade regular há mais de 2 anos.',
    ],
  },
  {
    id: 'guide-oab-priv-3',
    subjectId: 'oab_privado',
    topicId: 'oab-priv-3',
    editalCode: 'OAB-P 3',
    title: 'Processo Civil (CPC/2015): Procedimento Comum, Tutelas, Recursos e Execução',
    subtitle: 'Prazos em dias úteis, art. 300, taxatividade mitigada (STJ) e recursos cíveis.',
    readTimeMin: 15,
    tags: ['OAB', 'CPC', 'Recursos', 'Tutelas'],
    s1: [
      '1. Procedimento Comum e Tutelas Provisórias',
      'Petição inicial (art. 319) → juízo de admissibilidade → audiência de conciliação/mediação (art. 334, dispensada se ambas as partes recusarem ou não admitir autocomposição) → contestação em 15 dias úteis (pode incluir reconvenção na própria peça!). Tutela de urgência (art. 300): exige probabilidade do direito + perigo de dano/risco ao resultado útil. Tutela de evidência (art. 311): dispensa demonstração de perigo!',
      [
        'Tutela antecipada antecedente estabiliza se não for agravada pela parte contrária.',
        'Recesso forense: prazos suspensos de 20/12 a 20/01 (art. 220 CPC).',
      ],
    ],
    s2: [
      '2. Sistema Recursal e Prazos do CPC/2015',
      'Todos os prazos processuais civis contam-se em DIAS ÚTEIS (art. 219). Regra geral recursal: 15 dias úteis (Apelação, Agravo de Instrumento, Agravo Interno, ROC, REsp, RE). Exceção clássica: Embargos de Declaração = 5 dias úteis (interrompem o prazo dos demais recursos!).',
      [
        'Agravo de Instrumento (art. 1.015): rol com taxatividade mitigada (Tema 988/STJ — cabe em urgência).',
        'Embargos de Declaração: omissão, contradição, obscuridade ou erro material.',
      ],
    ],
    s3: [
      '3. Cumprimento de Sentença e Execução',
      'Cumprimento definitivo de obrigação de pagar quantia certa: intimação do devedor para pagar em 15 dias úteis (não pagou: multa de 10% + honorários de 10%!). A defesa do executado no cumprimento é a impugnação (15 dias úteis após o prazo de pagamento); na execução de título extrajudicial são os embargos à execução (15 dias úteis independentes de penhora).',
      [
        'Fazenda Pública tem prazo em DOBRO para todas as manifestações processuais (art. 183 CPC).',
      ],
    ],
    table: `RECURSO CPC/2015       | PRAZO (DIAS ÚTEIS) | DECISÃO IMPUGNADA
-----------------------+--------------------+-------------------------------
Embargos de Declaração | 5 dias úteis       | Qualquer decisão (interrompe)
Apelação               | 15 dias úteis      | Sentença (definitiva/terminat.)
Agravo de Instrumento  | 15 dias úteis      | Interlocutória (art. 1.015/STJ)
REsp / RE              | 15 dias úteis      | Acórdão (STJ / STF)`,
    glossary: [
      ['Taxatividade mitigada', 'Tese STJ (Tema 988) ampliando agravo em urgência.', 'Supera a rigidez literal do art. 1.015.'],
      ['Tutela de evidência', 'Concessão liminar sem necessidade de provar perigo.', 'Art. 311 CPC (ex.: tese vinculante).'],
      ['Reconvenção', 'Pedido do réu contra o autor na própria contestação.', 'Extinta a peça autônoma do CPC/73.'],
      ['Prerrogativa de Fazenda', 'Prazo em dobro (art. 183), salvo prazo próprio em lei.', 'Também vale p/ Defensoria e MP.'],
    ],
    example: [
      'Cálculo de prazo após Embargos (FGV)',
      'Intimada da sentença, a parte opõe Embargos de Declaração no 4º dia útil. Após o julgamento, quantos dias restam para Apelar?',
      'Os 15 dias úteis inteiros! Embargos de Declaração INTERROMPEM (zeram!) o prazo para outros recursos (art. 1.026 CPC).',
    ],
    trap: 'Não diga que Embargos de Declaração "suspendem" o prazo: no CPC/2015 eles INTERROMPEM (reinicia do zero para ambas as partes)!',
    q1: [
      'No CPC/2015, o prazo para interpor Apelação, Agravo de Instrumento e Embargos de Declaração é, respectivamente, de:',
      ['15, 10 e 5 dias úteis.', '15, 15 e 5 dias úteis.', '15, 15 e 5 dias corridos.', '10, 15 e 8 dias úteis.'],
      1,
      'Regra geral: 15 dias úteis; Embargos de Declaração: 5 dias úteis (art. 1.003, § 5º e art. 1.023 CPC).',
    ],
    q2: [
      'Segundo o art. 311 do CPC/2015, a tutela de evidência será concedida:',
      ['Apenas com comprovação de risco irreparável.', 'Independentemente da demonstração de perigo de dano.', 'Somente após o trânsito em julgado.', 'Apenas em juizados especiais cíveis.'],
      1,
      'A tutela de evidência dispensa o periculum in mora (basta força evidente do direito).',
    ],
  },

  // ===================== OAB — TRABALHO / PROCESSO / TRIBUTÁRIO =====================
  {
    id: 'guide-oab-tt-1',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-1',
    editalCode: 'OAB-T 1',
    title: 'Direito Individual e Coletivo do Trabalho (CLT + Reforma Trabalhista)',
    subtitle: 'Vínculo SHOPP, jornada, in itinere, teletrabalho, aviso prévio e estabilidades.',
    readTimeMin: 15,
    tags: ['OAB', 'FGV', 'CLT', 'Reforma Trabalhista'],
    s1: [
      '1. Requisitos da Relação de Emprego e Alteridade',
      'Arts. 2º e 3º da CLT exigem 5 requisitos cumulativos (SHOPP): Subordinação, Habitualidade (não eventualidade), Onerosidade, Pessoalidade e Pessoa Física. Exclusividade NÃO é requisito! Pelo princípio da alteridade, o risco do empreendimento corre por conta exclusiva do empregador. A prescrição trabalhista é bienal (2 anos após extinção) e quinquenal (5 anos retroativos do ajuizamento — art. 7º, XXIX, CF).',
      [
        'Terceirização lícita inclusive para atividade-fim (STF ADPF 324), com responsabilidade subsidiária da tomadora.',
      ],
    ],
    s2: [
      '2. Jornada, Horas In Itinere, Banco de Horas e Teletrabalho',
      'Após a Reforma (Lei nº 13.467/2017): fim das horas in itinere (deslocamento não conta na jornada); banco de horas individual escrito compensável em até 6 meses (acordo coletivo até 1 ano; tácito no mês); férias podem ser fracionadas em até 3 períodos (um ≥ 14 dias e nenhum < 5 dias, com concordância do empregado!).',
      [
        'Intervalo intrajornada suprimido gera indenização apenas do período suprimido (+50%), natureza indenizatória!',
        'Teletrabalho (home office): por jornada, produção ou tarefa; não exige presença fixa.',
      ],
    ],
    s3: [
      '3. Rescisão, Aviso Prévio e Estabilidades Provisórias',
      'Aviso prévio proporcional: mínimo 30 dias + 3 dias por ano trabalhado (limite 90 dias). Demissão por acordo (art. 484-A): metade do aviso indenizado + 20% da multa FGTS + saque até 80% do FGTS (sem seguro-desemprego!). Estabilidades: gestante (confirmação da gravidez até 5 meses após o parto) e cipeiro eleito (registro da candidatura até 1 ano após mandato).',
      [
        'Insalubridade (10%, 20% ou 40% do salário mínimo) vs. Periculosidade (30% do salário-base).',
      ],
    ],
    table: `MODALIDADE / REGRA       | DETALHE CLT PÓS-REFORMA
-------------------------+----------------------------------------------------
Prescrição trabalhista   | 2 anos pós-saída (retroage 5 anos do ajuizamento)
Banco de horas           | Individual escrito: 6m | Coletivo: 1 ano
Fracionamento de férias  | Até 3 períodos (1 ≥ 14d; demais ≥ 5d)
Rescisão consensual      | 50% aviso + 20% multa FGTS + saca 80% (s/ seg.-des.)`,
    glossary: [
      ['SHOPP', 'Subordinação, Habitualidade, Onerosidade, Pessoalidade, Pessoa física.', 'Exclusividade NÃO é requisito.'],
      ['Horas in itinere', 'Tempo casa-trabalho-casa (extinto pela Lei 13.467/17).', 'Art. 58, § 2º CLT.'],
      ['Alteridade', 'O empregador assume integralmente os riscos do negócio.', 'Impede descontar prejuízos do salário.'],
      ['Art. 484-A CLT', 'Rescisão por comum acordo entre patrão e empregado.', 'Sem direito ao seguro-desemprego.'],
    ],
    example: [
      'Prescrição bienal e quinquenal (FGV)',
      'Empregado trabalhou de 2015 a jan/2025 e ajuizou ação em jan/2027 (2 anos após saída). Pode cobrar 2015?',
      'Ação tempestiva (dentro dos 2 anos), mas só alcança 5 anos para trás do ajuizamento: de jan/2022 a jan/2025!',
    ],
    trap: 'Adicional de periculosidade é 30% sobre o SALÁRIO-BASE; insalubridade é 10/20/40% (regra geral sobre o salário mínimo, até nova norma coletiva)!',
    q1: [
      'Na rescisão do contrato de trabalho por comum acordo (art. 484-A da CLT), o empregado terá direito a:',
      ['Seguro-desemprego integral e 40% do FGTS.', 'Metade do aviso indenizado, 20% de multa do FGTS e saque de até 80%, sem seguro-desemprego.', 'Saque de 100% do FGTS sem multa.', 'Perda integral de férias proporcionais.'],
      1,
      'Art. 484-A da CLT: 50% aviso indenizado, 20% multa FGTS, movimentação de até 80% do FGTS e SEM seguro-desemprego.',
    ],
    q2: [
      'As férias individuais após a Reforma Trabalhista podem ser usufruídas em até:',
      ['2 períodos iguais.', '3 períodos (sendo um ≥ 14 dias e os demais ≥ 5 dias).', '4 períodos de 7 dias.', 'Apenas período único de 30 dias.'],
      1,
      'Art. 134, § 1º CLT: até 3 períodos, com concordância do empregado.',
    ],
  },
  {
    id: 'guide-oab-tt-2',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-2',
    editalCode: 'OAB-T 2',
    title: 'Processo do Trabalho: Competência, Ritos, Provas e Recursos (CLT)',
    subtitle: 'Justiça do Trabalho (art. 114 CF), rito sumaríssimo (40 SM) e prazo recursal de 8 dias.',
    readTimeMin: 14,
    tags: ['OAB', 'FGV', 'Processo do Trabalho', 'Recursos CLT'],
    s1: [
      '1. Competência Territorial e Ritos Trabalhistas',
      'A competência territorial é a do LOCAL DA PRESTAÇÃO DOS SERVIÇOS (art. 651 CLT), ainda que o contrato tenha sido celebrado em outro Estado. Três ritos principais: Sumário (alçada, até 2 SM), Sumaríssimo (até 40 SM — exige pedido certo/determinado/líquido, máx. 2 testemunhas, exclui Administração direta, autárquica e fundacional!) e Ordinário (acima de 40 SM, máx. 3 testemunhas).',
      [
        'Liquidação obrigatória do valor dos pedidos na petição inicial (art. 840, § 1º, CLT).',
        'Ação contra município ou autarquia de 10 SM tramita SEMPRE pelo rito Ordinário!',
      ],
    ],
    s2: [
      '2. Audiência, Revelia e Ônus da Prova',
      'Na ausência injustificada do reclamante → arquivamento (e condenação em custas se não provar motivo justo em 15 dias). Na ausência da reclamada → revelia e confissão ficta (mesmo com advogado presente, pode apresentar contestação/documentos se presente o advogado — art. 844, § 5º CLT!). Ônus da prova: Súmula 338/TST (empresa com > 20 empregados deve apresentar cartão de ponto!).',
      [
        'Prazos processuais na CLT contam-se em DIAS ÚTEIS (art. 775 CLT).',
      ],
    ],
    s3: [
      '3. Sistema Recursal Trabalhista (8 Dias Úteis!)',
      'A regra de ouro da OAB em Processo do Trabalho é o prazo uniforme de 8 dias úteis: Recurso Ordinário (RO), Recurso de Revista (RR), Agravo de Petição (execução), Agravo de Instrumento (destrancar recurso denegado!) e Embargos ao TST. Exceção: Embargos de Declaração = 5 dias úteis (interrompem o prazo!).',
      [
        'Depósito recursal: substituível por fiança bancária ou seguro garantia judicial; isentos beneficiários da justiça gratuita, entidades filantrópicas e empresas em recuperação judicial.',
      ],
    ],
    table: `RITO TRABALHISTA | VALOR DA CAUSA      | TESTEMUNHAS | ADM. PÚBLICA?
-----------------+---------------------+-------------+--------------
Sumário (alçada) | Até 2 SM            | 3           | Não
Sumaríssimo      | Acima 2 até 40 SM   | Até 2       | NÃO (proibido!)
Ordinário        | Acima de 40 SM      | Até 3       | SIM (obrigatório)`,
    glossary: [
      ['Agravo de Petição', 'Recurso trabalhista específico da fase de execução (8 dias úteis).', 'Exige delimitação de matérias/valores.'],
      ['Agravo de Instrumento', 'Na CLT serve apenas para destrancar recurso denegado.', 'Diferente do CPC!'],
      ['Art. 844, § 5º CLT', 'Advogado presente pode juntar defesa mesmo sem preposto.', 'Elide ausência física da defesa.'],
      ['Súmula 338/TST', 'Inversão se empresa > 20 empregados não juntar ponto.', 'Presunção relativa da jornada inicial.'],
    ],
    example: [
      'Recurso contra sentença da Vara do Trabalho (FGV)',
      'O juiz julgou improcedente uma reclamação em São Luís/MA. Qual recurso e prazo?',
      'Recurso Ordinário (RO) ao TRT-16 (Maranhão), no prazo de 8 dias úteis (art. 895, I, CLT).',
    ],
    trap: 'Nunca use "Agravo de Instrumento" na CLT contra decisão interlocutória simples (em regra irrecorríveis de imediato — Súmula 214/TST)!',
    q1: [
      'O prazo para interposição de Recurso Ordinário, Recurso de Revista e Agravo de Petição na Justiça do Trabalho é de:',
      ['5 dias úteis.', '8 dias úteis.', '10 dias úteis.', '15 dias úteis.'],
      1,
      'Lei nº 5.584/70 e CLT: prazo uniforme de 8 dias úteis.',
    ],
    q2: [
      'No procedimento sumaríssimo trabalhista (causas até 40 salários mínimos), cada parte pode ouvir no máximo:',
      ['1 testemunha.', '2 testemunhas.', '3 testemunhas.', '5 testemunhas.'],
      1,
      'Art. 852-H, § 2º CLT: até 2 testemunhas no sumaríssimo (3 no ordinário; 6 no inquérito).',
    ],
  },
  {
    id: 'guide-oab-tt-3',
    subjectId: 'oab_trabalho_trib',
    topicId: 'oab-tt-3',
    editalCode: 'OAB-T 3',
    title: 'Direito Tributário: Princípios, Imunidades, CTN e Crédito Tributário',
    subtitle: 'Conceito de tributo (art. 3º), anterioridades, SV 57 e suspensão/extinção/exclusão (CTN).',
    readTimeMin: 16,
    tags: ['OAB', 'FGV', 'Tributário', 'CTN'],
    s1: [
      '1. Conceito de Tributo (Art. 3º CTN) e Espécies',
      'Tributo = prestação pecuniária compulsória, em moeda, que NÃO constitua sanção de ato ilícito, instituída em lei e cobrada por atividade plenamente vinculada. O STF adota a teoria pentapartida: Impostos, Taxas, Contribuições de Melhoria, Empréstimos Compulsórios (só LC federal!) e Contribuições Especiais.',
      [
        'Impostos = não vinculados a contraprestação estatal; Taxas = poder de polícia ou serviço específico e divisível.',
        'Súmula Vinculante 19/STF: taxa de coleta de lixo domiciliar é constitucional!',
      ],
    ],
    s2: [
      '2. Limitações Constitucionais: Anterioridades e Imunidades',
      'Anterioridade anual (exercício seguinte) + nonagesimal (90 dias). Exceções IMEDIATAS (sem nenhuma!): II, IE, IOF, IEG (guerra) e empréstimo compulsório de guerra/calamidade. Só respeitam ANUAL (sem noventena): IR e alteração de base de cálculo do IPTU/IPVA. Só respeitam NOVENTENA (sem anual): IPI, CIDE-combustíveis (redução/restabelecimento) e Contribuições Sociais. Imunidades (art. 150, VI CF) afastam APENAS IMPOSTOS (SV 57/STF estende a e-books!).',
      [
        'Isenção = dispensa por LEI infraconstitucional; Imunidade = vedação pela CONSTITUIÇÃO!',
      ],
    ],
    s3: [
      '3. Crédito Tributário: Suspensão, Extinção e Exclusão',
      'Suspensão (art. 151 CTN — MO-DE-RE-CO-PA-L): Moratória, Depósito do montante integral, Reclamações/recursos administrativos, Concessão de liminar/tutela, Parcelamento. Extinção (art. 156): pagamento, compensação, transação, remissão (perdão do tributo), decadência (5 anos p/ constituir — art. 173) e prescrição (5 anos p/ cobrar — art. 174). Exclusão (art. 175): APENAS Isenção e Anistia (perdão da multa!).',
      [
        'Nem suspensão nem exclusão dispensam obrigações acessórias (ex.: emitir nota fiscal)!',
      ],
    ],
    table: `CLASSIFICAÇÃO CTN | ARTIGO  | HIPÓTESES PRINCIPAIS (MACETES)
------------------+---------+--------------------------------------------------
Suspensão         | Art. 151| MO-DE-RE-CO-PA-L (moratória, depósito, parcelam.)
Extinção          | Art. 156| Pagamento, compensação, remissão, prescrição/decad.
Exclusão          | Art. 175| AI: APENAS Anistia (multa) e Isenção (tributo)`,
    glossary: [
      ['Remissão vs. Anistia', 'Remissão perdoa o tributo (extingue); Anistia perdoa multa (exclui).', 'Não confundir os verbos na FGV!'],
      ['SV 57/STF', 'Estende imunidade cultural a e-books e leitores exclusivos.', 'Art. 150, VI, d, CF/88.'],
      ['Decadência / Prescrição', '5 anos p/ lançar (decadência) e 5 anos p/ ajuizar (prescrição).', 'Arts. 173 e 174 do CTN.'],
      ['Pecunia non olet', 'Renda de atividade ilícita pode ser tributada (IR).', 'Art. 118 do CTN.'],
    ],
    example: [
      'Aumento de IOF vs. aumento de IR (FGV/OAB)',
      'Medida publicada em dezembro majora IOF e IR. Quando cada um pode ser cobrado?',
      'IOF: imediatamente (exceção às duas anterioridades!). IR: a partir de 1º de janeiro seguinte (respeita anterioridade anual, dispensa noventena!).',
    ],
    trap: 'Anistia e Isenção excluem o crédito (dispensam o pagamento), mas NÃO dispensam o dever de manter livros nem emitir notas fiscais (obrigações acessórias)!',
    q1: [
      'Segundo o art. 175 do Código Tributário Nacional, constituem modalidades de EXCLUSÃO do crédito tributário:',
      ['Remissão e prescrição.', 'Moratória e parcelamento.', 'Isenção e anistia.', 'Pagamento e decadência.'],
      2,
      'Macete AI: apenas Anistia e Isenção excluem o crédito tributário!',
    ],
    q2: [
      'O Imposto sobre Produtos Industrializados (IPI), quando majorado por lei:',
      ['Pode ser cobrado imediatamente no dia seguinte.', 'Respeita a anterioridade anual, mas dispensa noventena.', 'Dispensa anterioridade anual, mas respeita a noventena (90 dias).', 'Exige aprovação por plebiscito nacional.'],
      2,
      'Art. 150, § 1º CF: IPI é exceção à anual, mas deve aguardar 90 dias (noventena).',
    ],
  },
];

export const EXTRA_DETAILED_GUIDES_PART3: StudyArticle[] = SEEDS.map(buildGuide);
