/**
 * BCB 2026 Estudos — Backend REST API (Node.js 22+, zero dependências externas)
 * Fornece sincronização multiplataforma com merge sem conflitos, telemetria e backup.
 *
 * Uso:
 *   API_TOKEN=minha-chave-secreta PORT=8787 node backend/server.js
 */
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const API_TOKEN = process.env.API_TOKEN || '';

await fs.mkdir(DATA_DIR, { recursive: true });

function hashUserKey(token) {
  return crypto.createHash('sha256').update(token || 'default-user').digest('hex').slice(0, 24);
}

function getUserFile(userKey) {
  return path.join(DATA_DIR, `study_${userKey}.json`);
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(body);
}

async function readBody(req, maxBytes = 5 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new Error('Payload excedeu limite de 5MB');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function mergeById(a = [], b = []) {
  const map = new Map();
  for (const x of a) if (x && x.id) map.set(x.id, x);
  for (const x of b) if (x && x.id) map.set(x.id, x);
  return Array.from(map.values());
}

function mergeStates(local, remote) {
  if (!remote) return local;
  if (!local) return remote;

  const answers = { ...(remote.answers || {}) };
  for (const [qid, rec] of Object.entries(local.answers || {})) {
    const ex = answers[qid];
    if (!ex || (rec.answeredAt || 0) >= (ex.answeredAt || 0)) {
      answers[qid] = rec;
    }
  }

  const topicProgress = { ...(remote.topicProgress || {}) };
  for (const [tid, tp] of Object.entries(local.topicProgress || {})) {
    const ex = topicProgress[tid];
    if (!ex || (tp.updatedAt || 0) >= (ex.updatedAt || 0)) {
      topicProgress[tid] = tp;
    }
  }

  const flashcardProgress = { ...(remote.flashcardProgress || {}) };
  for (const [cid, fp] of Object.entries(local.flashcardProgress || {})) {
    const ex = flashcardProgress[cid];
    if (!ex || (fp.lastReviewedAt || 0) >= (ex.lastReviewedAt || 0)) {
      flashcardProgress[cid] = fp;
    }
  }

  const dailyActivity = { ...(remote.dailyActivity || {}) };
  for (const [date, act] of Object.entries(local.dailyActivity || {})) {
    const ex = dailyActivity[date];
    dailyActivity[date] = ex
      ? {
          date,
          questionsAnswered: Math.max(ex.questionsAnswered || 0, act.questionsAnswered || 0),
          questionsCorrect: Math.max(ex.questionsCorrect || 0, act.questionsCorrect || 0),
          studyMinutes: Math.max(ex.studyMinutes || 0, act.studyMinutes || 0),
          flashcardsReviewed: Math.max(ex.flashcardsReviewed || 0, act.flashcardsReviewed || 0),
        }
      : act;
  }

  const devices = { ...(remote.devices || {}) };
  for (const [devId, info] of Object.entries(local.devices || {})) {
    const ex = devices[devId];
    if (!ex || (info.lastSeenAt || 0) >= (ex.lastSeenAt || 0)) {
      devices[devId] = info;
    }
  }

  return {
    ...remote,
    ...local,
    version: Math.max(local.version || 1, remote.version || 1, 3),
    updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0, Date.now()),
    answers,
    favorites: Array.from(new Set([...(remote.favorites || []), ...(local.favorites || [])])),
    readArticles: Array.from(new Set([...(remote.readArticles || []), ...(local.readArticles || [])])),
    readBooks: Array.from(new Set([...(remote.readBooks || []), ...(local.readBooks || [])])),
    watchedVideos: Array.from(new Set([...(remote.watchedVideos || []), ...(local.watchedVideos || [])])),
    videoNotes: { ...(remote.videoNotes || {}), ...(local.videoNotes || {}) },
    articleNotes: { ...(remote.articleNotes || {}), ...(local.articleNotes || {}) },
    topicProgress,
    flashcardProgress,
    simulados: mergeById(remote.simulados, local.simulados).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    essays: mergeById(remote.essays, local.essays).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)),
    customVideos: mergeById(remote.customVideos, local.customVideos),
    customQuestions: mergeById(remote.customQuestions, local.customQuestions),
    customFlashcards: mergeById(remote.customFlashcards, local.customFlashcards),
    studySessions: mergeById(remote.studySessions, local.studySessions).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    eventLog: mergeById(remote.eventLog, local.eventLog).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 300),
    devices,
    dailyActivity,
  };
}

function extractToken(req) {
  const auth = req.headers.authorization || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const token = extractToken(req);

  if (API_TOKEN && token !== API_TOKEN && url.pathname !== '/api/health') {
    sendJson(res, 401, { error: 'Token de autorização inválido.' });
    return;
  }

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      sendJson(res, 200, { ok: true, service: 'bcb-2026-estudos-backend', timestamp: Date.now() });
      return;
    }

    const userKey = hashUserKey(token);
    const filePath = getUserFile(userKey);

    if (req.method === 'GET' && url.pathname === '/api/analytics') {
      let saved = null;
      try {
        saved = JSON.parse(await fs.readFile(filePath, 'utf8'));
      } catch {
        saved = null;
      }
      const answers = Object.values(saved?.answers || {});
      sendJson(res, 200, {
        synced: Boolean(saved),
        updatedAt: saved?.updatedAt || null,
        totalAnswered: answers.length,
        totalCorrect: answers.filter((a) => a.isCorrect).length,
        simulados: (saved?.simulados || []).length,
        devices: Object.values(saved?.devices || {}),
      });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/sync') {
      const raw = await readBody(req);
      const parsed = JSON.parse(raw || '{}');
      if (!parsed || typeof parsed.state !== 'object') {
        sendJson(res, 400, { error: 'Campo "state" obrigatório.' });
        return;
      }

      let remote = null;
      try {
        remote = JSON.parse(await fs.readFile(filePath, 'utf8'));
      } catch {
        remote = null;
      }

      const merged = mergeStates(parsed.state, remote);
      const tmpPath = `${filePath}.tmp`;
      await fs.writeFile(tmpPath, JSON.stringify(merged), 'utf8');
      await fs.rename(tmpPath, filePath);

      sendJson(res, 200, { ok: true, state: merged, syncedAt: Date.now() });
      return;
    }

    sendJson(res, 404, { error: 'Rota não encontrada.' });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : 'Erro interno no servidor.' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`BCB 2026 Backend API rodando em http://localhost:${PORT}`);
});
