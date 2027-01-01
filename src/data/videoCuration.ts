/**
 * Aulas gerais escolhidas para entrar automaticamente na trilha de cada edital.
 * O acervo geral continua disponível pelo botão "Abrir acervo geral", mas não
 * invade a trilha principal do aluno.
 */
export const CURATED_VIDEO_IDS_BY_CONTEST: Record<string, string[]> = {
  'iprev-ma-2026': [
    // Conhecimentos gerais
    'vid-pt-1', 'vid-pt-4', 'vid-pt-5', 'vid-pt-6',
    'vid-rlm-1', 'vid-rlm-3', 'vid-rlm-4', 'vid-rlm-10',
    'vid-tec-4', 'vid-tec-5', 'vid-tec-6', 'vid-tec-11', 'vid-tec-12', 'vid-tec-13', 'vid-tec-16',
    'vid-ma-1', 'vid-ma-2', 'vid-ma-3', 'vid-ma-4',
    // Conhecimentos específicos do Técnico Previdenciário
    'vid-prev-1', 'vid-prev-2', 'vid-prev-3', 'vid-prev-4', 'vid-prev-5',
    'vid-dir-1', 'vid-dir-2', 'vid-dir-4', 'vid-dir-5', 'vid-dir-6', 'vid-dir-15',
    'vid-gof-1', 'vid-gof-3', 'vid-gof-4', 'vid-gof-6', 'vid-gof-7', 'vid-gof-8', 'vid-gof-9', 'vid-gof-10',
    'vid-gpe-1', 'vid-gpe-2', 'vid-gpe-3', 'vid-gpe-4',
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
