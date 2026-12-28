import { CloudBackendConfig, Question, SubjectId, SyncBackendMode, UserStudyState } from '../types';
import { SUBJECT_MAP } from '../data/syllabus';
import { createInitialStudyState, mergeStudyStates } from './storage';

const GIST_FILENAME = 'bcb-2026-estudos-sync.json';
const REPO_DATA_PATH = 'bcb-2026-estudos-sync.json';
const GIST_DESCRIPTION = 'BCB 2026 Estudos — Banco Privado de Progresso e Telemetria (Multiplataforma)';

export const GITHUB_GIST_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=BCB-2026-Estudos-Gist-Sync';

export const GITHUB_REPO_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=repo&description=BCB-2026-Estudos-Repo-DB';

interface GitHubUserResponse {
  login: string;
  avatar_url: string;
  name: string | null;
}

interface GitHubGistItem {
  id: string;
  description: string | null;
  files: Record<string, { filename: string; content?: string }>;
}

function ghHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token.trim()}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function fromBase64Utf8(b64: string): string {
  const clean = b64.replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export async function connectCloudBackend(params: {
  mode: SyncBackendMode;
  token: string;
  repoFullName?: string;
  apiBaseUrl?: string;
}): Promise<CloudBackendConfig> {
  const token = params.token.trim();

  if (params.mode === 'custom_api') {
    const base = (params.apiBaseUrl || '').trim().replace(/\/$/, '');
    if (!base) throw new Error('Informe a URL do seu servidor backend (ex.: https://meu-backend.onrender.com).');
    const healthRes = await fetch(`${base}/api/health`, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!healthRes.ok) {
      throw new Error(`Servidor backend não respondeu em ${base}/api/health (HTTP ${healthRes.status}).`);
    }
    return {
      mode: 'custom_api',
      token: token || 'public-session',
      username: 'API Própria',
      avatarUrl: '',
      name: base,
      gistId: null,
      apiBaseUrl: base,
      lastSyncedAt: null,
      pendingChanges: 0,
    };
  }

  if (!token) throw new Error('Informe um token válido do GitHub.');

  const userRes = await fetch('https://api.github.com/user', {
    headers: ghHeaders(token),
  });
  if (!userRes.ok) {
    if (userRes.status === 401) {
      throw new Error('Token do GitHub inválido ou expirado. Gere um novo token e tente novamente.');
    }
    throw new Error(`Erro ao autenticar no GitHub (HTTP ${userRes.status}).`);
  }
  const user = (await userRes.json()) as GitHubUserResponse;

  if (params.mode === 'github_repo') {
    const repo = (params.repoFullName || '').trim() || `${user.login}/bcb-2026-dados`;
    const repoCheck = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: ghHeaders(token),
    });
    if (!repoCheck.ok) {
      throw new Error(
        `Repositório "${repo}" não encontrado ou sem permissão. Crie um repositório privado no GitHub com esse nome e use um token com escopo "repo".`
      );
    }
    return {
      mode: 'github_repo',
      token,
      username: user.login,
      avatarUrl: user.avatar_url,
      name: user.name || user.login,
      gistId: null,
      repoFullName: repo,
      lastSyncedAt: null,
      pendingChanges: 0,
    };
  }

  // Default: github_gist
  let foundGistId: string | null = null;
  const gistsRes = await fetch('https://api.github.com/gists?per_page=100', {
    headers: ghHeaders(token),
  });
  if (gistsRes.ok) {
    const gists = (await gistsRes.json()) as GitHubGistItem[];
    const match = gists.find((g) => g.files && Boolean(g.files[GIST_FILENAME]));
    if (match) foundGistId = match.id;
  }

  return {
    mode: 'github_gist',
    token,
    username: user.login,
    avatarUrl: user.avatar_url,
    name: user.name || user.login,
    gistId: foundGistId,
    lastSyncedAt: null,
    pendingChanges: 0,
  };
}

