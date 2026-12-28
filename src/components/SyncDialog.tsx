import React, { useEffect, useRef, useState } from 'react';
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<SyncBackendMode>('github_gist');
  const [tokenInput, setTokenInput] = useState('');
  const [repoInput, setRepoInput] = useState('');
  const [apiUrlInput, setApiUrlInput] = useState('http://localhost:8787');
  const [localError, setLocalError] = useState<string | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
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
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bcb-2026-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('Backup completo (.json) baixado.');
  };

  const handleExportCSV = () => {
    const blob = new Blob([exportAnalyticsCSV(state)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bcb-2026-respostas-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('Planilha de desempenho (.csv) baixada.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportBackup(String(reader.result || ''));
        setBackupMessage('Backup restaurado e mesclado sem perder dados!');
      } catch {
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
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar modal">
          <X size={16} />
        </button>
      </div>

      <div className="dialog-body">
        {auth ? (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {auth.avatarUrl ? (
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" style={{ width: 42, height: 42 }} />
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
                <span> • <strong>{pendingCount} alteração(ões) na fila</strong></span>
              )}
            </div>

            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={onSyncNow} disabled={isSyncing || !isOnline}>
                <RefreshCw size={15} /> {isSyncing ? 'Sincronizando...' : 'Sincronizar Agora'}
              </button>
              <button type="button" className="btn btn-danger" onClick={onDisconnect}>
                <LogOut size={15} /> Desconectar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="tablist-row" role="tablist" aria-label="Tipo de backend na nuvem">
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'github_gist'} onClick={() => setMode('github_gist')}>
                GitHub Gist (Grátis)
              </button>
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'github_repo'} onClick={() => setMode('github_repo')}>
                Repo GitHub (Grátis)
              </button>
              <button type="button" role="tab" className="tab-item" aria-selected={mode === 'custom_api'} onClick={() => setMode('custom_api')}>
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
                  <input type="password" className="input" placeholder="ghp_xxxxxxxxxxxx" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} required />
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
                  <input type="text" className="input" placeholder="Mikael-Shumacher/bcb-2026-dados" value={repoInput} onChange={(e) => setRepoInput(e.target.value)} required />
                </label>
                <label className="field-label">
                  Token GitHub
                  <input type="password" className="input" placeholder="ghp_xxxxxxxxxxxx" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} required />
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
                  <input type="url" className="input" value={apiUrlInput} onChange={(e) => setApiUrlInput(e.target.value)} required />
                </label>
                <label className="field-label">
                  API Token (opcional se servidor sem senha)
                  <input type="password" className="input" placeholder="Bearer token" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} />
                </label>
              </>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.77rem', color: 'var(--muted)' }}>
              <ShieldCheck size={14} /> Credenciais ficam armazenadas apenas localmente no seu dispositivo.
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSyncing || !isOnline}>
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
                <span style={{ flex: 1, fontSize: '0.82rem' }}>{dev.label}</span>
                <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
                  {new Date(dev.lastSeenAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
            ))}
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
              <input type="file" accept=".json,application/json" onChange={handleFileChange} hidden />
            </label>
          </div>
          {backupMessage && <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>{backupMessage}</div>}
        </div>
      </div>
    </dialog>
  );
};
