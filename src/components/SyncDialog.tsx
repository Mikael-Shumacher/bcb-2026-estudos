import React, { useEffect, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  Laptop,
  LogOut,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Upload,
  X,
} from 'lucide-react';
import { CloudBackendConfig, SyncBackendMode, UserStudyState } from '../types';
import { GITHUB_GIST_TOKEN_URL, GITHUB_REPO_TOKEN_URL } from '../services/githubSync';
import { exportAnalyticsCSV } from '../services/analyticsEngine';
import { downloadFile } from '../services/shared';
import { useModalDialog } from './useModalDialog';

/** Data do dispositivo tolerante a registro corrompido (antes: "Invalid Date"). */
export function syncDeviceDateLabel(lastSeenAt: unknown): string {
  const date = new Date(lastSeenAt as number);
  return Number.isNaN(date.getTime()) ? 'sem registro' : date.toLocaleDateString('pt-BR');
}

interface SyncDialogProps {
  open: boolean;
  onClose: () => void;
  auth: CloudBackendConfig | null;
  isOnline: boolean;
  isSyncing: boolean;
  syncError: string | null;
  pendingCount: number;
  state: UserStudyState;
  onConnect: (params: { mode: SyncBackendMode; token: string; repoFullName?: string; apiBaseUrl?: string }) => Promise<void>;
  onSyncNow: () => Promise<void>;
  onDisconnect: () => void;
  onImportBackup: (jsonText: string) => void;
}

