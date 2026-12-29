import React, { useEffect, useRef, useState } from 'react';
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

const DEFAULT_SETTINGS: AppSettings = {
  fontSize: 'md',
  onlyRealAndLawQuestions: false,
  autoShowExplanation: true,
  speechRate: 1.0,
  enable3DEffects: true,
  simuladoMinutesPerQuestion: 3,
};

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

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
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `concursos-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Backup completo exportado em .json com sucesso!');
  };

  const handleExportQuestionsOnly = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: (state.customQuestions || []).length,
      questions: state.customQuestions || [],
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `questoes-personalizadas-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Settings size={20} style={{ color: 'var(--brand)' }} />
          <div>
            <h1 id="settings-dialog-title" style={{ margin: 0, fontSize: '1.05rem' }}>Configurações do Aplicativo &amp; Dados</h1>
            <p className="muted" style={{ margin: 0, fontSize: '0.78rem' }}>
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
          <div
            style={{
              marginBottom: 14,
              padding: '10px 12px',
              borderRadius: 10,
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: 'var(--success)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.86rem',
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={16} />
            <span>{feedback}</span>
          </div>
        )}

        {/* Aparência e Acessibilidade */}
        <section className="card" style={{ marginBottom: 14, padding: 14 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sliders size={16} /> Aparência, Leitura &amp; Performance
          </h3>
          <div className="grid-2" style={{ gap: 12 }}>
            <div>
              <label className="field-label">Tema visual</label>
              <select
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
              <label className="field-label">Tamanho da fonte (Leitura / Vade Mecum)</label>
              <select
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
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, cursor: 'pointer', fontSize: '0.88rem' }}>
            <input
              type="checkbox"
              checked={settings.enable3DEffects}
              onChange={(e) => onUpdateSettings({ enable3DEffects: e.target.checked })}
            />
            <span>Ativar gráficos e cenários 3D interativos (Three.js) — desative para economizar bateria</span>
          </label>
        </section>

        {/* Questões, Vade Mecum e Áudio */}
        <section className="card" style={{ marginBottom: 14, padding: 14 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Volume2 size={16} /> Questões, Vade Mecum &amp; Áudio-Aula
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.88rem' }}>
              <input
                type="checkbox"
                checked={settings.onlyRealAndLawQuestions}
                onChange={(e) => onUpdateSettings({ onlyRealAndLawQuestions: e.target.checked })}
              />
              <span>
                <strong>Somente Provas Reais + Lei Seca (Vade Mecum) + API/Importadas</strong> — ocultar questões geradas automaticamente no treino
              </span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.88rem' }}>
              <input
                type="checkbox"
                checked={settings.autoShowExplanation}
                onChange={(e) => onUpdateSettings({ autoShowExplanation: e.target.checked })}
              />
              <span>Exibir fundamentação e artigo de lei automaticamente após confirmar resposta</span>
            </label>
            <div className="grid-3" style={{ gap: 10, marginTop: 4 }}>
              <div>
                <label className="field-label">Velocidade Áudio-Aula</label>
                <select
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
                <label className="field-label">Meta diária (Questões)</label>
                <input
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
                <label className="field-label">Meta diária (Minutos)</label>
                <input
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
            <div style={{ maxWidth: 260 }}>
              <label className="field-label">Tempo alvo por questão em simulados (min)</label>
              <input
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
        <section className="card" style={{ marginBottom: 14, padding: 14 }}>
          <h3 style={{ margin: '0 0 6px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FileJson size={16} /> Exportar &amp; Importar Dados (Backup / Desenvolvimento)
          </h3>
          <p className="muted" style={{ fontSize: '0.82rem', margin: '0 0 10px' }}>
            Resumo atual salvo offline: <strong>{totalAnswers}</strong> questões respondidas •{' '}
            <strong>{totalSimulados}</strong> simulados • <strong>{totalVadeRead}</strong> artigos lidos •{' '}
            <strong>{totalCustomQ}</strong> questões importadas/API.
          </p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleExportFull}>
              <Download size={14} /> Exportar Tudo (.json)
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleExportQuestionsOnly}>
              <Download size={14} /> Exportar Só Questões Importadas ({totalCustomQ})
            </button>
          </div>

          <div
            style={{
              padding: 10,
              borderRadius: 10,
              background: 'var(--bg-soft)',
              border: '1px dashed var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.83rem', fontWeight: 600 }}>Ao importar JSON:</span>
              <select
                className="select"
                style={{ width: 'auto', padding: '4px 10px', fontSize: '0.82rem' }}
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
              style={{ display: 'none' }}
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--danger)' }}
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={14} /> Zerar progresso local
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--danger)', fontWeight: 600 }}>Tem certeza?</span>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--danger)', color: '#fff' }}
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
