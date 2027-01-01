import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, RefreshCw } from 'lucide-react';
import {
  downloadContestForOffline,
  formatOfflineSize,
  getOfflineStatus,
  setOfflinePackagePreference,
  type OfflinePackageKind,
  type OfflineProgress,
  type OfflineStatus,
} from '../services/offlineCache';

/**
 * Botão "Baixar para offline" do painel, com escolha de pacote:
 * Essencial (painel, questões, simulados e revisão do concurso ativo) ou
 * Completo (+ biblioteca de estudos, vídeos, redação e busca rápida).
 * Tamanhos reais por concurso vêm do manifesto do build
 * (services/offlineCache.ts); a escolha fica lembrada no aparelho.
 */

const KIND_LABEL: Record<OfflinePackageKind, string> = {
  essencial: 'Essencial',
  completo: 'Completo',
};

const KIND_DESCRIPTION: Record<OfflinePackageKind, string> = {
  essencial: 'Painel, questões, simulados e revisão',
  completo: 'Tudo do Essencial + biblioteca de estudos, vídeos, redação e busca rápida',
};

export const OfflineButton: React.FC<{ contestId: string; contestName: string }> = ({
  contestId,
  contestName,
}) => {
  const [status, setStatus] = useState<OfflineStatus | null>(null);
  const [kind, setKind] = useState<OfflinePackageKind>('completo');
  const [progress, setProgress] = useState<OfflineProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const shortName = contestName.split('—')[0].trim();
  // Token de requisição: trocar de concurso/pacote com uma consulta ou
  // download em voo não pode deixar a resposta antiga sobrescrever o
  // status do concurso novo.
  const requestRef = useRef(0);

  useEffect(() => {
    requestRef.current += 1;
    let cancelled = false;
    setStatus(null);
    setError(null);
    setProgress(null);
    getOfflineStatus(contestId)
      .then((next) => {
        if (cancelled) return;
        setStatus(next);
        setKind(next.kind);
      })
      .catch(() => {
        if (!cancelled) setStatus({ state: 'not-downloaded', kind: 'completo' });
      });
    return () => {
      cancelled = true;
    };
  }, [contestId]);

  const handleSelectKind = useCallback(
    (nextKind: OfflinePackageKind) => {
      if (nextKind === kind || progress !== null) return;
      setKind(nextKind);
      setError(null);
      setOfflinePackagePreference(nextKind);
      const request = ++requestRef.current;
      // Mantém o status anterior visível enquanto confere o novo pacote
      // (tamanhos já conhecidos; muda só baixado/atualização/troca).
      getOfflineStatus(contestId, nextKind)
        .then((next) => {
          if (requestRef.current === request) setStatus(next);
        })
        .catch(() => undefined);
    },
    [contestId, kind, progress]
  );

  const handleDownload = useCallback(async () => {
    const request = ++requestRef.current;
    setError(null);
    setProgress({
      doneBytes: 0,
      totalBytes: status?.sizes?.[kind] ?? status?.totalBytes ?? 0,
      doneFiles: 0,
      totalFiles: 0,
    });
    try {
      const next = await downloadContestForOffline(contestId, kind, (nextProgress) => {
        if (requestRef.current === request) setProgress(nextProgress);
      });
      if (requestRef.current === request) setStatus(next);
    } catch (downloadError) {
      if (requestRef.current === request) {
        setError(
          downloadError instanceof Error
            ? downloadError.message
            : 'Não foi possível concluir o download. Verifique a conexão e tente de novo.'
        );
      }
    } finally {
      if (requestRef.current === request) setProgress(null);
    }
  }, [contestId, kind, status?.sizes, status?.totalBytes]);

  if (status?.state === 'unsupported') {
    return (
      <section className="card u-stack-12" aria-label="Estudar offline">
        <p className="u-p-90" role="status">
          Este navegador não suporta baixar o pacote offline (sem service worker ou cache).
          O estudo online segue normal; para treinar sem internet, abra o app num navegador
          atual e instale-o na tela inicial.
        </p>
      </section>
    );
  }

  const downloading = progress !== null;
  const percent =
    downloading && progress.totalBytes > 0
      ? Math.min(100, Math.round((progress.doneBytes / progress.totalBytes) * 100))
      : 0;
  const sizeLabel = formatOfflineSize(status?.sizes?.[kind] ?? status?.totalBytes);
  const downloadedKind = status?.downloadedKind;
  const switching = Boolean(downloadedKind && downloadedKind !== kind);
  const downloadedSizeLabel = formatOfflineSize(status?.downloadedBytes);
  const freedLabel =
    switching && kind === 'essencial' && status?.sizes
      ? formatOfflineSize(status.sizes.completo - status.sizes.essencial)
      : '';

  const statusText = downloading
    ? `Baixando o pacote ${KIND_LABEL[kind]}… ${percent}% (${progress.doneFiles}/${progress.totalFiles} arquivos)`
    : status === null
      ? 'Verificando o que já está salvo neste aparelho…'
      : switching && downloadedKind
        ? `Você tem o pacote ${KIND_LABEL[downloadedKind]} baixado${downloadedSizeLabel ? ` (${downloadedSizeLabel})` : ''}. ` +
          (kind === 'essencial'
            ? `Trocar para o Essencial reaproveita o que já está salvo, atualiza só os arquivos fixos pequenos e libera${freedLabel ? ` cerca de ${freedLabel}` : ' espaço'} neste aparelho; biblioteca, vídeos, redação e busca rápida passam a precisar de internet.`
            : 'Trocar para o Completo baixa só a diferença (biblioteca, vídeos, redação e busca rápida).')
        : status.state === 'downloaded'
          ? `Pronto para usar sem internet — pacote ${KIND_LABEL[kind]}${sizeLabel ? ` (${sizeLabel} salvos)` : ''}. ${
              kind === 'essencial'
                ? 'Painel, questões, simulados e revisão deste concurso abrem offline.'
                : 'Questões, simulados, biblioteca, vídeos e redação deste concurso abrem offline.'
            }`
          : status.state === 'update-available'
            ? `Há uma versão nova do pacote ${KIND_LABEL[kind]}${sizeLabel ? ` (${sizeLabel})` : ''}. Atualize para estudar offline com o conteúdo mais recente.`
            : `Baixe o pacote ${KIND_LABEL[kind]} deste concurso${sizeLabel ? ` (${sizeLabel})` : ''} para estudar sem internet. Os outros concursos não entram no pacote.`;

  return (
    <section className="card u-stack-12" aria-label="Estudar offline">
      <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Download size={18} color="var(--brand)" /> Pacote offline — {shortName}
      </h2>
      <div
        role="radiogroup"
        aria-label="Pacote offline"
        onKeyDown={(event) => {
          if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
          event.preventDefault();
          const next = kind === 'essencial' ? 'completo' : 'essencial';
          handleSelectKind(next);
          const group = event.currentTarget;
          window.requestAnimationFrame(() => {
            group.querySelector<HTMLButtonElement>(`[data-kind="${next}"]`)?.focus();
          });
        }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 8,
        }}
      >
        {(['essencial', 'completo'] as const).map((option) => {
          const optionSize = formatOfflineSize(status?.sizes?.[option]);
          const selected = kind === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              data-kind={option}
              aria-checked={selected}
              className={selected ? 'btn btn-primary' : 'btn btn-outline'}
              onClick={() => handleSelectKind(option)}
              disabled={downloading || status === null}
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                gap: 2,
                padding: '10px 12px',
                height: 'auto',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                {KIND_LABEL[option]}
                {optionSize ? ` • ${optionSize}` : ''}
                {downloadedKind === option && (<><CheckCircle2 size={15} aria-hidden="true" /><span className="sr-only">(baixado)</span></>)}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 400, lineHeight: 1.35 }}>
                {KIND_DESCRIPTION[option]}
              </span>
            </button>
          );
        })}
      </div>
      <p className="u-p-90" role="status" aria-live="polite">
        {statusText}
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
        <p className="u-p-90 u-ink-danger" role="alert">
          {error}
        </p>
      )}
      <div className="btn-row">
        {status?.state === 'downloaded' && !switching && !downloading ? (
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
            {status?.state === 'update-available' && !switching ? (
              <RefreshCw size={16} />
            ) : (
              <Download size={16} />
            )}
            {downloading
              ? `Baixando ${percent}%…`
              : switching
                ? `Trocar para o pacote ${KIND_LABEL[kind]}${sizeLabel ? ` (${sizeLabel})` : ''}`
                : status?.state === 'update-available'
                  ? `Atualizar pacote ${KIND_LABEL[kind]}`
                  : `Baixar pacote ${KIND_LABEL[kind]}${sizeLabel ? ` (${sizeLabel})` : ''}`}
          </button>
        )}
      </div>
    </section>
  );
};
