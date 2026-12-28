import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Archive,
  Box,
  Cpu,
  Database,
  Pause,
  Play,
  RotateCcw,
  Scale,
  ShieldCheck,
  TrendingUp,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

type LabSceneId =
  | 'database'
  | 'neural'
  | 'security'
  | 'law_budget'
  | 'finance'
  | 'logistics'
  | 'seguridade_rpps'
  | 'maranhao_geo'
  | 'cpc_prazos'
  | 'ibge_censo';

interface LabSceneMeta {
  id: LabSceneId;
  shortLabel: string;
  title: string;
  subjectLabel: string;
  description: string;
  fgvTip: string;
  legend: { color: string; title: string; detail: string }[];
  icon: React.ReactNode;
}

const LAB_SCENES: LabSceneMeta[] = [
  {
    id: 'seguridade_rpps',
    shortLabel: 'Seguridade / RPPS',
    title: 'Tripé da Seguridade Social & Fluxo RPPS (IPREV-MA / FEPA)',
    subjectLabel: 'Direito Previdenciário • IPREV-MA & INSS',
    description:
      'Visualize os 3 pilares da Seguridade (Saúde, Assistência e Previdência) convergindo no núcleo contributivo e na gestão do IPREV-MA / FEPA.',
    fgvTip:
      'Saúde e Assistência independem de contribuição; Previdência Social tem caráter contributivo e filiação obrigatória (CF art. 201 e art. 40).',
    legend: [
      { color: '#10b981', title: 'Esfera Saúde — Universal', detail: 'Direito de todos, independe de contribuição.' },
      { color: '#f59e0b', title: 'Esfera Assistência — Seletiva', detail: 'A quem dela necessitar, independe de contribuição (BPC/LOAS).' },
      { color: '#38bdf8', title: 'Núcleo Previdência & RPPS (FEPA)', detail: 'Caráter contributivo e solidário; equilíbrio financeiro e atuarial.' },
    ],
    icon: <ShieldCheck size={16} />,
  },
  {
    id: 'maranhao_geo',
    shortLabel: 'Maranhão 3D',
    title: 'Geografia & História do Maranhão: Biomas, Bacias & Cronologia',
    subjectLabel: 'Conhecimentos Regionais • Concurso MA',
    description:
      'Blocos espaciais representando a transição Amazônia–Cocais–Cerrado, as bacias genuínas Itapecuru/Mearim e os marcos 1612, 1684 e 1838.',
    fgvTip:
      'Itapecuru e Mearim são bacias genuinamente maranhenses; na divisão oficial do IBGE, o Maranhão pertence à Região Nordeste.',
    legend: [
      { color: '#16a34a', title: 'Oeste — Amazônia & Gurupi', detail: 'Floresta Amazônica e Estrada de Ferro Carajás até o Porto do Itaqui.' },
      { color: '#eab308', title: 'Centro/Sul — Cocais & Cerrado', detail: 'Babaçuais de transição e fronteira agrícola do MATOPIBA (Balsas).' },
      { color: '#0ea5e9', title: 'Norte — São Luís & Bacias', detail: '1612 França Equinocial, 1684 Beckman, 1838 Balaiada; rios Itapecuru e Mearim.' },
    ],
    icon: <Box size={16} />,
  },
  {
    id: 'cpc_prazos',
    shortLabel: 'CPC & Crimes',
    title: 'Prazos em Dias Úteis (CPC/2015) & Crimes contra a Adm. Pública',
    subjectLabel: 'Direito Penal & Processual Civil • TJ-MA / MP-MA',
    description:
      'Linha temporal 3D comparando os 15 dias úteis dos recursos gerais, os 5 dias úteis dos Embargos e o núcleo dos crimes funcionais.',
    fgvTip:
      'Embargos de Declaração = 5 dias úteis; demais recursos (Apelação, Agravo, REsp/RE) = 15 dias úteis. Concussão = EXIGIR; Corrupção Passiva = SOLICITAR/RECEBER.',
    legend: [
      { color: '#7c3aed', title: 'Torre 15d — Recursos Gerais', detail: 'Apelação, Agravo de Instrumento e Interno em 15 dias úteis (art. 1.003 § 5º).' },
      { color: '#f43f5e', title: 'Torre 5d — Embargos de Declaração', detail: 'Único recurso típico com prazo de 5 dias úteis (art. 1.023 CPC).' },
      { color: '#f59e0b', title: 'Núcleo Penal — Arts. 312–319', detail: 'Peculato, Concussão, Corrupção Passiva e Prevaricação.' },
    ],
    icon: <Scale size={16} />,
  },
  {
    id: 'ibge_censo',
    shortLabel: 'IBGE & Censo',
    title: 'Hierarquia Territorial do IBGE: UF → Município → Setor Censitário',
    subjectLabel: 'Conhecimentos Técnicos IBGE • APM & Técnico',
    description:
      'Visualize a divisão territorial de coleta do IBGE: do Posto de Coleta aos Setores Censitários urbanos e rurais protegidos pelo sigilo da Lei 5.534/68.',
    fgvTip:
      'Setor Censitário é a menor unidade territorial de coleta; dados têm sigilo absoluto e jamais servem como prova fiscal ou judicial.',
    legend: [
      { color: '#0d9488', title: 'Posto de Coleta (Base)', detail: 'Unidade operacional de apoio e supervisão do APM e Recenseadores.' },
      { color: '#38bdf8', title: 'Setores Censitários (Células)', detail: 'Áreas contínuas com limites físicos identificáveis em campo.' },
      { color: '#f59e0b', title: 'Escudo Lei 5.534/68', detail: 'Obrigatoriedade de resposta + sigilo estatístico absoluto.' },
    ],
    icon: <TrendingUp size={16} />,
  },
  {
    id: 'database',
    shortLabel: 'Banco de Dados',
    title: 'Modelo Relacional 3D: Tabelas, Chaves PK/FK e INNER JOIN',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 1.1–1.2',
    description:
      'Visualize como um SGBD relacional liga tabelas normalizadas (1FN/2FN/3FN) usando Chave Primária (PK) e Chave Estrangeira (FK) sem duplicar dados.',
    fgvTip:
      'Chave Primária (PK) NUNCA aceita NULL nem duplicata; Chave Estrangeira (FK) garante integridade referencial e PODE aceitar NULL quando o vínculo é opcional.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Blocos Dourados — Chave Primária (PK)',
        detail: 'Identifica unicamente cada linha (ex.: id_servidor, id_lotacao). Jamais repete ou fica vazia.',
      },
      {
        color: '#38bdf8',
        title: 'Pulsos Azuis — Chave Estrangeira (FK) / JOIN',
        detail: 'Feixes ligando a FK da tabela filha à PK da tabela pai (relação 1:N — integridade referencial).',
      },
      {
        color: '#10b981',
        title: 'Placas Translúcidas — Tabelas Normalizadas (3FN)',
        detail: 'Departamentos, Servidores e Processos separados para eliminar redundância e anomalias de atualização.',
      },
    ],
    icon: <Database size={15} />,
  },
  {
    id: 'neural',
    shortLabel: 'Rede Neural & IA',
    title: 'Deep Learning & IA Generativa: Camadas Neurais e Fluxo de Sinais',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 3.1–3.2',
    description:
      'Observe o fluxo de dados em uma rede neural profunda (Deep Learning): camada de entrada (dados/prompt), camadas ocultas (pesos ajustados no treino) e saída probabilística.',
    fgvTip:
      'FGV distingue: ML Supervisionado (rotulado), Não Supervisionado (agrupamento), Overfitting (decora o treino e falha no teste) e Alucinação em LLMs (falsa porém plausível).',
    legend: [
      {
        color: '#38bdf8',
        title: 'Camada 1 (Azul) — Entrada (Input / Prompt)',
        detail: 'Recebe atributos numéricos, texto tokenizado ou sinais brutos antes do processamento.',
      },
      {
        color: '#a78bfa',
        title: 'Camadas 2 e 3 (Violeta) — Camadas Ocultas (Deep Learning)',
        detail: 'Múltiplas camadas de neurônios com pesos calibrados na fase de treinamento e validação.',
      },
      {
        color: '#fbbf24',
        title: 'Camada 4 (Dourado) — Saída (Classificação / Tokens LLM)',
        detail: 'Produz probabilidades (ex.: detectar fraude ou prever próximo token) — exige supervisão humana.',
      },
    ],
    icon: <Cpu size={15} />,
  },
  {
    id: 'security',
    shortLabel: 'Segurança & LGPD',
    title: 'Defesa em Profundidade 3D: Tríade CID, Criptografia e LGPD',
    subjectLabel: 'Letramento em Tecnologia & Segurança Institucional',
    description:
      'O núcleo central representa o ativo/dado pessoal protegido pelos 3 anéis da Tríade CID (Confidencialidade, Integridade e Disponibilidade) + controles de autenticidade e LGPD.',
    fgvTip:
      'Criptografia Simétrica (AES — 1 chave, rápida) vs. Assimétrica (RSA — par pública/privada; assinatura usa chave PRIVADA do remetente para garantir autenticidade e não repúdio).',
    legend: [
      {
        color: '#f59e0b',
        title: 'Núcleo Central — Ativo Crítico & Dado Pessoal (LGPD)',
        detail: 'Protegido pelos princípios da finalidade, necessidade, segurança e prevenção (art. 6º LGPD).',
      },
      {
        color: '#38bdf8',
        title: 'Anel Azul — Confidencialidade (Criptografia / MFA)',
        detail: 'Impede acesso por não autorizados (cifragem AES/RSA e privilégio mínimo).',
      },
      {
        color: '#10b981',
        title: 'Anel Verde — Integridade (Hash SHA-256 / Assinatura)',
        detail: 'Garante que a informação não foi alterada indevidamente durante armazenamento ou trânsito.',
      },
      {
        color: '#f43f5e',
        title: 'Anel Coral — Disponibilidade (Backup 3-2-1 / RTO & RPO)',
        detail: 'Assegura continuidade contra ransomware e falhas, mantendo o sistema acessível quando necessário.',
      },
    ],
    icon: <ShieldCheck size={15} />,
  },
  {
    id: 'law_budget',
    shortLabel: 'Pirâmide & AFO',
    title: 'Pirâmide Normativa (Kelsen / CF-88) + Órbita Orçamentária (PPA → LDO → LOA)',
    subjectLabel: 'Direito Constitucional/Adm & Gestão Orçamentária (AFO)',
    description:
      'Veja a hierarquia das normas jurídicas (nenhuma norma inferior contraria a superior) rodeada pelo ciclo orçamentário integrado (PPA → LDO → LOA).',
    fgvTip:
      'Lei Complementar (LC 101/00 LRF, LC 179/21 BCB) exige MAIORIA ABSOLUTA; Lei Ordinária (8.112/90, 14.133/21) exige MAIORIA SIMPLES. Decreto (1.171/94) não contraria a lei!',
    legend: [
      {
        color: '#f59e0b',
        title: 'Topo Dourado — Constituição Federal de 1988 (CF/88)',
        detail: 'Norma suprema: Princípios (arts. 1º–4º), Direitos (art. 5º) e Administração Pública LIMPE (art. 37).',
      },
      {
        color: '#38bdf8',
        title: 'Nível 2 (Azul) — Leis Complementares & Ordinárias',
        detail: 'LC 101/00 (LRF), LC 179/21 (BCB), Lei 8.112/90, Lei 8.429/92 e Lei 14.133/21.',
      },
      {
        color: '#10b981',
        title: 'Base (Verde) — Atos Infralegais & Regulamentares',
        detail: 'Decreto 1.171/94 (Ética), Decreto 9.203/17 (Governança), portarias e resoluções internas.',
      },
      {
        color: '#c084fc',
        title: 'Órbita Violeta — Ciclo PPA (4 anos) → LDO (Anual) → LOA (Anual)',
        detail: 'Planejamento conectado às metas anuais e à execução (Empenho → Liquidação → Pagamento).',
      },
    ],
    icon: <Scale size={15} />,
  },
  {
    id: 'finance',
    shortLabel: 'SAC × Price 3D',
    title: 'Matemática Financeira 3D: SAC vs. Tabela Price & Juros Compostos',
    subjectLabel: 'RLM & Matemática Financeira • BCB 2026',
    description:
      'Compare em 3D as 8 parcelas do sistema SAC (caem linearmente em PA) com as parcelas constantes da Tabela Price, enquanto o feixe azul mostra a curva exponencial dos Juros Compostos.',
    fgvTip:
      'Na 1ª prestação, o SAC é MAIS CARO que a Price, porém o SAC amortiza mais rápido e paga MENOS JUROS TOTAIS ao final! Na Price, a amortização cresce em PG à razão (1 + i).',
    legend: [
      {
        color: '#10b981',
        title: 'Fileira Verde — Prestações SAC (Decrescentes em PA)',
        detail: 'Amortização fixa (PV/n); juros e parcelas caem a cada mês por valor constante igual a A × i.',
      },
      {
        color: '#f59e0b',
        title: 'Fileira Dourada — Prestações Tabela Price (Constantes)',
        detail: 'Valor da parcela permanece idêntico do 1º ao último mês; juros caem e amortização sobe em PG.',
      },
      {
        color: '#38bdf8',
        title: 'Arco Azul Elevado — Curva Exponencial de Juros Compostos',
        detail: 'M = C·(1 + i)^t acelera a cada período (juros sobre juros), superando rapidamente os juros simples.',
      },
    ],
    icon: <TrendingUp size={15} />,
  },
  {
    id: 'logistics',
    shortLabel: 'Curva ABC & Arquivos',
    title: 'Curva ABC de Estoques (Pareto 80/20) + 3 Idades Arquivísticas',
    subjectLabel: 'Gestão Logística, Patrimonial e Arquivologia',
    description:
      'À frente, os 3 blocos de Pareto (Classe A concentra ~80% do valor com poucos itens); ao fundo, o fluxo documental passando pelas 3 Idades (Corrente → Intermediário → Permanente).',
    fgvTip:
      'Pegadinha FGV: Classe A NÃO tem a maior quantidade física de itens — ela tem o MAIOR VALOR MONETÁRIO! E no Arquivo Permanente (3ª idade), documentos JAMAIS são eliminados.',
    legend: [
      {
        color: '#f59e0b',
        title: 'Torre Dourada — Classe A (~20% itens / ~80% valor)',
        detail: 'Controle rigoroso, inventário frequente e reposição monitorada (Ponto de Pedido + Estoque de Segurança).',
      },
      {
        color: '#38bdf8',
        title: 'Torre Azul — Classe B (~30% itens / ~15% valor)',
        detail: 'Itens intermediários com controle moderado e revisão periódica.',
      },
      {
        color: '#94a3b8',
        title: 'Torre Cinza — Classe C (~50% itens / ~5% valor)',
        detail: 'Grande volume físico, baixo valor unitário — controle simplificado.',
      },
      {
        color: '#a78bfa',
        title: 'Câmaras Violeta — 3 Idades Arquivísticas (Lei 8.159/91)',
        detail: 'Corrente (uso diário) → Intermediário (guarda temporária) → Permanente (valor histórico imprescritível).',
      },
    ],
    icon: <Archive size={15} />,
  },
];

