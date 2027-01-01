import React, { useEffect, useState } from 'react';
import {
  isQuestionBankReadyForContest,
  loadQuestionBankForContest,
} from '../data/questionEngine';

/**
 * Aguarda o banco de questões do concurso ativo (dynamic import por grupo,
 * ver questionBankGroups.ts). Retorna true quando a API síncrona do
 * questionEngine já enxerga o banco completo do concurso; se a rede falhar,
 * retorna true mesmo assim após registrar o erro — a tela abre com o que
 * houver (questões próprias/geradas) em vez de travar num skeleton eterno,
 * e o botão "Baixar para offline" do painel é o caminho para garantir o
 * acervo no aparelho.
 */
export function useQuestionBank(contestId?: string): boolean {
  const [ready, setReady] = useState(() => isQuestionBankReadyForContest(contestId));

  useEffect(() => {
    if (isQuestionBankReadyForContest(contestId)) {
      setReady(true);
      return;
    }
    setReady(false);
    let cancelled = false;
    loadQuestionBankForContest(contestId)
      .catch((error) => {
        console.warn('Falha ao baixar o banco de questões do concurso:', error);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [contestId]);

  return ready;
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
