/**
 * Lógica pura do player de videoaulas (QA3 — frente de vídeos).
 *
 * Contexto dos bugs corrigidos aqui:
 * 1. O botão CC mudava `key`/`src` do iframe (`cc_load_policy`), remontando
 *    o player e reiniciando o vídeo do zero. Agora a URL do embed é fixa por
 *    vídeo e a legenda é ligada/desligada pela YouTube IFrame API via
 *    `postMessage` (sem carregar o script externo da API: o protocolo de
 *    comandos é o mesmo, e nada novo entra no caminho offline do app).
 * 2. Digitar na busca da playlist trocava/parava o vídeo em reprodução,
 *    porque um efeito substituía a aula ativa pela primeira do filtro.
 *    Filtrar nunca troca o player; só seleção explícita troca.
 * 3. O modo "Sem Fone" prometia "resumo offline da aula", mas mostrava um
 *    capítulo da apostila (do mesmo tópico ou genérico da disciplina).
 *    O vínculo real é classificado aqui para o rótulo ser honesto.
 * 4. `durationHint` existia nos dados mas não aparecia na playlist.
 */

import type { StudyArticle, VideoLesson } from '../types';

export const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com';

/**
 * URL do embed: depende SÓ do vídeo (nunca do estado da legenda), para o
 * iframe não remontar ao alternar CC. `cc_load_policy=1` é o estado inicial
 * (legenda ligada, padrão da tela); depois do `onReady`, a preferência atual
 * é reaplicada via API — inclusive ao trocar de vídeo com CC desligado.
 * `enablejsapi=1` + `origin` habilitam os comandos via postMessage.
 */
export function buildYouTubeEmbedUrl(youtubeId: string, origin?: string): string {
  const params = new URLSearchParams({
    rel: '0',
    hl: 'pt',
    cc_load_policy: '1',
    enablejsapi: '1',
  });
  if (origin && /^https?:\/\//.test(origin)) params.set('origin', origin);
  return `${YOUTUBE_EMBED_ORIGIN}/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}

export interface YouTubePlayerCommand {
  event: 'command';
  func: string;
  args: unknown[];
}

export function playerCommand(func: string, args: unknown[] = []): YouTubePlayerCommand {
  return { event: 'command', func, args };
}

/**
 * Comandos da IFrame API para ligar/desligar a legenda SEM recarregar o
 * iframe: o módulo `captions` é carregado/descarregado no player vivo.
 * Ligar também pede a faixa em português (quando existir; se o vídeo só
 * tiver legenda automática, o YouTube usa a faixa disponível).
 */
export function captionsCommands(captionsOn: boolean): YouTubePlayerCommand[] {
  return captionsOn
    ? [
        playerCommand('loadModule', ['captions']),
        playerCommand('setOption', ['captions', 'track', { languageCode: 'pt' }]),
      ]
    : [playerCommand('unloadModule', ['captions'])];
}

/** Handshake para o player passar a enviar eventos (onReady etc.). */
export function listeningMessage(youtubeId: string): { event: 'listening'; id: string } {
  return { event: 'listening', id: youtubeId };
}

export function isYouTubeMessageOrigin(origin: string): boolean {
  return (
    origin === YOUTUBE_EMBED_ORIGIN ||
    origin === 'https://www.youtube.com' ||
    origin === 'https://www.youtube-nocookie.com'
  );
}

/** Extrai o nome do evento de uma mensagem do player (string JSON ou objeto). */
export function parsePlayerEvent(data: unknown): string | null {
  let parsed: unknown = data;
  if (typeof data === 'string') {
    try {
      parsed = JSON.parse(data);
    } catch {
      return null;
    }
  }
  if (parsed && typeof parsed === 'object' && 'event' in parsed) {
    const event = (parsed as { event: unknown }).event;
    return typeof event === 'string' ? event : null;
  }
  return null;
}

/**
 * Aula ativa diante de mudança de filtro/busca: filtrar NUNCA troca nem
 * para o player. A aula atual permanece mesmo fora do resultado (e mesmo
 * com resultado vazio); só preenche quando ainda não há aula ativa.
 * Troca de aula é sempre seleção explícita (clique, anterior/próxima,
 * continuar trilha, aula recém-adicionada).
 */
export function resolveActiveOnFilter(
  current: VideoLesson | null,
  filtered: VideoLesson[]
): VideoLesson | null {
  return current ?? filtered[0] ?? null;
}

export type CompanionKind = 'topic' | 'subject' | 'none';

export interface CompanionSelection {
  articles: StudyArticle[];
  kind: CompanionKind;
}

/**
 * Capítulos da apostila para leitura silenciosa, com o vínculo real:
 * 'topic' = capítulo do mesmo tópico do edital da aula;
 * 'subject' = capítulo genérico da disciplina (aula sem tópico vinculado
 * ou sem capítulo daquele tópico) — NÃO é resumo/transcrição do vídeo;
 * 'none' = nada para ler.
 */
export function selectCompanionArticles(
  video: Pick<VideoLesson, 'topicId' | 'subjectId'>,
  articles: StudyArticle[]
): CompanionSelection {
  if (video.topicId) {
    const byTopic = articles.filter((a) => a.topicId === video.topicId);
    if (byTopic.length > 0) return { articles: byTopic, kind: 'topic' };
  }
  const bySubject = articles.filter((a) => a.subjectId === video.subjectId);
  return bySubject.length > 0
    ? { articles: bySubject, kind: 'subject' }
    : { articles: [], kind: 'none' };
}

/** Texto honesto do modo sem fone, conforme o vínculo real do capítulo. */
export function companionNote(kind: CompanionKind): string {
  if (kind === 'topic') {
    return 'Capítulo da apostila do mesmo tópico do edital desta aula. Não é resumo nem transcrição do vídeo.';
  }
  if (kind === 'subject') {
    return 'Capítulo geral da apostila desta disciplina (esta aula não tem capítulo vinculado). Não é resumo nem transcrição do vídeo.';
  }
  return 'Não há capítulo da apostila vinculado a esta aula.';
}

/**
 * `durationHint` exibível: aulas personalizadas nascem com o placeholder
 * 'YouTube', que não informa nada na playlist — nesses casos, omite.
 */
export function displayDurationHint(hint: string | undefined | null): string | null {
  const trimmed = (hint ?? '').trim();
  if (!trimmed || trimmed.toLowerCase() === 'youtube') return null;
  return trimmed;
}