export const ThreeVisualLab: React.FC = () => {
  const [sceneId, setSceneId] = useState<LabSceneId>('database');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomZ, setZoomZ] = useState(8.2);
  const [webglFailed, setWebglFailed] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(autoRotate);
  const zoomRef = useRef(zoomZ);
  const rotRef = useRef({ x: 0.25, y: 0.45 });

  autoRotateRef.current = autoRotate;
  zoomRef.current = zoomZ;

  const activeMeta = LAB_SCENES.find((s) => s.id === sceneId) ?? LAB_SCENES[0];

  const handleResetView = () => {
    rotRef.current = { x: 0.25, y: 0.45 };
    setZoomZ(8.2);
  };

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x071526, 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x071526, 0.042);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.35, zoomRef.current);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.8));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(6, 9, 7);
    scene.add(dirLight);
    const accentLight = new THREE.PointLight(0x38bdf8, 1.65, 22);
    accentLight.position.set(-5, 3, 5);
    scene.add(accentLight);
    const goldLight = new THREE.PointLight(0xf59e0b, 1.15, 18);
    goldLight.position.set(4, -3, 3);
    scene.add(goldLight);

    const grid = new THREE.GridHelper(14, 18, 0x1e3a5f, 0x0f2540);
    grid.position.y = -2.35;
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    const tickCallbacks: ((t: number) => void)[] = [];

    if (sceneId === 'database') {
      const tableConfigs = [
        { x: -2.7, y: 0.4, z: 0.2, rows: 3, color: 0x10b981 },
        { x: 0, y: -0.1, z: 0.6, rows: 4, color: 0x0ea5e9 },
        { x: 2.7, y: 0.35, z: -0.2, rows: 3, color: 0x10b981 },
      ];

      tableConfigs.forEach((cfg, idx) => {
        const tableGroup = new THREE.Group();
        tableGroup.position.set(cfg.x, cfg.y, cfg.z);

        const panelGeo = track(new THREE.BoxGeometry(1.75, cfg.rows * 0.48 + 0.65, 0.32));
        const panelMat = track(
          new THREE.MeshPhysicalMaterial({
            color: cfg.color,
            roughness: 0.25,
            metalness: 0.15,
            transparent: true,
            opacity: 0.28,
          })
        );
        tableGroup.add(new THREE.Mesh(panelGeo, panelMat));

        const edges = track(new THREE.EdgesGeometry(panelGeo));
        const edgeMat = track(new THREE.LineBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.85 }));
        tableGroup.add(new THREE.LineSegments(edges, edgeMat));

        const pkGeo = track(new THREE.BoxGeometry(1.52, 0.28, 0.38));
        const pkMat = track(
          new THREE.MeshStandardMaterial({
            color: 0xf59e0b,
            emissive: 0xb45309,
            emissiveIntensity: 0.45,
            metalness: 0.5,
            roughness: 0.25,
          })
        );
        const pkMesh = new THREE.Mesh(pkGeo, pkMat);
        pkMesh.position.y = (cfg.rows * 0.48) / 2;
        tableGroup.add(pkMesh);

        const rowGeo = track(new THREE.BoxGeometry(1.48, 0.22, 0.34));
        const rowMat = track(
          new THREE.MeshStandardMaterial({
            color: 0x1e3a5f,
            emissive: 0x0b2545,
            metalness: 0.3,
            roughness: 0.4,
          })
        );
        for (let r = 0; r < cfg.rows; r++) {
          const rowMesh = new THREE.Mesh(rowGeo, rowMat);
          rowMesh.position.y = (cfg.rows * 0.48) / 2 - 0.46 - r * 0.42;
          tableGroup.add(rowMesh);
        }

        root.add(tableGroup);
        tickCallbacks.push((t) => {
          tableGroup.position.y = cfg.y + Math.sin(t * 1.4 + idx * 1.3) * 0.12;
        });
      });

      const curves = [
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.82, 0.9, 0.2),
          new THREE.Vector3(-0.9, 1.45, 0.8),
          new THREE.Vector3(-0.88, 0.25, 0.6),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.88, 0.5, 0.6),
          new THREE.Vector3(1.8, 1.3, 0.35),
          new THREE.Vector3(1.82, 0.85, -0.2),
        ]),
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.82, -0.25, 0.2),
          new THREE.Vector3(0, -1.45, -0.9),
          new THREE.Vector3(1.82, -0.15, -0.2),
        ]),
      ];

      const packetGeo = track(new THREE.SphereGeometry(0.11, 14, 14));
      const packetMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.9,
        })
      );

      curves.forEach((curve, idx) => {
        const tubeGeo = track(new THREE.TubeGeometry(curve, 32, 0.035, 8, false));
        const tubeMat = track(
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
        );
        root.add(new THREE.Mesh(tubeGeo, tubeMat));

        const packet = new THREE.Mesh(packetGeo, packetMat);
        root.add(packet);
        tickCallbacks.push((t) => {
          const u = (t * 0.38 + idx * 0.33) % 1;
          packet.position.copy(curve.getPointAt(u));
        });
      });
    } else if (sceneId === 'neural') {
      const layers = [
        { x: -3.0, count: 4, color: 0x38bdf8 },
        { x: -1.0, count: 6, color: 0xa78bfa },
        { x: 1.0, count: 6, color: 0x818cf8 },
        { x: 3.0, count: 3, color: 0xfbbf24 },
      ];

      const nodePositions: THREE.Vector3[][] = [];
      const sphereGeo = track(new THREE.SphereGeometry(0.22, 18, 18));

      layers.forEach((layer, lIdx) => {
        const coords: THREE.Vector3[] = [];
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: layer.color,
            emissive: layer.color,
            emissiveIntensity: 0.45,
            roughness: 0.2,
            metalness: 0.35,
          })
        );
        for (let i = 0; i < layer.count; i++) {
          const angle = (i / layer.count) * Math.PI * 2 + lIdx * 0.4;
          const rad = layer.count > 4 ? 1.35 : 1.05;
          const pos = new THREE.Vector3(layer.x, Math.cos(angle) * rad, Math.sin(angle) * rad * 0.8);
          coords.push(pos);
          const mesh = new THREE.Mesh(sphereGeo, mat);
          mesh.position.copy(pos);
          root.add(mesh);
          tickCallbacks.push((t) => {
            mesh.scale.setScalar(1 + Math.sin(t * 3 - lIdx * 0.9 + i * 0.6) * 0.14);
          });
        }
        nodePositions.push(coords);
      });

      const linePoints: number[] = [];
      const pulsePaths: { a: THREE.Vector3; b: THREE.Vector3; offset: number }[] = [];
      for (let l = 0; l < nodePositions.length - 1; l++) {
        for (let i = 0; i < nodePositions[l].length; i++) {
          for (let j = 0; j < nodePositions[l + 1].length; j++) {
            const a = nodePositions[l][i];
            const b = nodePositions[l + 1][j];
            linePoints.push(a.x, a.y, a.z, b.x, b.y, b.z);
            if ((i + j) % 3 === 0) {
              pulsePaths.push({ a, b, offset: (l * 0.32 + i * 0.17 + j * 0.11) % 1 });
            }
          }
        }
      }

      const synGeo = track(new THREE.BufferGeometry());
      synGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
      const synMat = track(
        new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.24 })
      );
      root.add(new THREE.LineSegments(synGeo, synMat));

      const sigGeo = track(new THREE.SphereGeometry(0.075, 10, 10));
      const sigMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      pulsePaths.forEach((p) => {
        const dot = new THREE.Mesh(sigGeo, sigMat);
        root.add(dot);
        tickCallbacks.push((t) => {
          dot.position.lerpVectors(p.a, p.b, (t * 0.55 + p.offset) % 1);
        });
      });
    } else if (sceneId === 'security') {
      const coreGeo = track(new THREE.OctahedronGeometry(0.95, 1));
      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xb45309,
          emissiveIntensity: 0.5,
          metalness: 0.6,
          roughness: 0.22,
          flatShading: true,
        })
      );
      const core = new THREE.Mesh(coreGeo, coreMat);
      root.add(core);

      const shieldGeo = track(new THREE.IcosahedronGeometry(1.38, 1));
      const shieldMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        })
      );
      const shield = new THREE.Mesh(shieldGeo, shieldMat);
      root.add(shield);

      const ringsSpec = [
        { radius: 2.05, color: 0x38bdf8, rx: Math.PI / 3, ry: 0.2, speed: 0.65 },
        { radius: 2.48, color: 0x10b981, rx: -Math.PI / 3, ry: 0.9, speed: -0.52 },
        { radius: 2.9, color: 0xf43f5e, rx: Math.PI / 2.2, ry: -0.6, speed: 0.38 },
      ];
      const satGeo = track(new THREE.SphereGeometry(0.14, 14, 14));

      ringsSpec.forEach((spec, idx) => {
        const ringGroup = new THREE.Group();
        ringGroup.rotation.set(spec.rx, spec.ry, 0);

        const rGeo = track(new THREE.TorusGeometry(spec.radius, 0.045, 14, 80));
        const rMat = track(
          new THREE.MeshStandardMaterial({
            color: spec.color,
            emissive: spec.color,
            emissiveIntensity: 0.5,
            roughness: 0.25,
          })
        );
        ringGroup.add(new THREE.Mesh(rGeo, rMat));

        const sat = new THREE.Mesh(satGeo, rMat);
        sat.position.set(spec.radius, 0, 0);
        ringGroup.add(sat);

        root.add(ringGroup);
        tickCallbacks.push((t) => {
          ringGroup.rotation.z = t * spec.speed + idx;
        });
      });

      tickCallbacks.push((t) => {
        core.rotation.y = t * 0.45;
        core.rotation.x = t * 0.22;
        shield.rotation.y = -t * 0.25;
      });
    } else if (sceneId === 'law_budget') {
      const tiers = [
        { y: 1.45, radiusTop: 0.06, radiusBottom: 0.82, height: 0.92, color: 0xf59e0b },
        { y: 0.42, radiusTop: 0.92, radiusBottom: 1.62, height: 0.9, color: 0x38bdf8 },
        { y: -0.62, radiusTop: 1.72, radiusBottom: 2.42, height: 0.9, color: 0x10b981 },
      ];

      tiers.forEach((tier, idx) => {
        const geo = track(new THREE.CylinderGeometry(tier.radiusTop, tier.radiusBottom, tier.height, 4));
        const mat = track(
          new THREE.MeshPhysicalMaterial({
            color: tier.color,
            emissive: tier.color,
            emissiveIntensity: 0.22,
            metalness: 0.35,
            roughness: 0.25,
            transparent: true,
            opacity: 0.82,
          })
        );
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.y = tier.y;
        mesh.rotation.y = Math.PI / 4;
        root.add(mesh);

        const edgeGeo = track(new THREE.EdgesGeometry(geo));
        const edgeMat = track(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
        mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));

        tickCallbacks.push((t) => {
          mesh.position.y = tier.y + Math.sin(t * 1.5 + idx * 0.8) * 0.06;
        });
      });

      const orbitGeo = track(new THREE.TorusGeometry(3.15, 0.032, 12, 96));
      const orbitMat = track(
        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x9333ea, emissiveIntensity: 0.55 })
      );
      const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
      orbitRing.rotation.x = Math.PI * 0.46;
      orbitRing.position.y = 0.2;
      root.add(orbitRing);

      const orbGeo = track(new THREE.SphereGeometry(0.22, 16, 16));
      const orbColors = [0xf59e0b, 0x38bdf8, 0xc084fc];
      const orbs = orbColors.map((hex) => {
        const m = track(
          new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.65 })
        );
        const s = new THREE.Mesh(orbGeo, m);
        root.add(s);
        return s;
      });

      tickCallbacks.push((t) => {
        orbs.forEach((orb, idx) => {
          const ang = t * 0.65 + (idx * Math.PI * 2) / 3;
          orb.position.set(Math.cos(ang) * 3.15, 0.2 + Math.sin(ang) * 0.35, Math.sin(ang) * 3.15);
        });
      });
    } else if (sceneId === 'finance') {
      // 8 períodos comparando SAC (decrescente) x Price (constante) + Curva exponencial de Juros Compostos
      const sacMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.35,
        })
      );
      const priceMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xb45309,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.45,
        })
      );

      const curvePts: THREE.Vector3[] = [];
      for (let i = 0; i < 8; i++) {
        const x = -2.8 + i * 0.8;
        // SAC: começa alto e cai linearmente
        const sacH = 2.6 - i * 0.21;
        const sacGeo = track(new THREE.BoxGeometry(0.42, sacH, 0.42));
        const sacBar = new THREE.Mesh(sacGeo, sacMat);
        sacBar.position.set(x, -2.2 + sacH / 2, 0.65);
        root.add(sacBar);

        // Price: constante em todo o prazo
        const priceH = 1.9;
        const priceGeo = track(new THREE.BoxGeometry(0.42, priceH, 0.42));
        const priceBar = new THREE.Mesh(priceGeo, priceMat);
        priceBar.position.set(x, -2.2 + priceH / 2, -0.55);
        root.add(priceBar);

        // Pontos exponenciais de juros compostos M = (1 + i)^t
        const expY = -1.6 + Math.pow(1.24, i) * 0.72;
        curvePts.push(new THREE.Vector3(x, expY, -1.65));

        tickCallbacks.push((t) => {
          const wave = 1 + Math.sin(t * 2 + i * 0.45) * 0.03;
          sacBar.scale.y = wave;
          priceBar.scale.y = 1 + Math.cos(t * 2 + i * 0.45) * 0.02;
        });
      }

      const expCurve = new THREE.CatmullRomCurve3(curvePts);
      const tubeGeo = track(new THREE.TubeGeometry(expCurve, 48, 0.06, 10, false));
      const tubeMat = track(
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75 })
      );
      root.add(new THREE.Mesh(tubeGeo, tubeMat));

      const trackerGeo = track(new THREE.SphereGeometry(0.16, 16, 16));
      const trackerMat = track(
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 1.0 })
      );
      const tracker = new THREE.Mesh(trackerGeo, trackerMat);
      root.add(tracker);
      tickCallbacks.push((t) => {
        tracker.position.copy(expCurve.getPointAt((t * 0.35) % 1));
      });
    } else {
      // Curva ABC (Pareto) + 3 Idades Arquivísticas (Corrente -> Intermediário -> Permanente)
      const abc = [
        { x: -2.0, h: 3.1, w: 0.9, color: 0xf59e0b }, // Classe A (80% valor)
        { x: -0.6, h: 1.65, w: 1.05, color: 0x38bdf8 }, // Classe B (15% valor)
        { x: 0.95, h: 0.72, w: 1.3, color: 0x94a3b8 }, // Classe C (5% valor)
      ];

      abc.forEach((col, idx) => {
        const geo = track(new THREE.BoxGeometry(col.w, col.h, 0.95));
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: col.color,
            emissive: col.color,
            emissiveIntensity: 0.3,
            metalness: 0.4,
            roughness: 0.25,
          })
        );
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(col.x, -2.2 + col.h / 2, 0.75);
        root.add(mesh);
        tickCallbacks.push((t) => {
          mesh.position.y = -2.2 + col.h / 2 + Math.sin(t * 1.6 + idx) * 0.04;
        });
      });

      // Pareto cumulative arc
      const paretoCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.6, -2.0, 0.75),
        new THREE.Vector3(-2.0, 1.15, 0.75),
        new THREE.Vector3(-0.6, 1.8, 0.75),
        new THREE.Vector3(1.1, 2.05, 0.75),
      ]);
      const pTubeGeo = track(new THREE.TubeGeometry(paretoCurve, 36, 0.045, 8, false));
      const pTubeMat = track(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      root.add(new THREE.Mesh(pTubeGeo, pTubeMat));

      // 3 Idades Arquivísticas ao fundo (Corrente -> Intermediário -> Permanente)
      const vaultPositions = [
        new THREE.Vector3(-2.1, -0.8, -1.45),
        new THREE.Vector3(0.0, -0.8, -1.45),
        new THREE.Vector3(2.1, -0.8, -1.45),
      ];
      const vGeo = track(new THREE.CylinderGeometry(0.55, 0.55, 1.35, 6));
      vaultPositions.forEach((pos, idx) => {
        const vMat = track(
          new THREE.MeshPhysicalMaterial({
            color: idx === 2 ? 0xc084fc : 0x818cf8,
            emissive: idx === 2 ? 0x7e22ce : 0x4338ca,
            emissiveIntensity: idx === 2 ? 0.55 : 0.3,
            transparent: true,
            opacity: 0.78,
            roughness: 0.25,
          })
        );
        const vault = new THREE.Mesh(vGeo, vMat);
        vault.position.copy(pos);
        root.add(vault);
        tickCallbacks.push((t) => {
          vault.rotation.y = t * (0.4 + idx * 0.2);
        });
      });

      const docCurve = new THREE.CatmullRomCurve3(vaultPositions);
      const dTubeGeo = track(new THREE.TubeGeometry(docCurve, 32, 0.035, 8, false));
      const dTubeMat = track(new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.7 }));
      root.add(new THREE.Mesh(dTubeGeo, dTubeMat));

      const docGeo = track(new THREE.BoxGeometry(0.24, 0.3, 0.08));
      const docMat = track(new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.7 }));
      const docPacket = new THREE.Mesh(docGeo, docMat);
      root.add(docPacket);
      tickCallbacks.push((t) => {
        docPacket.position.copy(docCurve.getPointAt((t * 0.3) % 1));
        docPacket.position.y += 0.35;
      });
    }
    if (sceneId === 'seguridade_rpps' || sceneId === 'maranhao_geo' || sceneId === 'cpc_prazos' || sceneId === 'ibge_censo') {
      const palette: Record<string, number[]> = {
        seguridade_rpps: [0x10b981, 0xf59e0b, 0x38bdf8],
        maranhao_geo: [0x16a34a, 0xeab308, 0x0ea5e9],
        cpc_prazos: [0x7c3aed, 0xf43f5e, 0xf59e0b],
        ibge_censo: [0x0d9488, 0x38bdf8, 0xf59e0b],
      };
      const cols = palette[sceneId];
      const coreGeo = track(new THREE.OctahedronGeometry(0.95, 1));
      const coreMat = track(
        new THREE.MeshStandardMaterial({
          color: cols[2],
          emissive: cols[2],
          emissiveIntensity: 0.35,
          metalness: 0.55,
          roughness: 0.2,
          wireframe: sceneId === 'ibge_censo',
        })
      );
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      root.add(coreMesh);

      const satellites: THREE.Mesh[] = [];
      const satGeo = track(new THREE.BoxGeometry(0.72, 0.72, 0.72));
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const mat = track(
          new THREE.MeshStandardMaterial({
            color: cols[i % cols.length],
            emissive: cols[i % cols.length],
            emissiveIntensity: 0.28,
            metalness: 0.4,
            roughness: 0.3,
          })
        );
        const m = new THREE.Mesh(satGeo, mat);
        m.position.set(Math.cos(angle) * 2.35, Math.sin(i * 1.1) * 0.45, Math.sin(angle) * 2.35);
        root.add(m);
        satellites.push(m);
      }

      const ringGeo = track(new THREE.TorusGeometry(2.35, 0.04, 10, 48));
      const ringMat = track(new THREE.MeshBasicMaterial({ color: cols[0], transparent: true, opacity: 0.55 }));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      root.add(ring);

      tickCallbacks.push((t) => {
        coreMesh.rotation.y = t * 0.65;
        coreMesh.rotation.x = Math.sin(t * 0.5) * 0.25;
        satellites.forEach((s, idx) => {
          const a = (idx / 6) * Math.PI * 2 + t * 0.35;
          s.position.x = Math.cos(a) * 2.35;
          s.position.z = Math.sin(a) * 2.35;
          s.position.y = Math.sin(t * 1.5 + idx) * 0.35;
          s.rotation.y = t * 0.8 + idx;
        });
      });
    }

    const updateSize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotRef.current.y += dx * 0.008;
      rotRef.current.x = Math.max(-0.85, Math.min(0.85, rotRef.current.x + dy * 0.007));
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (autoRotateRef.current && !isDragging) {
        rotRef.current.y += 0.0045;
      }
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      root.rotation.y = rotRef.current.y;
      root.rotation.x = rotRef.current.x;
      for (const cb of tickCallbacks) cb(t);
      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (el.parentElement === container) {
        container.removeChild(el);
      }
    };
  }, [sceneId]);

  return (
    <div className="view-stack">
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Box size={18} color="var(--brand)" /> Laboratório Visual 3D Interativo (10 Modelos • Three.js)
            </h2>
            <p className="page-sub">
              Arraste em 360° e dê zoom para fixar visualmente Banco de Dados, IA, Segurança/LGPD, Direito/AFO, SAC×Price e Curva ABC/Arquivos.
            </p>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setZoomZ((z) => Math.max(5.2, z - 1.0))} aria-label="Aproximar zoom 3D">
              <ZoomIn size={14} />
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setZoomZ((z) => Math.min(11.5, z + 1.0))} aria-label="Afastar zoom 3D">
              <ZoomOut size={14} />
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setAutoRotate((r) => !r)}>
              {autoRotate ? <Pause size={14} /> : <Play size={14} />}
              {autoRotate ? 'Pausar' : 'Girar'}
            </button>
            <button type="button" className="btn btn-sm" onClick={handleResetView} aria-label="Centralizar câmera 3D">
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Modelos 3D de estudo">
          {LAB_SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              className="tab-item"
              aria-selected={sceneId === s.id}
              onClick={() => setSceneId(s.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              {s.icon}
              {s.shortLabel}
            </button>
          ))}
        </div>

        <div className="three-lab-layout">
          <div className="three-lab-stage-wrap">
            {webglFailed ? (
              <div className="three-lab-fallback">
                WebGL indisponível neste dispositivo — a legenda didática ao lado continua 100% acessível offline.
              </div>
            ) : (
              <div
                ref={stageRef}
                className="three-lab-stage"
                aria-label={`Visualização 3D interativa: ${activeMeta.title}`}
              />
            )}
            <span className="three-lab-badge">Arraste em 360° • Zoom ± • Three.js WebGL</span>
          </div>

          <div className="three-lab-legend">
            <span className="tag" style={{ color: 'var(--brand)', alignSelf: 'flex-start' }}>
              {activeMeta.subjectLabel}
            </span>
            <h3 style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.3 }}>{activeMeta.title}</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)', lineHeight: 1.6 }}>
              {activeMeta.description}
            </p>

            <div style={{ display: 'grid', gap: 8 }}>
              {activeMeta.legend.map((item) => (
                <div key={item.title} className="legend-item-row">
                  <span className="legend-dot" style={{ background: item.color }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--muted)', lineHeight: 1.5 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="callout-box" style={{ marginTop: 4 }}>
              <strong>Como cai na FGV:</strong> {activeMeta.fgvTip}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
