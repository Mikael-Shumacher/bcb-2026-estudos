/**
 * Aulas gerais escolhidas para entrar automaticamente na trilha de cada edital.
 * O acervo geral continua disponível pelo botão "Abrir acervo geral", mas não
 * invade a trilha principal do aluno.
 *
 * BCB/IPREV (curadoria 2027-01-01): só entram vídeos mapeados a tópico do
 * edital (videoTopicMap.ts) ou novos por tópico (bcbTopicVideos.ts /
 * iprevTopicVideos.ts, que já têm contestId). Vídeo de banca errada saiu da
 * trilha: os FGV explícitos de Português/RLM não estão mais no IPREV (FCC),
 * e o BCB (FGV) não recebe mais o acervo geral inteiro das disciplinas.
 */
export const CURATED_VIDEO_IDS_BY_CONTEST: Record<string, string[]> = {
  'bcb-2026': [
    'vid-bcb-2026-02', 'vid-ce-3', 'vid-cid-1', 'vid-cid-10', 'vid-cid-2', 'vid-cid-4',
    'vid-cid-5', 'vid-cid-7', 'vid-dir-1', 'vid-dir-15', 'vid-dir-16', 'vid-dir-2',
    'vid-dir-3', 'vid-dir-5', 'vid-dir-6', 'vid-gof-1', 'vid-gof-10', 'vid-gof-3',
    'vid-gof-4', 'vid-gof-5', 'vid-gof-7', 'vid-gof-8', 'vid-gp-1', 'vid-gp-3',
    'vid-gp-4', 'vid-gp-5', 'vid-gp-6', 'vid-gp-7', 'vid-gp-9', 'vid-gpe-2',
    'vid-gpe-3', 'vid-gpe-4', 'vid-gpe-5', 'vid-gpe-6', 'vid-log-1', 'vid-log-2',
    'vid-log-3', 'vid-log-4', 'vid-log-5', 'vid-log-8', 'vid-log-9', 'vid-pt-4',
    'vid-pt-5', 'vid-pt-6', 'vid-pt-7', 'vid-rlm-2', 'vid-rlm-3', 'vid-rlm-4',
    'vid-rlm-6', 'vid-rlm-7', 'vid-rlm-8', 'vid-seg-1', 'vid-seg-2', 'vid-seg-3',
    'vid-seg-4', 'vid-seg-5', 'vid-seg-6', 'vid-tec-1', 'vid-tec-10', 'vid-tec-12',
    'vid-tec-13', 'vid-tec-16', 'vid-tec-2', 'vid-tec-3', 'vid-tec-4', 'vid-tec-5',
    'vid-tec-6', 'vid-tec-9',
  ],
  'iprev-ma-2026': [
    'vid-ce-3', 'vid-cid-1', 'vid-cid-2', 'vid-cid-3', 'vid-cid-5', 'vid-dir-1',
    'vid-dir-2', 'vid-dir-4', 'vid-dir-5', 'vid-dir-6', 'vid-dir-9', 'vid-gof-1',
    'vid-gof-10', 'vid-gof-2', 'vid-gof-3', 'vid-gof-4', 'vid-gof-5', 'vid-gof-6',
    'vid-gof-7', 'vid-gof-8', 'vid-gpe-1', 'vid-gpe-2', 'vid-gpe-3', 'vid-gpe-6',
    'vid-iprev-fcc-01', 'vid-log-3', 'vid-log-4', 'vid-ma-1', 'vid-ma-2', 'vid-ma-3',
    'vid-ma-4', 'vid-prev-1', 'vid-prev-2', 'vid-prev-3', 'vid-prev-4', 'vid-prev-5',
    'vid-pt-6', 'vid-pt-8', 'vid-rlm-4', 'vid-tec-12', 'vid-tec-15', 'vid-tec-16',
    'vid-tec-4', 'vid-tec-5', 'vid-tec-6',
  ],
  // IBGE Recenseador: as videoaulas por tópico (contestId ibge-apm-2026)
  // entram automaticamente; do acervo geral só ficam as de CT/ética do IBGE.
  // Português/RLM genéricos de FGV saíram da trilha (banca é Cesgranrio).
  'ibge-apm-2026': ['vid-ibge-1', 'vid-ibge-5', 'vid-ibge-6'],
};

export const VIDEO_ID_ALIASES: Record<string, string> = {
  'vid-iprev-topic-01': 'vid-prev-1',
  'vid-iprev-topic-02': 'vid-prev-3',
  'vid-iprev-topic-03': 'vid-prev-5',
  'vid-iprev-topic-04': 'vid-dir-1',
  'vid-iprev-topic-05': 'vid-dir-4',
  'vid-iprev-topic-06': 'vid-dir-6',
  'vid-iprev-topic-07': 'vid-cid-3',
  'vid-iprev-topic-08': 'vid-gof-4',
  'vid-iprev-topic-09': 'vid-gpe-3',
};

export function canonicalVideoId(id: string): string {
  return VIDEO_ID_ALIASES[id] ?? id;
}

export function normalizeVideoIds(ids: string[]): string[] {
  return Array.from(new Set(ids.map(canonicalVideoId)));
}

export function getCuratedVideoIds(contestId: string): Set<string> {
  return new Set(CURATED_VIDEO_IDS_BY_CONTEST[contestId] ?? []);
}