export async function syncWithCloudBackend(
  auth: CloudBackendConfig,
  localState: UserStudyState
): Promise<{ mergedState: UserStudyState; updatedAuth: CloudBackendConfig }> {
  // 1) Custom REST Backend (/backend/server.js)
  if (auth.mode === 'custom_api' && auth.apiBaseUrl) {
    const res = await fetch(`${auth.apiBaseUrl}/api/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}),
      },
      body: JSON.stringify({ state: localState }),
    });
    if (!res.ok) throw new Error(`Falha ao sincronizar com servidor backend (HTTP ${res.status}).`);
    const data = (await res.json()) as { state: UserStudyState };
    const mergedState = data?.state ? mergeStudyStates(localState, data.state) : localState;
    return {
      mergedState,
      updatedAuth: { ...auth, lastSyncedAt: Date.now(), pendingChanges: 0 },
    };
  }

  // 2) GitHub Private Repository as Versioned Cloud Database
  if (auth.mode === 'github_repo' && auth.repoFullName) {
    const contentsUrl = `https://api.github.com/repos/${auth.repoFullName}/contents/${REPO_DATA_PATH}`;
    let remoteState: UserStudyState | null = null;
    let fileSha: string | undefined;

    const getRes = await fetch(contentsUrl, { headers: ghHeaders(auth.token) });
    if (getRes.ok) {
      const json = (await getRes.json()) as { sha: string; content: string };
      fileSha = json.sha;
      try {
        const parsed = JSON.parse(fromBase64Utf8(json.content)) as Partial<UserStudyState>;
        remoteState = { ...createInitialStudyState(), ...parsed };
      } catch {
        remoteState = null;
      }
    } else if (getRes.status !== 404) {
      throw new Error(`Erro ao ler repositório de dados (HTTP ${getRes.status}).`);
    }

    const mergedState = remoteState
      ? mergeStudyStates(localState, remoteState)
      : { ...localState, updatedAt: Date.now() };

    const putRes = await fetch(contentsUrl, {
      method: 'PUT',
      headers: ghHeaders(auth.token),
      body: JSON.stringify({
        message: `sync: progresso BCB 2026 (${new Date().toISOString()})`,
        content: toBase64Utf8(JSON.stringify(mergedState)),
        ...(fileSha ? { sha: fileSha } : {}),
      }),
    });
    if (!putRes.ok) {
      throw new Error(`Falha ao gravar no repositório GitHub (HTTP ${putRes.status}).`);
    }

    return {
      mergedState,
      updatedAuth: { ...auth, lastSyncedAt: Date.now(), pendingChanges: 0 },
    };
  }

  // 3) GitHub Private Gist (Default zero-cost cloud database)
  let gistId = auth.gistId;
  let remoteState: UserStudyState | null = null;

  if (!gistId) {
    const listRes = await fetch('https://api.github.com/gists?per_page=100', {
      headers: ghHeaders(auth.token),
    });
    if (listRes.ok) {
      const gists = (await listRes.json()) as GitHubGistItem[];
      const match = gists.find((g) => g.files && Boolean(g.files[GIST_FILENAME]));
      if (match) gistId = match.id;
    }
  }

  if (gistId) {
    const getRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      headers: ghHeaders(auth.token),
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

  const mergedState = remoteState
    ? mergeStudyStates(localState, remoteState)
    : { ...localState, updatedAt: Date.now() };
  const payload = JSON.stringify(mergedState);

  if (gistId) {
    const patchRes = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: ghHeaders(auth.token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        files: { [GIST_FILENAME]: { content: payload } },
      }),
    });
    if (!patchRes.ok) {
      throw new Error(`Falha ao salvar no GitHub Gist (HTTP ${patchRes.status}).`);
    }
  } else {
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: ghHeaders(auth.token),
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: { [GIST_FILENAME]: { content: payload } },
      }),
    });
    if (!createRes.ok) {
      throw new Error(`Falha ao criar banco privado no GitHub Gist (HTTP ${createRes.status}).`);
    }
    const created = (await createRes.json()) as GitHubGistItem;
    gistId = created.id;
  }

  return {
    mergedState,
    updatedAuth: { ...auth, gistId, lastSyncedAt: Date.now(), pendingChanges: 0 },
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
