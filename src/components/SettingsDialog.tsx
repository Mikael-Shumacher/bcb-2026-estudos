import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  RefreshCw,
  Settings,
  Sliders,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { AppSettings, UserStudyState } from '../types';
import { DEFAULT_SETTINGS } from '../services/storage';
import { downloadFile } from '../services/shared';
import { useModalDialog } from './useModalDialog';

/** Valor final de um campo numérico das configurações, ou null p/ manter o
 *  atual (campo limpo/inválido). Antes cada tecla gravava com
 *  Math.max(min, Number(v) || padrão): limpar o campo saltava p/ o padrão
 *  e digitar 30 virava 5 -> 50. */
export function parseSettingsNumber(
  draft: string,
  min: number,
  max: number,
  step = 1
): number | null {
  const parsed = Number(draft.replace(',', '.'));
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  const clamped = Math.max(min, Math.min(max, parsed));
  return step >= 1 ? Math.round(clamped) : Math.round(clamped / step) * step;
}

/** Input numérico com rascunho local: confirma no blur/Enter (mesmo padrão
 *  do GoalInput do Dashboard). */
const SettingsNumberInput: React.FC<{
  id: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onCommit: (value: number) => void;
  onNotice?: (message: string) => void;
}> = ({ id, value, min, max, step = 1, onCommit, onNotice }) => {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const parsed = parseSettingsNumber(draft, min, max, step);
    const raw = Number(draft.replace(',', '.'));
    setDraft(null);
    // Fora da faixa o valor era cortado em silêncio (1000 virava 300).
    if (parsed !== null && Number.isFinite(raw) && (raw < min || raw > max)) {
      onNotice?.(
        `Valor ajustado para ${String(parsed).replace('.', ',')} (faixa permitida: ${min}–${max}).`
      );
    }
    if (parsed !== null && parsed !== value) onCommit(parsed);
  };
  return (
    <input
      id={id}
      type="number"
      min={min}
      max={max}
      step={step}
      inputMode={step >= 1 ? 'numeric' : 'decimal'}
      enterKeyHint="done"
      className="input tabular"
      value={draft ?? value}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur();
      }}
    />
  );
};

/**
 * Linhas do aviso de "Substituir tudo" (QA3): a substituição troca o estado
 * inteiro pelo backup, então tudo que só existe neste aparelho some.
 * Antes o arquivo era aplicado direto, sem confirmação.
 */
