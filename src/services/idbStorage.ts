/**
 * Armazenamento Offline Robusto em IndexedDB (sem custo e sem limite de 5 MB do localStorage).
 * Armazena PDFs de editais/apostilas enviados pelo usuário e backup automático do UserStudyState.
 */

const DB_NAME = 'concursos-ma-offline-db';
const DB_VERSION = 1;
const STORE_PDFS = 'offline_pdfs';
const STORE_STATE = 'study_state_backup';

export interface StoredPdfMeta {
  id: string;
  name: string;
  sizeBytes: number;
  contestId: string;
  addedAt: number;
}

interface StoredPdfRecord extends StoredPdfMeta {
  blob: Blob;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB indisponível neste navegador'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PDFS)) {
        db.createObjectStore(STORE_PDFS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_STATE)) {
        db.createObjectStore(STORE_STATE, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Erro ao abrir IndexedDB'));
  });
}

export async function saveLocalPdf(file: File, contestId: string): Promise<StoredPdfMeta> {
  const db = await openDb();
  const id = `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const rec: StoredPdfRecord = {
    id,
    name: file.name,
    sizeBytes: file.size,
    contestId,
    addedAt: Date.now(),
    blob: file,
  };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PDFS, 'readwrite');
    tx.objectStore(STORE_PDFS).put(rec);
    tx.oncomplete = () =>
      resolve({ id: rec.id, name: rec.name, sizeBytes: rec.sizeBytes, contestId: rec.contestId, addedAt: rec.addedAt });
    tx.onerror = () => reject(tx.error);
  });
}

export async function listLocalPdfs(): Promise<StoredPdfMeta[]> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PDFS, 'readonly');
      const req = tx.objectStore(STORE_PDFS).getAll();
      req.onsuccess = () => {
        const rows = (req.result as StoredPdfRecord[]) || [];
        resolve(
          rows
            .map(({ id, name, sizeBytes, contestId, addedAt }) => ({ id, name, sizeBytes, contestId, addedAt }))
            .sort((a, b) => b.addedAt - a.addedAt)
        );
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function getLocalPdfUrl(id: string): Promise<string | null> {
  try {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_PDFS, 'readonly');
      const req = tx.objectStore(STORE_PDFS).get(id);
      req.onsuccess = () => {
        const rec = req.result as StoredPdfRecord | undefined;
        if (!rec?.blob) resolve(null);
        else resolve(URL.createObjectURL(rec.blob));
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deleteLocalPdf(id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_PDFS, 'readwrite');
      tx.objectStore(STORE_PDFS).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

export async function backupStateToIdb(json: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_STATE, 'readwrite');
    tx.objectStore(STORE_STATE).put({ key: 'primary', json, updatedAt: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Falha ao salvar backup no IndexedDB'));
    tx.onabort = () => reject(tx.error ?? new Error('Backup no IndexedDB abortado'));
  });
}