export const SyncDialog: React.FC<SyncDialogProps> = ({
  open,
  onClose,
  auth,
  isOnline,
  isSyncing,
  syncError,
  pendingCount,
  state,
  onConnect,
  onSyncNow,
  onDisconnect,
  onImportBackup,
}) => {
  const dialogRef = useModalDialog(open);
  const [mode, setMode] = useState<SyncBackendMode>('github_gist');
  const [tokenInput, setTokenInput] = useState('');
  const [repoInput, setRepoInput] = useState('');
  const [apiUrlInput, setApiUrlInput] = useState('http://localhost:8787');
  const [localError, setLocalError] = useState<string | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  // Diálogo montado fechado: reabrir não pode mostrar erro/sucesso antigos
  // nem manter o token digitado na sessão anterior.
  useEffect(() => {
    if (!open) {
      setLocalError(null);
      setBackupMessage(null);
      setTokenInput('');
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setBackupMessage(null);
    try {
      await onConnect({
        mode,
        token: tokenInput,
        repoFullName: repoInput,
        apiBaseUrl: apiUrlInput,
      });
      setTokenInput('');
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Erro ao conectar backend na nuvem.');
    }
  };

  const handleExportJSON = () => {
    downloadFile(`bcb-2026-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2), 'application/json');
    setLocalError(null);
    setBackupMessage('Backup completo (.json) baixado.');
  };

  const handleExportCSV = () => {
    downloadFile(`bcb-2026-respostas-${new Date().toISOString().slice(0, 10)}.csv`, exportAnalyticsCSV(state), 'text/csv;charset=utf-8');
    setLocalError(null);
    setBackupMessage('Planilha de desempenho (.csv) baixada.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportBackup(String(reader.result || ''));
        setLocalError(null);
        setBackupMessage('Backup restaurado e mesclado sem perder dados!');
      } catch {
        setBackupMessage(null);
        setLocalError('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const devicesList = Object.values(state.devices || {}).sort((a, b) => b.lastSeenAt - a.lastSeenAt);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sync-dialog-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Cloud size={20} />
          <h1 id="sync-dialog-title">Backend &amp; Sincronização Multiplataforma</h1>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar sincronização">
          <X size={16} />
        </button>
      </div>

      <div className="dialog-body">
        {auth ? (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {auth.avatarUrl ? (
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" width={42} height={42} decoding="async" style={{ width: 42, height: 42 }} />
              ) : (
                <Server size={28} color="var(--brand)" />
              )}
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{auth.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  {auth.mode === 'github_gist'
                    ? `GitHub Gist Privado (@${auth.username})`
                    : auth.mode === 'github_repo'
                      ? `Repositório GitHub (${auth.repoFullName})`
                      : `API REST Própria (${auth.apiBaseUrl})`}
                </div>
              </div>
              <span className={`pill ${isOnline ? 'online' : 'offline'}`}>
                {isOnline ? <Cloud size={13} /> : <CloudOff size={13} />}
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              Última sincronização:{' '}
              <strong>
                {auth.lastSyncedAt ? new Date(auth.lastSyncedAt).toLocaleString('pt-BR') : 'Pendente'}
              </strong>
              {pendingCount > 0 && (
                <span> • <strong>{pendingCount} {pendingCount === 1 ? 'alteração' : 'alterações'} na fila</strong></span>
              )}
            </div>

            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={onSyncNow} disabled={isSyncing || !isOnline} aria-busy={isSyncing}>
                <RefreshCw size={15} /> {isSyncing ? 'Sincronizando...' : 'Sincronizar Agora'}
              </button>
              <button type="button" className="btn btn-danger" onClick={onDisconnect}>
                <LogOut size={15} /> Desconectar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="tablist-row" role="tablist" aria-label="Tipo de backend na nuvem" onKeyDown={handleTablistKeyDown}>
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'github_gist'} tabIndex={mode === 'github_gist' ? 0 : -1} onClick={() => { setMode('github_gist'); setLocalError(null); }}>
                GitHub Gist (Grátis)
              </button>
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'github_repo'} tabIndex={mode === 'github_repo' ? 0 : -1} onClick={() => { setMode('github_repo'); setLocalError(null); }}>
                Repo GitHub (Grátis)
              </button>
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'custom_api'} tabIndex={mode === 'custom_api' ? 0 : -1} onClick={() => { setMode('custom_api'); setLocalError(null); }}>
                API Node Própria
              </button>
            </div>

            {mode === 'github_gist' && (
              <>
                <div className="callout-box">
                  <strong>Recomendado (100% grátis):</strong> cria um Gist Privado na sua conta GitHub para sincronizar celular, tablet e PC automaticamente.
                </div>
                <a href={GITHUB_GIST_TOKEN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <ExternalLink size={14} /> 1. Gerar Token GitHub (escopo gist)
                </a>
                <label className="field-label">
                  2. Cole seu Token GitHub
                  <input type="password" className="input" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" placeholder="ghp_xxxxxxxxxxxx" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} required />
                </label>
              </>
            )}

            {mode === 'github_repo' && (
              <>
                <div className="callout-box">
                  <strong>Banco versionado com commits:</strong> grava seu progresso em um repositório privado seu no GitHub.
                </div>
                <a href={GITHUB_REPO_TOKEN_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <ExternalLink size={14} /> 1. Gerar Token GitHub (escopo repo)
                </a>
                <label className="field-label">
                  Repositório (usuario/nome-do-repo)
                  <input type="text" className="input" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="next" placeholder="Mikael-Shumacher/bcb-2026-dados" value={repoInput} onChange={(e) => setRepoInput(e.target.value)} required />
                </label>
                <label className="field-label">
                  Token GitHub
                  <input type="password" className="input" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" placeholder="ghp_xxxxxxxxxxxx" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} required />
                </label>
              </>
            )}

            {mode === 'custom_api' && (
              <>
                <div className="callout-box">
                  Conecte ao servidor Node.js incluído no projeto (<code>node backend/server.js</code>) rodando local ou em nuvem gratuita.
                </div>
                <label className="field-label">
                  URL do Backend
                  <input type="url" className="input" autoComplete="off" autoCapitalize="none" spellCheck={false} inputMode="url" enterKeyHint="next" value={apiUrlInput} onChange={(e) => setApiUrlInput(e.target.value)} required />
                </label>
                <label className="field-label">
                  API Token (opcional se servidor sem senha)
                  <input type="password" className="input" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" placeholder="Bearer token" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} />
                </label>
              </>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.77rem', color: 'var(--muted)' }}>
              <ShieldCheck size={14} /> Credenciais ficam armazenadas apenas localmente no seu dispositivo.
            </div>

            {!isOnline && (
              <div role="status" className="callout-box">
                Sem conexão no momento: conecte-se à internet para ligar a sincronização. O
                backup offline abaixo continua disponível.
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={isSyncing || !isOnline} aria-busy={isSyncing}>
              <Cloud size={15} /> {isSyncing ? 'Conectando...' : 'Conectar e Sincronizar'}
            </button>
          </form>
        )}

        {(localError || syncError) && (
          <div role="alert" className="error-banner">{localError || syncError}</div>
        )}

        {/* Dispositivos Sincronizados */}
        {devicesList.length > 0 && (
          <div style={{ display: 'grid', gap: 6 }}>
            <strong style={{ fontSize: '0.86rem' }}>Dispositivos Registrados ({devicesList.length})</strong>
            {devicesList.slice(0, 5).map((dev) => (
              <div key={dev.deviceId} className="event-row">
                {/Celular|Android|iOS/i.test(dev.label) ? <Smartphone size={14} /> : <Laptop size={14} />}
                <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', fontSize: '0.82rem' }}>
                  {dev.label}
                </span>
                <span style={{ flexShrink: 0, fontSize: '0.74rem', color: 'var(--muted)' }}>
                  {syncDeviceDateLabel(dev.lastSeenAt)}
                </span>
              </div>
            ))}
            {devicesList.length > 5 && (
              <span style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                + {devicesList.length - 5}{' '}
                {devicesList.length - 5 === 1 ? 'dispositivo mais antigo' : 'dispositivos mais antigos'}{' '}
                não listado{devicesList.length - 5 === 1 ? '' : 's'}.
              </span>
            )}
          </div>
        )}

        <hr style={{ border: 0, borderTop: '1px solid var(--border)', width: '100%', margin: '2px 0' }} />

        <div style={{ display: 'grid', gap: 8 }}>
          <strong style={{ fontSize: '0.86rem' }}>Exportação &amp; Backup Offline</strong>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={handleExportJSON}>
              <Download size={14} /> Backup JSON
            </button>
            <button type="button" className="btn btn-sm" onClick={handleExportCSV}>
              <Download size={14} /> Planilha CSV
            </button>
            <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Restaurar JSON
              <input type="file" accept=".json,application/json" className="file-input-hidden" aria-label="Selecionar backup (.json) para restaurar" onChange={handleFileChange} />
            </label>
          </div>
          {backupMessage && <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }} role="status">{backupMessage}</div>}
        </div>
      </div>
    </dialog>
  );
};
