import React from 'react';

/**
 * Error boundary por seção: um erro de renderização (ou chunk lazy que
 * falhou ao baixar) numa tela não derruba o app inteiro para a tela
 * branca — a navegação e as outras seções seguem vivas, e o aluno pode
 * tentar de novo ou recarregar. Trocar de seção/aba/concurso
 * (`resetKey`) limpa o erro automaticamente: voltar para a seção que
 * quebrou tenta renderizar do zero, sem ficar preso no fallback.
 * O visual normal não muda: sem erro, renderiza os filhos direto.
 */
interface SectionErrorBoundaryProps {
  /** Nome da seção p/ a mensagem ("Painel", "Questões"…). */
  label: string;
  /** Mudou = seção/aba/concurso novo: limpa um erro anterior. */
  resetKey?: string;
  children: React.ReactNode;
}

interface SectionErrorBoundaryState {
  error: Error | null;
  resetKey?: string;
}

export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  state: SectionErrorBoundaryState = { error: null, resetKey: this.props.resetKey };

  static getDerivedStateFromError(error: Error): Partial<SectionErrorBoundaryState> {
    return { error };
  }

  static getDerivedStateFromProps(
    props: SectionErrorBoundaryProps,
    state: SectionErrorBoundaryState
  ): Partial<SectionErrorBoundaryState> | null {
    if (props.resetKey !== state.resetKey) {
      return { error: null, resetKey: props.resetKey };
    }
    return null;
  }

  componentDidCatch(error: Error): void {
    // Diagnóstico no console; a mensagem ao aluno é a do fallback.
    console.error(`[SectionErrorBoundary] erro em ${this.props.label}:`, error);
  }

  private retry = (): void => {
    this.setState({ error: null });
  };

  render(): React.ReactNode {
    if (!this.state.error) return this.props.children;
    return (
      <div className="card" role="alert" style={{ padding: 28, textAlign: 'center' }}>
        <p style={{ margin: '0 0 8px', fontWeight: 600 }}>
          Algo quebrou ao abrir {this.props.label}.
        </p>
        <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>
          Seu progresso já salvo neste aparelho não foi apagado. Tente de novo — se
          continuar, recarregue a página (pode ser uma atualização do app ou a rede
          que falhou ao baixar esta parte).
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={this.retry}>
            Tentar de novo
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => window.location.reload()}
          >
            Recarregar a página
          </button>
        </div>
      </div>
    );
  }
}
