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
    req.onsuccess = () => {
      const db = req.result;
      // Outra aba pedindo upgrade de versão: fechar esta conexão em vez
      // de segurar o banco e travar o upgrade (onblocked) na outra aba.
      db.onversionchange = () => {
        try {
          db.close();
        } catch {
          // Conexão já fechada: nada a fazer.
        }
      };
      resolve(db);
    };
    req.onerror = () => reject(req.error ?? new Error('Erro ao abrir IndexedDB'));
    // Sem onblocked, outra aba segurando o banco travava a promise para sempre.
    req.onblocked = () => reject(new Error('IndexedDB bloqueado por outra aba'));
  });
}

export async function saveLocalPdf(file: File, contestId: string): Promise<StoredPdfMeta> {
  const db = await openDb();
  const id = `pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const rec: StoredPdfRecord = {
    id,
    name: typeof file?.name === 'string' && file.name ? file.name : 'documento.pdf',
    sizeBytes: typeof file?.size === 'number' && Number.isFinite(file.size) ? file.size : 0,
    contestId,
    addedAt: Date.now(),
    blob: file,
  };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PDFS, 'readwrite');
    tx.objectStore(STORE_PDFS).put(rec);
    tx.oncomplete = () => {
      db.close?.();
      resolve({ id: rec.id, name: rec.name, sizeBytes: rec.sizeBytes, contestId: rec.contestId, addedAt: rec.addedAt });
    };
    tx.onerror = () => {
      db.close?.();
      reject(pdfSaveError(tx.error));
    };
    tx.onabort = () => {
      db.close?.();
      reject(pdfSaveError(tx.error));
    };
  });
}

/** Quota estourada vira orientação acionável, não o DOMException cru. */
function pdfSaveError(error: unknown): Error {
  const name = error instanceof Error ? error.name : '';
  if (name === 'QuotaExceededError' || /quota/i.test(String(error))) {
    return new Error(
      'Sem espaço de armazenamento neste aparelho para salvar o PDF. Apague PDFs offline antigos ou libere espaço e tente de novo.'
    );
  }
  return error instanceof Error ? error : new Error('Não foi possível salvar o PDF offline.');
}

export async function listLocalPdfs(): Promise<StoredPdfMeta[]> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PDFS, 'readonly');
      // Cursor em vez de getAll: não materializa todos os blobs só p/ listar.
      const metas: StoredPdfMeta[] = [];
      const req = tx.objectStore(STORE_PDFS).openCursor();
      req.onsuccess = () => {
        try {
          const cursor = req.result;
          if (!cursor) {
            db.close?.();
            resolve(metas.sort((a, b) => b.addedAt - a.addedAt));
            return;
          }
          // Registro corrompido (null/campo com tipo errado) é pulado:
          // desestruturar direto lançava dentro do handler e a promise
          // nunca resolvia, travando a tela de PDFs offline.
          const value = cursor.value as Partial<StoredPdfRecord> | null;
          if (value && typeof value.id === 'string' && value.id) {
            metas.push({
              id: value.id,
              name: typeof value.name === 'string' && value.name ? value.name : 'documento.pdf',
              sizeBytes:
                typeof value.sizeBytes === 'number' && Number.isFinite(value.sizeBytes)
                  ? value.sizeBytes
                  : 0,
              contestId: typeof value.contestId === 'string' ? value.contestId : '',
              addedAt:
                typeof value.addedAt === 'number' && Number.isFinite(value.addedAt)
                  ? value.addedAt
                  : 0,
            });
          }
          cursor.continue();
        } catch (error) {
          db.close?.();
          reject(error);
        }
      };
      req.onerror = () => {
        db.close?.();
        reject(req.error);
      };
      tx.onabort = () => {
        db.close?.();
        reject(tx.error ?? new Error('Transação abortada'));
      };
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
        db.close?.();
        const rec = req.result as StoredPdfRecord | undefined;
        // Blob corrompido (não é Blob) fazia createObjectURL lançar
        // dentro do handler e a promise nunca resolvia.
        if (!rec?.blob || typeof Blob === 'undefined' || !(rec.blob instanceof Blob)) {
          resolve(null);
          return;
        }
        try {
          resolve(URL.createObjectURL(rec.blob));
        } catch {
          resolve(null);
        }
      };
      req.onerror = () => {
        db.close?.();
        resolve(null);
      };
      tx.onabort = () => {
        db.close?.();
        resolve(null);
      };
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
      tx.oncomplete = () => {
        db.close?.();
        resolve();
      };
      tx.onerror = () => {
        db.close?.();
        resolve();
      };
      tx.onabort = () => {
        db.close?.();
        resolve();
      };
    });
  } catch {
    // ignore
  }
}

