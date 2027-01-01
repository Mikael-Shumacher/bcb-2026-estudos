import React, { useRef, useState } from 'react';
import {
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
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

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
    setFeedback('Backup completo exportado em .json com sucesso!');
  };

  const handleExportQuestionsOnly = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: (state.customQuestions || []).length,
      questions: state.customQuestions || [],
    };
    downloadFile(`questoes-personalizadas-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json');
    setFeedback(`${payload.count} questão(ões) própria(s)/importada(s) exportada(s)!`);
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
          setFeedback('Arquivo inválido: o JSON não contém um backup válido do aplicativo.');
          return;
        }
        onImportState(candidate, importMode);
        setFeedback(
          importMode === 'merge'
            ? 'Dados mesclados com seu progresso atual sem perder registros!'
            : 'Dados restaurados com sucesso (substituição completa)!'
        );
      } catch {
        setFeedback('Erro ao ler o JSON. Verifique se o arquivo não está corrompido.');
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
          <Settings size={20} className="u-ink-brand" />
          <div>
            <h1 id="settings-dialog-title" className="u-h-105">Configurações do Aplicativo &amp; Dados</h1>
            <p className="muted u-p-78">
              Personalize leitura, áudio, questões, metas e exporte/importe seu progresso
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar configurações">
          <X size={16} />
        </button>
      </div>

      <div className="dialog-body">

        {feedback && (
          <div className="settings-feedback" role="status"
          >
            <CheckCircle2 size={16} />
            <span>{feedback}</span>
          </div>
        )}

        {/* Aparência e Acessibilidade */}
        <section className="card settings-section">
          <h3 className="settings-h3">
            <Sliders size={16} /> Aparência, Leitura &amp; Performance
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
            <Volume2 size={16} /> Questões, Vade Mecum &amp; Áudio-Aula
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
                  <option value={0.75}>0.75x (Lento)</option>
                  <option value={1}>1.0x (Normal)</option>
                  <option value={1.25}>1.25x (Ágil)</option>
                  <option value={1.5}>1.5x (Rápido)</option>
                  <option value={1.75}>1.75x (Revisão)</option>
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="settings-goal-questions">Meta diária (Questões)</label>
                <input
                  id="settings-goal-questions"
                  type="number"
                  min={5}
                  max={300}
                  className="input"
                  value={state.dailyGoalQuestions}
                  onChange={(e) =>
                    onUpdateSettings({}, { dailyGoalQuestions: Math.max(5, Number(e.target.value) || 25) })
                  }
                />
              </div>
              <div>
                <label className="field-label" htmlFor="settings-goal-minutes">Meta diária (Minutos)</label>
                <input
                  id="settings-goal-minutes"
                  type="number"
                  min={15}
                  max={600}
                  className="input"
                  value={state.dailyGoalMinutes}
                  onChange={(e) =>
                    onUpdateSettings({}, { dailyGoalMinutes: Math.max(15, Number(e.target.value) || 90) })
                  }
                />
              </div>
            </div>
            <div className="u-maxw-260">
              <label className="field-label" htmlFor="settings-sim-minutes">Tempo alvo por questão em simulados (min)</label>
              <input
                id="settings-sim-minutes"
                type="number"
                min={1}
                max={6}
                step={0.5}
                className="input"
                value={settings.simuladoMinutesPerQuestion}
                onChange={(e) =>
                  onUpdateSettings({
                    simuladoMinutesPerQuestion: Math.max(1, Math.min(6, Number(e.target.value) || 3)),
                  })
                }
              />
            </div>
          </div>
        </section>

        {/* Exportar e Importar Dados de Desenvolvimento / Backup */}
        <section className="card settings-section">
          <h3 className="settings-h3-tight">
            <FileJson size={16} /> Exportar &amp; Importar Dados (Backup / Desenvolvimento)
          </h3>
          <p className="muted u-fs82-mb10">
            Resumo atual salvo offline: <strong>{totalAnswers}</strong> questões respondidas •{' '}
            <strong>{totalSimulados}</strong> simulados • <strong>{totalVadeRead}</strong> artigos lidos •{' '}
            <strong>{totalCustomQ}</strong> questões importadas/API.
          </p>

          <div className="u-flex-wrap-8 u-mb-12">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleExportFull}>
              <Download size={14} /> Exportar Tudo (.json)
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleExportQuestionsOnly}>
              <Download size={14} /> Exportar Só Questões Importadas ({totalCustomQ})
            </button>
          </div>

          <div className="settings-import-box"
          >
            <div className="u-row-wrap-8">
              <span className="u-fs83-600">Ao importar JSON:</span>
              <select
                aria-label="Modo de importação do backup"
                className="select settings-import-select"
                value={importMode}
                onChange={(e) => setImportMode(e.target.value as 'merge' | 'replace')}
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
              <Upload size={14} /> Selecionar Backup (.json)
            </button>
          </div>
        </section>

        {/* Zona de Reset */}
        <div className="u-between-8">
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm u-ink-danger"
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={14} /> Zerar progresso local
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
                  setFeedback('Progresso local restaurado ao estado inicial.');
                }}
              >
                <RefreshCw size={13} /> Confirmar Reset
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