export function describeReplaceImport(state: UserStudyState): string[] {
  const count = (value: unknown): number =>
    Array.isArray(value)
      ? value.length
      : value && typeof value === 'object'
        ? Object.keys(value).length
        : 0;
  const lines = [
    `${count(state.answers)} questões respondidas e seu histórico de acertos/erros`,
    `${count(state.simulados)} simulados realizados`,
    `${count(state.customQuestions)} questões próprias/importadas`,
    `${count(state.customFlashcards)} flashcards próprios e o progresso de revisão`,
    `${count(state.contests)} concursos cadastrados (incl. os criados por você)`,
    `${count(state.essays)} redações e ${count(state.kanbanTasks)} tarefas do plano`,
  ];
  lines.push(
    'favoritos, anotações, vídeos assistidos, artigos lidos, metas e configurações que não estiverem no backup'
  );
  return lines;
}

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  state: UserStudyState;
  theme: 'system' | 'light' | 'dark';
  onChangeTheme: (t: 'system' | 'light' | 'dark') => void;
  onUpdateSettings: (patch: Partial<AppSettings>, goals?: { dailyGoalQuestions?: number; dailyGoalMinutes?: number }) => void;
  onImportState: (incoming: UserStudyState, mode: 'merge' | 'replace') => void;
  onResetState: () => void;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  open,
  onClose,
  state,
  theme,
  onChangeTheme,
  onUpdateSettings,
  onImportState,
  onResetState,
}) => {
  const settings: AppSettings = { ...DEFAULT_SETTINGS, ...(state.settings || {}) };
  const dialogRef = useModalDialog(open);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [feedback, setFeedback] = useState<{ text: string; kind: 'success' | 'error' } | null>(null);
  const showFeedback = (text: string, kind: 'success' | 'error' = 'success') =>
    setFeedback({ text, kind });
  const [confirmReset, setConfirmReset] = useState(false);
  // Backup em modo "substituir" aguardando confirmação explícita.
  const [pendingReplace, setPendingReplace] = useState<{
    candidate: UserStudyState;
    fileName: string;
  } | null>(null);

  // O diálogo fica montado fechado: sem limpar, reabrir mostrava o feedback
  // antigo e o reset já armado da vez anterior.
  useEffect(() => {
    if (!open) {
      setFeedback(null);
      setConfirmReset(false);
      setPendingReplace(null);
    }
  }, [open]);

  const totalAnswers = Object.keys(state.answers || {}).length;
  const totalSimulados = (state.simulados || []).length;
  const totalCustomQ = (state.customQuestions || []).length;
  const totalVadeRead = (state.readVadeArticles || []).length;

  const handleExportFull = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'concursos-estudos-pwa',
      schemaVersion: state.version,
      state,
    };
    downloadFile(`concursos-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
    showFeedback('Backup completo exportado em .json com sucesso!');
  };

  const handleExportQuestionsOnly = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: (state.customQuestions || []).length,
      questions: state.customQuestions || [],
    };
    downloadFile(`questoes-personalizadas-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
    showFeedback(
      payload.count === 1
        ? '1 questão própria/importada exportada!'
        : `${payload.count} questões próprias/importadas exportadas!`
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const candidate: UserStudyState | null = parsed?.state?.answers
          ? (parsed.state as UserStudyState)
          : parsed?.answers
            ? (parsed as UserStudyState)
            : null;
        if (!candidate || typeof candidate !== 'object' || !candidate.answers) {
          showFeedback('Arquivo inválido: o JSON não contém um backup válido do aplicativo.', 'error');
          return;
        }
        if (importMode === 'replace') {
          // Não aplica ainda: mostra o que será apagado e espera o "sim".
          setPendingReplace({ candidate, fileName: file.name });
          return;
        }
        onImportState(candidate, importMode);
        showFeedback('Dados mesclados com seu progresso atual sem perder registros!');
      } catch {
        showFeedback('Erro ao ler o JSON. Verifique se o arquivo não está corrompido.', 'error');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-dialog-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-head">
        <div className="u-row-10">
          <Settings size={20} className="u-ink-brand" aria-hidden="true" />
          <div>
            <h1 id="settings-dialog-title" className="u-h-105">Configurações do Aplicativo &amp; Dados</h1>
            <p className="muted u-p-78">
              Personalize leitura, áudio, questões, metas e exporte/importe seu progresso
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar configurações">
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">

        {feedback && (
          <div
            className={`settings-feedback${feedback.kind === 'error' ? ' is-error' : ''}`}
            
            role={feedback.kind === 'error' ? 'alert' : 'status'}
          >
            {feedback.kind === 'error' ? (
              <AlertCircle size={16} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={16} aria-hidden="true" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Aparência e Acessibilidade */}
        <section className="card settings-section">
          <h3 className="settings-h3">
            <Sliders size={16} aria-hidden="true" /> Aparência, Leitura &amp; Performance
          </h3>
          <div className="grid-2 u-gap-12">
            <div>
              <label className="field-label" htmlFor="settings-theme">Tema visual</label>
              <select
                id="settings-theme"
                className="select"
                value={theme}
                onChange={(e) => onChangeTheme(e.target.value as 'system' | 'light' | 'dark')}
              >
                <option value="system">Automático (Sistema)</option>
                <option value="light">Claro (Dia)</option>
                <option value="dark">Escuro (Noite / Foco)</option>
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="settings-font-size">Tamanho da fonte (Leitura / Vade Mecum)</label>
              <select
                id="settings-font-size"
                className="select"
                value={settings.fontSize}
                onChange={(e) => onUpdateSettings({ fontSize: e.target.value as AppSettings['fontSize'] })}
              >
                <option value="sm">Compacta (90%)</option>
                <option value="md">Padrão (100%)</option>
                <option value="lg">Grande (112% — Ideal p/ leis)</option>
                <option value="xl">Extra Grande (125%)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Questões, Vade Mecum e Áudio */}
        <section className="card settings-section">
          <h3 className="settings-h3">
            <Volume2 size={16} aria-hidden="true" /> Questões, Vade Mecum &amp; Áudio-Aula
          </h3>
          <div className="u-stack-10">
            <label className="check-row-88">
              <input
                type="checkbox"
                checked={settings.onlyRealAndLawQuestions}
                onChange={(e) => onUpdateSettings({ onlyRealAndLawQuestions: e.target.checked })}
              />
              <span>
                <strong>Somente Provas Reais + Lei Seca (Vade Mecum) + API/Importadas</strong> — ocultar questões geradas automaticamente no treino
              </span>
            </label>
            <label className="check-row-88">
              <input
                type="checkbox"
                checked={settings.autoShowExplanation}
                onChange={(e) => onUpdateSettings({ autoShowExplanation: e.target.checked })}
              />
              <span>Exibir fundamentação e artigo de lei automaticamente após confirmar resposta</span>
            </label>
            <div className="grid-3 u-gap-10 u-mt-4">
              <div>
                <label className="field-label" htmlFor="settings-speech-rate">Velocidade Áudio-Aula</label>
                <select
                  id="settings-speech-rate"
                  className="select"
                  value={settings.speechRate}
                  onChange={(e) => onUpdateSettings({ speechRate: Number(e.target.value) })}
                >
                  <option value={0.75}>0,75x (Lento)</option>
                  <option value={1}>1,0x (Normal)</option>
                  <option value={1.25}>1,25x (Ágil)</option>
                  <option value={1.5}>1,5x (Rápido)</option>
                  <option value={1.75}>1,75x (Revisão)</option>
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="settings-goal-questions">Meta diária (Questões)</label>
                <SettingsNumberInput
                  id="settings-goal-questions"
                  value={state.dailyGoalQuestions}
                  min={5}
                  max={300}
                  onCommit={(v) => onUpdateSettings({}, { dailyGoalQuestions: v })}
                  onNotice={showFeedback}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="settings-goal-minutes">Meta diária (Minutos)</label>
                <SettingsNumberInput
                  id="settings-goal-minutes"
                  value={state.dailyGoalMinutes}
                  min={15}
                  max={600}
                  onCommit={(v) => onUpdateSettings({}, { dailyGoalMinutes: v })}
                  onNotice={showFeedback}
                />
              </div>
            </div>
            <div className="u-maxw-260">
              <label className="field-label" htmlFor="settings-sim-minutes">Tempo alvo por questão em simulados (min)</label>
              <SettingsNumberInput
                id="settings-sim-minutes"
                value={settings.simuladoMinutesPerQuestion}
                min={1}
                max={6}
                step={0.5}
                onCommit={(v) => onUpdateSettings({ simuladoMinutesPerQuestion: v })}
                onNotice={showFeedback}
              />
            </div>
          </div>
        </section>

        {/* Exportar e Importar Dados de Desenvolvimento / Backup */}
        <section className="card settings-section">
          <h3 className="settings-h3-tight">
            <FileJson size={16} aria-hidden="true" /> Exportar &amp; Importar Dados (Backup / Desenvolvimento)
          </h3>
          <p className="muted u-fs82-mb10 tabular">
            Resumo atual salvo offline: <strong>{totalAnswers}</strong>{' '}
            {totalAnswers === 1 ? 'questão respondida' : 'questões respondidas'} •{' '}
            <strong>{totalSimulados}</strong> {totalSimulados === 1 ? 'simulado' : 'simulados'} •{' '}
            <strong>{totalVadeRead}</strong> {totalVadeRead === 1 ? 'artigo lido' : 'artigos lidos'} •{' '}
            <strong>{totalCustomQ}</strong>{' '}
            {totalCustomQ === 1 ? 'questão importada/API' : 'questões importadas/API'}.
          </p>

          <div className="u-flex-wrap-8 u-mb-12">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleExportFull}>
              <Download size={14} aria-hidden="true" /> Exportar Tudo (.json)
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleExportQuestionsOnly}
              disabled={totalCustomQ === 0}
            >
              <Download size={14} aria-hidden="true" /> Exportar Só Questões Importadas ({totalCustomQ})
            </button>
          </div>

          <div className="settings-import-box"
          >
            <div className="u-row-8">
              <span className="u-fs83-600">Ao importar JSON:</span>
              <select
                aria-label="Modo de importação do backup"
                className="select settings-import-select"
                value={importMode}
                onChange={(e) => {
                  setImportMode(e.target.value as 'merge' | 'replace');
                  setPendingReplace(null);
                }}
              >
                <option value="merge">Mesclar com progresso atual</option>
                <option value="replace">Substituir tudo pelo backup</option>
              </select>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="file-input-hidden" aria-label="Selecionar arquivo de backup (.json)"
              onChange={handleFileChange}
            />
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} aria-hidden="true" /> Selecionar Backup (.json)
            </button>
          </div>

          {pendingReplace && (
            <div className="replace-confirm" role="alert">
              <strong>
                Substituir tudo pelo backup “{pendingReplace.fileName}”?
              </strong>
              <span>
                Isso apaga deste aparelho tudo que não estiver nesse arquivo, incluindo:
              </span>
              <ul>
                {describeReplaceImport(state).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <span>
                Não há desfazer. Se quiser guardar o progresso atual, cancele e exporte um
                backup antes.
              </span>
              <div className="u-row-8">
                <button
                  type="button"
                  className="btn btn-sm btn-danger-solid"
                  onClick={() => {
                    onImportState(pendingReplace.candidate, 'replace');
                    setPendingReplace(null);
                    showFeedback('Dados restaurados com sucesso (substituição completa)!');
                  }}
                >
                  Sim, substituir tudo
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setPendingReplace(null)}
                >
                  Cancelar e manter meus dados
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Zona de Reset */}
        <div className="u-between-8">
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm u-ink-danger"
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={14} aria-hidden="true" /> Zerar progresso local
            </button>
          ) : (
            <div className="u-row-8">
              <span className="u-danger-82-600" role="alert">Tem certeza? Isso apaga o progresso local.</span>
              <button
                type="button"
                className="btn btn-sm btn-danger-solid"
                onClick={() => {
                  onResetState();
                  setConfirmReset(false);
                  showFeedback('Progresso local restaurado ao estado inicial.');
                }}
              >
                <RefreshCw size={13} aria-hidden="true" /> Confirmar Reset
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                Cancelar
              </button>
            </div>
          )}
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Concluir
          </button>
        </div>
      </div>
    </dialog>
  );
};
