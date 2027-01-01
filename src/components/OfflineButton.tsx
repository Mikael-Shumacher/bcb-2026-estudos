import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Download, RefreshCw } from 'lucide-react';
import {
  downloadContestForOffline,
  formatOfflineSize,
  getOfflineStatus,
  type OfflineProgress,
  type OfflineStatus,
} from '../services/offlineCache';

/**
 * Botão "Baixar para offline" do painel: garante no Cache Storage o shell +
 * telas de Questões/Simulados + acervo do concurso ativo (ver
 * services/offlineCache.ts), com estado visível de download/atualização.
 */
export const OfflineButton: React.FC<{ contestId: string; contestName: string }> = ({
  contestId,
  contestName,
}) => {
  const [status, setStatus] = useState<OfflineStatus | null>(null);
  const [progress, setProgress] = useState<OfflineProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const shortName = contestName.split('—')[0].trim();

  useEffect(() => {
    let cancelled = false;
    setStatus(null);
    setError(null);
    getOfflineStatus(contestId)
      .then((next) => {
        if (!cancelled) setStatus(next);
      })
      .catch(() => {
        if (!cancelled) setStatus({ state: 'not-downloaded' });
      });
    return () => {
      cancelled = true;
    };
  }, [contestId]);

  const handleDownload = useCallback(async () => {
    setError(null);
    setProgress({ doneBytes: 0, totalBytes: status?.totalBytes ?? 0, doneFiles: 0, totalFiles: 0 });
    try {
      const next = await downloadContestForOffline(contestId, setProgress);
      setStatus(next);
    } catch (downloadError) {
      setError(
        downloadError instanceof Error
          ? downloadError.message
          : 'Não foi possível concluir o download. Verifique a conexão e tente de novo.'
      );
    } finally {
      setProgress(null);
    }
  }, [contestId, status?.totalBytes]);

  if (status?.state === 'unsupported') return null;

  const downloading = progress !== null;
  const percent =
    downloading && progress.totalBytes > 0
      ? Math.min(100, Math.round((progress.doneBytes / progress.totalBytes) * 100))
      : 0;
  const sizeLabel = formatOfflineSize(status?.totalBytes ?? status?.downloadedBytes);

  return (
    <section className="card u-stack-12" aria-label="Estudar offline">
      <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Download size={18} color="var(--brand)" /> Estudar offline — {shortName}
      </h2>
      <p className="u-p-90" role="status" aria-live="polite">
        {downloading
          ? `Baixando… ${percent}% (${progress.doneFiles}/${progress.totalFiles} arquivos)`
          : status === null
            ? 'Verificando o que já está salvo neste aparelho…'
            : status.state === 'downloaded'
              ? `Pronto para usar sem internet${sizeLabel ? ` (${sizeLabel} salvos)` : ''}. Questões e simulados deste concurso abrem offline.`
              : status.state === 'update-available'
                ? `Há uma versão nova do acervo${sizeLabel ? ` (${sizeLabel})` : ''}. Atualize para estudar offline com o conteúdo mais recente.`
                : `Baixe o acervo deste concurso${sizeLabel ? ` (${sizeLabel})` : ''} para treinar questões e simulados sem internet. Os outros concursos não entram no pacote.`}
      </p>
      {downloading && (
        <progress
          value={percent}
          max={100}
          aria-label={`Download offline: ${percent}%`}
          style={{ width: '100%' }}
        />
      )}
      {error && (
        <p className="u-p-90" role="alert">
          {error}
        </p>
      )}
      <div className="btn-row">
        {status?.state === 'downloaded' && !downloading ? (
          <button type="button" className="btn btn-outline" onClick={handleDownload}>
            <CheckCircle2 size={16} /> Baixado{sizeLabel ? ` • ${sizeLabel}` : ''} — verificar de novo
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownload}
            disabled={downloading || status === null}
            aria-busy={downloading}
          >
            {status?.state === 'update-available' ? <RefreshCw size={16} /> : <Download size={16} />}
            {downloading
              ? `Baixando ${percent}%…`
              : status?.state === 'update-available'
                ? 'Atualizar download offline'
                : `Baixar para offline${sizeLabel ? ` (${sizeLabel})` : ''}`}
          </button>
        )}
      </div>
    </section>
  );
};
