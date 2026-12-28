import { GitHubAuthConfig, Question, SubjectId, UserStudyState } from '../types';
import { SUBJECT_MAP } from '../data/syllabus';
import { createInitialStudyState, mergeStudyStates } from './storage';

const GIST_FILENAME = 'bcb-2026-estudos-sync.json';
const GIST_DESCRIPTION = 'BCB 2026 Estudos — Sincronização Multiplataforma de Progresso (Privado)';

export const GITHUB_TOKEN_CREATE_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=BCB-2026-Estudos-Sync';

interface GitHubUserResponse {
  login: string;
  avatar_url: string;
  name: string | null;
}

interface GitHubGistItem {
  id: string;
  description: string | null;
  files: Record<string, { filename: string; content?: string; raw_url?: string }>;
}

function headers(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };
}

export async function connectGitHubAccount(token: string): Promise<GitHubAuthConfig> {
  const cleanToken = token.trim();
  if (!cleanToken) throw new Error('Informe um token do GitHub com permissão de Gist.');

  const userRes = await fetch('https://api.github.com/user', {
    headers: headers(cleanToken),
  });
  if (!userRes.ok) {
    if (userRes.status === 401) {
      throw new Error('Token inválido ou expirado. Gere um novo token com escopo "gist" no GitHub.');
    }
    throw new Error(`Erro ao autenticar no GitHub (HTTP ${userRes.status}).`);
  }
  const user = (await userRes.json()) as GitHubUserResponse;

  // Procurar Gist de sincronização já existente na conta do usuário
  let foundGistId: string | null = null;
  const gistsRes = await fetch('https://api.github.com/gists?per_page=100', {
    headers: headers(cleanToken),
  });
  if (gistsRes.ok) {
    const gists = (await gistsRes.json()) as GitHubGistItem[];
    const match = gists.find((g) => g.files && Boolean(g.files[GIST_FILENAME]));
    if (match) foundGistId = match.id;
  }

  return {
    token: cleanToken,
    username: user.login,
    avatarUrl: user.avatar_url,
    name: user.name || user.login,
    gistId: foundGistId,
    lastSyncedAt: null,
  };
}

export async function syncWithGitHub(
  auth: GitHubAuthConfig,
  localState: UserStudyState
): Promise<{ mergedState: UserStudyState; updatedAuth: GitHubAuthConfig }> {
  let gistId = auth.gistId;
  let remoteState: UserStudyState | null = null;

  // Se ainda não temos gistId salvo localmente, tentar localizar na conta
  if (!gistId) {
    const listRes = await fetch('https://api.github.com/gists?per_page=100', {
      headers: headers(auth.token),
    });
    if (listRes.ok) {
      const gists = (await listRes.json()) as GitHubGistItem[];
      const match = gists.find((g) => g.files && Boolean(g.files[GIST_FILENAME]));
      if (match) gistId = match.id;
    }
  }

  // Baixar estado remoto se o Gist existir
  if (gistId) {
    const getRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      headers: headers(auth.token),
    });
    if (getRes.ok) {
      const gist = (await getRes.json()) as GitHubGistItem;
      const file = gist.files?.[GIST_FILENAME];
      if (file?.content) {
        try {
          const parsed = JSON.parse(file.content) as Partial<UserStudyState>;
          remoteState = { ...createInitialStudyState(), ...parsed };
        } catch {
          remoteState = null;
        }
      }
    } else if (getRes.status === 404) {
      gistId = null;
    } else if (getRes.status === 401 || getRes.status === 403) {
      throw new Error('Sem permissão no GitHub Gist. Verifique se o token possui o escopo "gist".');
    }
  }

  const mergedState = remoteState ? mergeStudyStates(localState, remoteState) : { ...localState, updatedAt: Date.now() };
  const payload = JSON.stringify(mergedState);

  if (gistId) {
    const patchRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: headers(auth.token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        files: {
          [GIST_FILENAME]: { content: payload },
        },
      }),
    });
    if (!patchRes.ok) {
      throw new Error(`Falha ao enviar dados para o GitHub Gist (HTTP ${patchRes.status}).`);
    }
  } else {
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: headers(auth.token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: { content: payload },
        },
      }),
    });
    if (!createRes.ok) {
      throw new Error(`Falha ao criar banco privado no GitHub Gist (HTTP ${createRes.status}). Verifique o escopo "gist".`);
    }
    const created = (await createRes.json()) as GitHubGistItem;
    gistId = created.id;
  }

  return {
    mergedState,
    updatedAuth: {
      ...auth,
      gistId,
      lastSyncedAt: Date.now(),
    },
  };
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '').slice(0, 11);
      return id.length === 11 ? id : null;
    }
    const v = u.searchParams.get('v');
    if (v && v.length >= 11) return v.slice(0, 11);
    const embedMatch = /\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/.exec(u.pathname);
    if (embedMatch) return embedMatch[2];
  } catch {
    return null;
  }
  return null;
}

export function parseImportedQuestions(rawText: string): Question[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  // 1) JSON array
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    return arr
      .map((item, idx): Question | null => {
        const subjectId: SubjectId = SUBJECT_MAP[item.subjectId as SubjectId] ? item.subjectId : 'portugues';
        const subj = SUBJECT_MAP[subjectId];
        const opts = Array.isArray(item.options) ? item.options.slice(0, 5) : [];
        if (!item.statement || opts.length < 2) return null;
        while (opts.length < 5) opts.push('Nenhuma das anteriores.');
        const correctIndex = Math.max(0, Math.min(4, Number(item.correctIndex ?? 0)));
        return {
          id: item.id || `IMP-${Date.now()}-${idx}`,
          subjectId,
          topicId: item.topicId || subj.topics[0].id,
          topicTitle: item.topicTitle || subj.topics[0].title,
          difficulty: item.difficulty === 'facil' || item.difficulty === 'dificil' ? item.difficulty : 'medio',
          source: 'importada',
          banca: item.banca || 'Importada pelo Usuário',
          statement: String(item.statement),
          options: opts as [string, string, string, string, string],
          correctIndex,
          explanation: String(item.explanation || 'Questão importada pelo usuário.'),
          lawRef: item.lawRef ? String(item.lawRef) : undefined,
        };
      })
      .filter((x): x is Question => x !== null);
  }

  // 2) CSV simples: subjectId;statement;A;B;C;D;E;correctLetter(A-E);explanation
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const results: Question[] = [];
  for (let i = 0; i < lines.length; i++) {
    const cols = lines[i].split(';').map((c) => c.trim());
    if (cols.length < 8) continue;
    if (i === 0 && cols[0].toLowerCase() === 'subjectid') continue;
    const subjectId: SubjectId = SUBJECT_MAP[cols[0] as SubjectId] ? (cols[0] as SubjectId) : 'portugues';
    const subj = SUBJECT_MAP[subjectId];
    const letter = cols[7].toUpperCase();
    const correctIndex = Math.max(0, ['A', 'B', 'C', 'D', 'E'].indexOf(letter));
    results.push({
      id: `IMP-${Date.now()}-${i}`,
      subjectId,
      topicId: subj.topics[0].id,
      topicTitle: subj.topics[0].title,
      difficulty: 'medio',
      source: 'importada',
      banca: 'Importada (CSV)',
      statement: cols[1],
      options: [cols[2], cols[3], cols[4], cols[5], cols[6]],
      correctIndex,
      explanation: cols[8] || 'Questão importada via CSV.',
    });
  }
  return results;
}
