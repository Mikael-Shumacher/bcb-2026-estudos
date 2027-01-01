import { VideoLesson } from '../types';

/**
 * Mapeamento de vídeos do acervo geral (sem contestId/topicId próprios,
 * ou de outro concurso) para tópicos do edital do BCB e do IPREV-MA.
 * Um mesmo vídeo pode servir a dois concursos sem duplicar o registro
 * (o verificar proíbe youtubeId duplicado): a atribuição vive aqui,
 * fora do registro. `parcial` = cobertura aproximada do tópico.
 * Curadoria de 2027-01-01; vídeos novos por tópico vivem em
 * bcbTopicVideos.ts / iprevTopicVideos.ts / ibgeTopicVideos.ts.
 */
export interface VideoTopicAssignment {
  contestId: string;
  topicId: string;
  alsoTopicIds?: string[];
  parcial?: boolean;
}

export const VIDEO_TOPIC_ASSIGNMENTS: Record<string, VideoTopicAssignment[]> = {
  "vid-bcb-2026-02": [{ contestId: 'bcb-2026', topicId: "tec-3", parcial: true }],
  "vid-ce-3": [{ contestId: 'bcb-2026', topicId: "gof-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-fin-statements", alsoTopicIds: ["iprev-fin-assets"], parcial: true }],
  "vid-cid-1": [{ contestId: 'bcb-2026', topicId: "cid-2" }, { contestId: 'iprev-ma-2026', topicId: "iprev-gp-ethics", parcial: true }],
  "vid-cid-10": [{ contestId: 'bcb-2026', topicId: "cid-3" }, { contestId: 'bcb-2026', topicId: "dir-5", parcial: true }],
  "vid-cid-2": [{ contestId: 'bcb-2026', topicId: "cid-2" }, { contestId: 'iprev-ma-2026', topicId: "iprev-gp-ethics", parcial: true }],
  "vid-cid-3": [{ contestId: 'iprev-ma-2026', topicId: "iprev-dir-improbity", parcial: true }],
  "vid-cid-4": [{ contestId: 'bcb-2026', topicId: "cid-3", alsoTopicIds: ["cid-1"], parcial: true }, { contestId: 'bcb-2026', topicId: "dir-5", parcial: true }],
  "vid-cid-5": [{ contestId: 'bcb-2026', topicId: "cid-4" }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-improbity", parcial: true }],
  "vid-cid-7": [{ contestId: 'bcb-2026', topicId: "cid-4", parcial: true }],
  "vid-dir-1": [{ contestId: 'bcb-2026', topicId: "dir-1", alsoTopicIds: ["dir-2"], parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-constitution", alsoTopicIds: ["iprev-dir-state"] }],
  "vid-dir-15": [{ contestId: 'bcb-2026', topicId: "dir-3", parcial: true }],
  "vid-dir-16": [{ contestId: 'bcb-2026', topicId: "cid-3" }, { contestId: 'bcb-2026', topicId: "dir-5", parcial: true }],
  "vid-dir-2": [{ contestId: 'bcb-2026', topicId: "dir-1", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-constitution", parcial: true }],
  "vid-dir-3": [{ contestId: 'bcb-2026', topicId: "dir-4", alsoTopicIds: ["dir-5"] }],
  "vid-dir-4": [{ contestId: 'iprev-ma-2026', topicId: "iprev-dir-administrative" }],
  "vid-dir-5": [{ contestId: 'bcb-2026', topicId: "dir-2", alsoTopicIds: ["gp-3"], parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-state", alsoTopicIds: ["iprev-dir-process"], parcial: true }],
  "vid-dir-6": [{ contestId: 'bcb-2026', topicId: "dir-3" }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-administrative" }],
  "vid-dir-9": [{ contestId: 'iprev-ma-2026', topicId: "iprev-dir-administrative", parcial: true }],
  "vid-gof-1": [{ contestId: 'bcb-2026', topicId: "gof-1", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-afo-planning" }],
  "vid-gof-10": [{ contestId: 'bcb-2026', topicId: "gof-2", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-afo-execution", parcial: true }],
  "vid-gof-2": [{ contestId: 'iprev-ma-2026', topicId: "iprev-afo-planning", parcial: true }],
  "vid-gof-3": [{ contestId: 'bcb-2026', topicId: "gof-3" }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-bidding" }],
  "vid-gof-4": [{ contestId: 'bcb-2026', topicId: "gof-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-afo-controls", parcial: true }],
  "vid-gof-5": [{ contestId: 'bcb-2026', topicId: "gof-1", alsoTopicIds: ["gof-2"], parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-afo-planning", alsoTopicIds: ["iprev-afo-execution", "iprev-afo-controls"], parcial: true }],
  "vid-gof-6": [{ contestId: 'iprev-ma-2026', topicId: "iprev-dir-bidding", parcial: true }],
  "vid-gof-7": [{ contestId: 'bcb-2026', topicId: "gof-3", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-dir-bidding", parcial: true }],
  "vid-gof-8": [{ contestId: 'bcb-2026', topicId: "gof-2", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-afo-execution", parcial: true }],
  "vid-gp-1": [{ contestId: 'bcb-2026', topicId: "gp-1", alsoTopicIds: ["gp-2", "gp-4"], parcial: true }],
  "vid-gp-3": [{ contestId: 'bcb-2026', topicId: "gp-1" }],
  "vid-gp-4": [{ contestId: 'bcb-2026', topicId: "gpe-1", alsoTopicIds: ["gp-1"], parcial: true }],
  "vid-gp-5": [{ contestId: 'bcb-2026', topicId: "gp-2", parcial: true }],
  "vid-gp-6": [{ contestId: 'bcb-2026', topicId: "gp-2", parcial: true }],
  "vid-gp-7": [{ contestId: 'bcb-2026', topicId: "gp-4", parcial: true }],
  "vid-gp-9": [{ contestId: 'bcb-2026', topicId: "gp-4", parcial: true }],
  "vid-gpe-1": [{ contestId: 'iprev-ma-2026', topicId: "iprev-gp-motivation", parcial: true }],
  "vid-gpe-2": [{ contestId: 'bcb-2026', topicId: "gpe-1" }, { contestId: 'iprev-ma-2026', topicId: "iprev-gp-motivation", parcial: true }],
  "vid-gpe-3": [{ contestId: 'bcb-2026', topicId: "gpe-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-gp-selection", parcial: true }],
  "vid-gpe-4": [{ contestId: 'bcb-2026', topicId: "gpe-3" }],
  "vid-gpe-5": [{ contestId: 'bcb-2026', topicId: "gpe-3" }],
  "vid-gpe-6": [{ contestId: 'bcb-2026', topicId: "gpe-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-gp-selection", parcial: true }],
  "vid-ibge-lp03-g8st": [{ contestId: 'bcb-2026', topicId: "pt-3", parcial: true }],
  "vid-ibge-lp04-f1vc": [{ contestId: 'bcb-2026', topicId: "pt-2", parcial: true }],
  "vid-ibge-lp05-cqol": [{ contestId: 'bcb-2026', topicId: "pt-2", parcial: true }],
  "vid-ibge-lp07-ltrz": [{ contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-07" }, { contestId: 'bcb-2026', topicId: "pt-3", parcial: true }],
  "vid-ibge-lp10-_g8y": [{ contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-10", parcial: true }],
  "vid-ibge-lp10-xdty": [{ contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-10", parcial: true }],
  "vid-ibge-lp11-3fyn": [{ contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-11" }],
  "vid-ibge-mat01-3uwd": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-01", parcial: true }],
  "vid-ibge-mat02-ph20": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-02", parcial: true }],
  "vid-ibge-mat03-feee": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-03" }],
  "vid-ibge-mat04-brss": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-04" }],
  "vid-ibge-mat05-d_de": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-05" }],
  "vid-ibge-mat06-alli": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-06" }],
  "vid-ibge-mat07-gtqx": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-07", parcial: true }],
  "vid-ibge-mat12-xs2b": [{ contestId: 'iprev-ma-2026', topicId: "iprev-rlm-base-12", parcial: true }],
  "vid-iprev-fcc-01": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-regimes", alsoTopicIds: ["iprev-prev-financing"], parcial: true }],
  "vid-log-1": [{ contestId: 'bcb-2026', topicId: "log-1" }],
  "vid-log-2": [{ contestId: 'bcb-2026', topicId: "log-2" }],
  "vid-log-3": [{ contestId: 'bcb-2026', topicId: "log-3", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-fin-assets", parcial: true }],
  "vid-log-4": [{ contestId: 'bcb-2026', topicId: "log-1", alsoTopicIds: ["log-3"], parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-fin-assets", parcial: true }],
  "vid-log-5": [{ contestId: 'bcb-2026', topicId: "log-2" }],
  "vid-log-8": [{ contestId: 'bcb-2026', topicId: "log-4", parcial: true }],
  "vid-log-9": [{ contestId: 'bcb-2026', topicId: "log-4", parcial: true }],
  "vid-ma-1": [{ contestId: 'iprev-ma-2026', topicId: "iprev-ma-base-ma-1", alsoTopicIds: ["iprev-ma-colonial"], parcial: true }],
  "vid-ma-2": [{ contestId: 'iprev-ma-2026', topicId: "iprev-ma-base-ma-3", alsoTopicIds: ["iprev-ma-nature"], parcial: true }],
  "vid-ma-3": [{ contestId: 'iprev-ma-2026', topicId: "iprev-ma-base-ma-4", alsoTopicIds: ["iprev-ma-economy", "iprev-ma-infrastructure"], parcial: true }],
  "vid-ma-4": [{ contestId: 'iprev-ma-2026', topicId: "iprev-ma-base-ma-2", parcial: true }],
  "vid-prev-1": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-regimes" }],
  "vid-prev-2": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-regimes", parcial: true }],
  "vid-prev-3": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-regimes", alsoTopicIds: ["iprev-prev-financing"] }],
  "vid-prev-4": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-regimes", parcial: true }],
  "vid-prev-5": [{ contestId: 'iprev-ma-2026', topicId: "iprev-prev-financing", parcial: true }],
  "vid-pt-4": [{ contestId: 'bcb-2026', topicId: "pt-1", parcial: true }],
  "vid-pt-5": [{ contestId: 'bcb-2026', topicId: "pt-4", parcial: true }],
  "vid-pt-6": [{ contestId: 'bcb-2026', topicId: "pt-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-08", alsoTopicIds: ["iprev-pt-base-09"], parcial: true }],
  "vid-pt-7": [{ contestId: 'bcb-2026', topicId: "pt-4", parcial: true }],
  "vid-pt-8": [{ contestId: 'iprev-ma-2026', topicId: "iprev-pt-base-09", parcial: true }],
  "vid-rlm-2": [{ contestId: 'bcb-2026', topicId: "rlm-4", parcial: true }],
  "vid-rlm-3": [{ contestId: 'bcb-2026', topicId: "rlm-1", alsoTopicIds: ["rlm-2"], parcial: true }],
  "vid-rlm-4": [{ contestId: 'bcb-2026', topicId: "rlm-2", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-rlm-logic", alsoTopicIds: ["iprev-rlm-concepts"], parcial: true }],
  "vid-rlm-6": [{ contestId: 'bcb-2026', topicId: "rlm-5", parcial: true }],
  "vid-rlm-7": [{ contestId: 'bcb-2026', topicId: "rlm-3", parcial: true }],
  "vid-rlm-8": [{ contestId: 'bcb-2026', topicId: "rlm-3", parcial: true }],
  "vid-seg-1": [{ contestId: 'bcb-2026', topicId: "seg-1", alsoTopicIds: ["seg-2", "seg-3", "seg-4"], parcial: true }],
  "vid-seg-2": [{ contestId: 'bcb-2026', topicId: "seg-2", parcial: true }],
  "vid-seg-3": [{ contestId: 'bcb-2026', topicId: "seg-4", alsoTopicIds: ["seg-1"], parcial: true }],
  "vid-seg-4": [{ contestId: 'bcb-2026', topicId: "seg-1" }],
  "vid-seg-5": [{ contestId: 'bcb-2026', topicId: "seg-2" }],
  "vid-seg-6": [{ contestId: 'bcb-2026', topicId: "seg-3" }],
  "vid-tec-1": [{ contestId: 'bcb-2026', topicId: "tec-1", parcial: true }],
  "vid-tec-10": [{ contestId: 'bcb-2026', topicId: "tec-1" }],
  "vid-tec-12": [{ contestId: 'bcb-2026', topicId: "tec-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-tech-security", parcial: true }],
  "vid-tec-13": [{ contestId: 'bcb-2026', topicId: "tec-4", parcial: true }],
  "vid-tec-15": [{ contestId: 'iprev-ma-2026', topicId: "iprev-tech-security", parcial: true }],
  "vid-tec-16": [{ contestId: 'bcb-2026', topicId: "tec-3", alsoTopicIds: ["tec-4"], parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-tech-security" }],
  "vid-tec-2": [{ contestId: 'bcb-2026', topicId: "tec-2", parcial: true }],
  "vid-tec-3": [{ contestId: 'bcb-2026', topicId: "tec-1", parcial: true }],
  "vid-tec-4": [{ contestId: 'bcb-2026', topicId: "tec-3", parcial: true }, { contestId: 'bcb-2026', topicId: "seg-4", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-tech-security" }],
  "vid-tec-5": [{ contestId: 'bcb-2026', topicId: "tec-5", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-tech-ai", parcial: true }],
  "vid-tec-6": [{ contestId: 'bcb-2026', topicId: "tec-5", parcial: true }, { contestId: 'iprev-ma-2026', topicId: "iprev-tech-ai", parcial: true }],
  "vid-tec-9": [{ contestId: 'bcb-2026', topicId: "tec-2", parcial: true }],
};

/** Todos os tópicos que um vídeo cobre (registro + atribuições). */
export function videoTopicIds(video: VideoLesson): string[] {
  const ids = new Set<string>();
  if (video.topicId) ids.add(video.topicId);
  for (const id of video.alsoTopicIds ?? []) ids.add(id);
  for (const a of VIDEO_TOPIC_ASSIGNMENTS[video.id] ?? []) {
    ids.add(a.topicId);
    for (const id of a.alsoTopicIds ?? []) ids.add(id);
  }
  return [...ids];
}

/** Tópicos que um vídeo cobre dentro de um concurso específico. */
export function videoTopicIdsForContest(video: VideoLesson, contestId: string): string[] {
  const ids = new Set<string>();
  if (video.contestId === contestId) {
    if (video.topicId) ids.add(video.topicId);
    for (const id of video.alsoTopicIds ?? []) ids.add(id);
  }
  for (const a of VIDEO_TOPIC_ASSIGNMENTS[video.id] ?? []) {
    if (a.contestId !== contestId) continue;
    ids.add(a.topicId);
    for (const id of a.alsoTopicIds ?? []) ids.add(id);
  }
  return [...ids];
}

export function videoHasTopic(video: VideoLesson, topicId: string): boolean {
  return videoTopicIds(video).includes(topicId);
}

/** Vídeo atribuído a algum tópico deste concurso (entra na trilha). */
export function videoAssignedToContest(video: VideoLesson, contestId: string): boolean {
  return (VIDEO_TOPIC_ASSIGNMENTS[video.id] ?? []).some((a) => a.contestId === contestId);
}
