import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Cpu, Database, Pause, Play, RotateCcw, Scale, ShieldCheck } from 'lucide-react';

type LabSceneId = 'database' | 'neural' | 'security' | 'law_budget';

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
    id: 'database',
    shortLabel: 'Banco de Dados (SQL)',
    title: 'Modelo Relacional 3D: Tabelas, Chaves PK/FK e INNER JOIN',
    subjectLabel: 'Letramento em Tecnologia • Tópicos 1.1–1.2',
    description:
      'Visualize como um SGBD relacional liga tabelas normalizadas (1FN/2FN/3FN) usando Chave Primária (PK) e Chave Estrangeira (FK) sem duplicar dados.',
    fgvTip:
      'FGV adora cobrar: Chave Primária (PK) NUNCA aceita NULL nem duplicata; Chave Estrangeira (FK) garante integridade referencial e PODE aceitar NULL se o relacionamento for opcional.',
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
      'FGV distingue: ML Supervisionado (dados rotulados), Não Supervisionado (agrupamento sem rótulo), Overfitting (decorou o treino e erra no teste) e Alucinação em LLMs (resposta plausível porém falsa).',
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
        detail: 'Produz probabilidades (ex.: detectar fraude ou prever o próximo token) — exige supervisão humana.',
      },
    ],
    icon: <Cpu size={15} />,
  },
  {
    id: 'security',
    shortLabel: 'Segurança (CID & LGPD)',
    title: 'Defesa em Profundidade 3D: Tríade CID, Criptografia e LGPD',
    subjectLabel: 'Letramento em Tecnologia & Segurança Institucional',
    description:
      'O núcleo central representa o ativo/dado pessoal protegido pelos 3 anéis da Tríade CID (Confidencialidade, Integridade e Disponibilidade) mais controles de autenticidade e LGPD.',
    fgvTip:
      'FGV testa direto: Criptografia Simétrica (AES — 1 chave, rápida) vs. Assimétrica (RSA — par pública/privada; assinatura usa chave PRIVADA do remetente para garantir autenticidade e não repúdio).',
    legend: [
      {
        color: '#f59e0b',
        title: 'Núcleo Central — Ativo Crítico & Dado Pessoal (LGPD)',
        detail: 'Protegido pelos princípios da finalidade, necessidade, segurança e prevenção (art. 6º LGPD).',
      },
      {
        color: '#38bdf8',
        title: 'Anel Azul — Confidencialidade (Criptografia / MFA)',
        detail: 'Impede acesso por pessoas não autorizadas (ex.: cifragem AES/RSA e controle de privilégio mínimo).',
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
    shortLabel: 'Pirâmide Legal & AFO',
    title: 'Pirâmide Normativa (Kelsen / CF-88) + Órbita Orçamentária (PPA → LDO → LOA)',
    subjectLabel: 'Direito Constitucional/Adm & Gestão Orçamentária (AFO)',
    description:
      'Veja a hierarquia das normas jurídicas no topo-base da pirâmide (nenhuma norma inferior contraria a superior) rodeada pelo ciclo orçamentário integrado (PPA → LDO → LOA).',
    fgvTip:
      'Atenção FGV: Lei Complementar (ex.: LRF LC 101/00 e Autonomia BCB LC 179/21) exige MAIORIA ABSOLUTA; Lei Ordinária (ex.: Lei 8.112/90 e 14.133/21) exige MAIORIA SIMPLES. Decreto (1.171/94) não cria nem extingue direito contra a lei!',
    legend: [
      {
        color: '#f59e0b',
        title: 'Topo Dourado — Constituição Federal de 1988 (CF/88)',
        detail: 'Norma suprema: Princípios (arts. 1º–4º), Direitos (art. 5º) e Administração Pública LIMPE (art. 37).',
      },
      {
        color: '#38bdf8',
        title: 'Nível 2 (Azul) — Leis Complementares & Ordinárias',
        detail: 'LC 101/00 (LRF), LC 179/21 (BCB), Lei 8.112/90 (Servidores), Lei 8.429/92 (Improbidade), Lei 14.133/21.',
      },
      {
        color: '#10b981',
        title: 'Base (Verde) — Atos Infralegais & Regulamentares',
        detail: 'Decreto 1.171/94 (Ética), Decreto 9.203/17 (Governança), portarias e resoluções internas.',
      },
      {
        color: '#c084fc',
        title: 'Órbita Violeta — Ciclo PPA (4 anos) → LDO (Anual) → LOA (Anual)',
        detail: 'Planejamento de médio prazo conectado às metas anuais e à execução (Empenho → Liquidação → Pagamento).',
      },
    ],
    icon: <Scale size={15} />,
  },
];

export const ThreeVisualLab: React.FC = () => {
  const [sceneId, setSceneId] = useState<LabSceneId>('database');
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(autoRotate);
  const rotRef = useRef({ x: 0.25, y: 0.45 });

  autoRotateRef.current = autoRotate;

  const activeMeta = LAB_SCENES.find((s) => s.id === sceneId) ?? LAB_SCENES[0];

  const handleResetView = () => {
    rotRef.current = { x: 0.25, y: 0.45 };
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
    scene.fog = new THREE.FogExp2(0x071526, 0.045);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.3, 8.2);
    camera.lookAt(0, 0, 0);

    // Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.75));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(6, 9, 7);
    scene.add(dirLight);
    const accentLight = new THREE.PointLight(0x38bdf8, 1.6, 22);
    accentLight.position.set(-5, 3, 5);
    scene.add(accentLight);
    const goldLight = new THREE.PointLight(0xf59e0b, 1.1, 18);
    goldLight.position.set(4, -3, 3);
    scene.add(goldLight);

    // Subtle floor grid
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
      // 3 relational table prisms: Lotação (left), Servidor (center), Processo (right)
      const tableConfigs = [
        { x: -2.7, y: 0.4, z: 0.2, rows: 3, color: 0x10b981 },
        { x: 0, y: -0.1, z: 0.6, rows: 4, color: 0x0ea5e9 },
        { x: 2.7, y: 0.35, z: -0.2, rows: 3, color: 0x10b981 },
      ];

      tableConfigs.forEach((cfg, idx) => {
        const tableGroup = new THREE.Group();
        tableGroup.position.set(cfg.x, cfg.y, cfg.z);

        // Table frame glass panel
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

        // Header PK golden bar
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

        // Data rows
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

      // Curved FK -> PK glowing beams + moving data packets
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
          new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.55,
          })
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
      // 4-layer 3D Neural Network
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
          const pos = new THREE.Vector3(
            layer.x,
            Math.cos(angle) * rad,
            Math.sin(angle) * rad * 0.8
          );
          coords.push(pos);
          const mesh = new THREE.Mesh(sphereGeo, mat);
          mesh.position.copy(pos);
          root.add(mesh);
          tickCallbacks.push((t) => {
            const pulse = 1 + Math.sin(t * 3 - lIdx * 0.9 + i * 0.6) * 0.14;
            mesh.scale.setScalar(pulse);
          });
        }
        nodePositions.push(coords);
      });

      // Synaptic lines + signal pulses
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
      const sigMat = track(
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      pulsePaths.forEach((p) => {
        const dot = new THREE.Mesh(sigGeo, sigMat);
        root.add(dot);
        tickCallbacks.push((t) => {
          const u = (t * 0.55 + p.offset) % 1;
          dot.position.lerpVectors(p.a, p.b, u);
        });
      });
    } else if (sceneId === 'security') {
      // Central Data Vault Core + 3 Orthogonal CID Rings + Orbiting Guard Nodes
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
        { radius: 2.05, color: 0x38bdf8, rx: Math.PI / 3, ry: 0.2, speed: 0.65 }, // Confidencialidade
        { radius: 2.48, color: 0x10b981, rx: -Math.PI / 3, ry: 0.9, speed: -0.52 }, // Integridade
        { radius: 2.9, color: 0xf43f5e, rx: Math.PI / 2.2, ry: -0.6, speed: 0.38 }, // Disponibilidade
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
    } else {
      // Pirâmide Normativa (Kelsen / CF-88) + Órbita PPA -> LDO -> LOA
      const tiers = [
        { y: 1.45, radiusTop: 0.06, radiusBottom: 0.82, height: 0.92, color: 0xf59e0b }, // CF/88
        { y: 0.42, radiusTop: 0.92, radiusBottom: 1.62, height: 0.9, color: 0x38bdf8 }, // LC / Leis Ordinárias
        { y: -0.62, radiusTop: 1.72, radiusBottom: 2.42, height: 0.9, color: 0x10b981 }, // Decretos / Atos Infralegais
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
        const lines = new THREE.LineSegments(edgeGeo, edgeMat);
        mesh.add(lines);

        tickCallbacks.push((t) => {
          mesh.position.y = tier.y + Math.sin(t * 1.5 + idx * 0.8) * 0.06;
        });
      });

      // PPA -> LDO -> LOA orbital ring & 3 glowing spheres
      const orbitGeo = track(new THREE.TorusGeometry(3.15, 0.032, 12, 96));
      const orbitMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xc084fc,
          emissive: 0x9333ea,
          emissiveIntensity: 0.55,
        })
      );
      const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
      orbitRing.rotation.x = Math.PI * 0.46;
      orbitRing.position.y = 0.2;
      root.add(orbitRing);

      const orbGeo = track(new THREE.SphereGeometry(0.22, 16, 16));
      const orbColors = [0xf59e0b, 0x38bdf8, 0xc084fc];
      const orbs = orbColors.map((hex) => {
        const m = track(
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 0.65,
          })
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
    }

    // Responsive sizing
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

    // Interactive pointer drag (mouse & touch)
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
              <Box size={18} color="var(--brand)" /> Laboratório Visual 3D Interativo (Three.js)
            </h2>
            <p className="page-sub">
              Arraste com o dedo ou mouse para girar os modelos em 3D e fixar conceitos complexos de Informática, Legislação e AFO.
            </p>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setAutoRotate((r) => !r)}>
              {autoRotate ? <Pause size={14} /> : <Play size={14} />}
              {autoRotate ? 'Pausar Giro' : 'Girar 3D'}
            </button>
            <button type="button" className="btn btn-sm" onClick={handleResetView}>
              <RotateCcw size={14} /> Centralizar
            </button>
          </div>
        </div>

        {/* Selector de modelos 3D */}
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

        {/* Palco 3D + Legenda Didática */}
        <div className="three-lab-layout">
          <div className="three-lab-stage-wrap">
            {webglFailed ? (
              <div className="three-lab-fallback">
                Seu dispositivo não habilitou aceleração WebGL neste navegador, mas toda a legenda didática ao lado continua disponível offline.
              </div>
            ) : (
              <div
                ref={stageRef}
                className="three-lab-stage"
                aria-label={`Visualização 3D interativa: ${activeMeta.title}`}
              />
            )}
            <span className="three-lab-badge">Arraste para girar em 360° • WebGL 3D</span>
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
