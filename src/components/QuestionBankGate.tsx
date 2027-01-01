import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  isQuestionBankReadyForContest,
  loadQuestionBankForContest,
} from '../data/questionEngine';

/**
 * Aguarda o banco de questões do concurso ativo (dynamic import por grupo,
 * ver questionBankGroups.ts).
 *
 * QA3 (offline honesto): falha de download NÃO é mais tratada como "pronto"
 * em silêncio — antes o catch só logava e o finally liberava a tela, que
 * abria vazia culpando os filtros. Agora o estado distingue
 * loading/ready/error e oferece retry (manual e ao voltar a conexão);
 * a tela decide o que mostrar (banner de erro + o que já houver local,
 * ex.: questões próprias, em vez de skeleton eterno ou vazio mentiroso).
 */
export type QuestionBankStatus = 'loading' | 'ready' | 'error';

/** Uma tentativa de carga: sucesso -> 'ready', falha -> 'error' (sem lançar). */
export async function attemptQuestionBankLoad(
  load: () => Promise<void>
): Promise<'ready' | 'error'> {
  try {
    await load();
    return 'ready';
  } catch (error) {
    console.warn('Falha ao baixar o banco de questões do concurso:', error);
    return 'error';
  }
}

export interface QuestionBankState {
  status: QuestionBankStatus;
  /** true enquanto um retry (após erro) está em andamento. */
  retrying: boolean;
  retry: () => void;
}

export function useQuestionBankState(contestId?: string): QuestionBankState {
  const [status, setStatus] = useState<QuestionBankStatus>(() =>
    isQuestionBankReadyForContest(contestId) ? 'ready' : 'loading'
  );
  const [retrying, setRetrying] = useState(false);
  const contestRef = useRef(contestId);
  contestRef.current = contestId;
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const load = useCallback(async (isRetry: boolean) => {
    const target = contestRef.current;
    if (isQuestionBankReadyForContest(target)) {
      if (aliveRef.current) {
        setStatus('ready');
        setRetrying(false);
      }
      return;
    }
    if (isRetry) setRetrying(true);
    const result = await attemptQuestionBankLoad(() =>
      loadQuestionBankForContest(target)
    );
    // Troca de concurso no meio da carga: o resultado é do concurso antigo.
    if (!aliveRef.current || contestRef.current !== target) return;
    setRetrying(false);
    setStatus(result);
  }, []);

  useEffect(() => {
    if (isQuestionBankReadyForContest(contestId)) {
      setStatus('ready');
      return;
    }
    setStatus('loading');
    void load(false);
  }, [contestId, load]);

  const retry = useCallback(() => {
    void load(true);
  }, [load]);

  // Voltou a conexão com o banco em erro: tenta de novo sozinho.
  useEffect(() => {
    if (status !== 'error') return;
    const onOnline = () => retry();
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [status, retry]);

  return { status, retrying, retry };
}

/**
 * Compatível com as telas que só precisam saber "já pode abrir"
 * (Revisão/Simulados): ready ou error liberam a tela como antes.
 * Quem precisa distinguir erro de vazio usa useQuestionBankState.
 */
export function useQuestionBank(contestId?: string): boolean {
  const { status } = useQuestionBankState(contestId);
  return status !== 'loading';
}

/** Skeleton exibido enquanto os chunks do concurso baixam. */
export const QuestionBankLoading: React.FC<{ contestName?: string }> = ({ contestName }) => (
  <div className="view-stack" role="status" aria-live="polite" aria-busy="true" aria-label="Carregando questões">
    <section className="card u-stack-12">
      <h2 className="section-h2">
        Carregando questões{contestName ? ` de ${contestName.split('—')[0].trim()}` : ''}…
      </h2>
      <p className="u-p-90">
        Baixando só o acervo deste concurso (os demais ficam para quando você trocar). Depois do
        primeiro download, ele fica em cache no aparelho.
      </p>
      <div className="boot-spinner" aria-hidden="true" style={{ margin: '8px auto' }} />
    </section>
  </div>
);

/**
 * Aviso honesto quando o banco não baixou (offline sem cache, rede caiu):
 * o problema é a carga, não os filtros. O que já está no aparelho
 * (questões próprias/importadas) continua acessível abaixo do aviso.
 */
export const QuestionBankErrorBanner: React.FC<{
  contestName?: string;
  retrying: boolean;
  onRetry: () => void;
}> = ({ contestName, retrying, onRetry }) => (
  <div className="error-banner bank-error-banner" role="alert">
    <span>
      <strong>Não foi possível baixar o banco de questões</strong>
      {contestName ? ` de ${contestName.split('—')[0].trim()}` : ''}. Você pode estar offline
      sem esse acervo em cache — os filtros não são o problema. Questões próprias/importadas já
      salvas no aparelho continuam abaixo; baixe o pacote offline no painel para garantir o
      acervo sem internet.
    </span>
    <button
      type="button"
      className="btn btn-sm"
      onClick={onRetry}
      disabled={retrying}
      aria-busy={retrying}
    >
      {retrying ? 'Tentando…' : 'Tentar de novo'}
    </button>
  </div>
);
