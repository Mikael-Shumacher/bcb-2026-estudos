import React, { useEffect, useRef, useState } from 'react';
import {
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { GitHubAuthConfig, UserStudyState } from '../types';
import { GITHUB_TOKEN_CREATE_URL } from '../services/githubSync';

interface SyncDialogProps {
  open: boolean;
  onClose: () => void;
  auth: GitHubAuthConfig | null;
  isOnline: boolean;
  isSyncing: boolean;
  syncError: string | null;
  state: UserStudyState;
  onConnect: (token: string) => Promise<void>;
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
  state,
  onConnect,
  onSyncNow,
  onDisconnect,
  onImportBackup,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    try {
      await onConnect(tokenInput);
      setTokenInput('');
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Erro ao conectar conta GitHub.');
    }
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bcb-2026-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('Arquivo de backup exportado com sucesso.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImportBackup(String(reader.result || ''));
        setBackupMessage('Backup restaurado e mesclado com seu progresso atual!');
      } catch {
        setLocalError('Arquivo JSON inválido para restauração.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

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
          <h1 id="sync-dialog-title">Sincronização na Nuvem (100% Gratuita via GitHub)</h1>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar modal">
          <X size={16} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="callout-box">
          <strong>Sem custos e multiplataforma:</strong> todo o seu progresso (questões, simulados,
          estatísticas de evolução, tópicos do edital, vídeos assistidos e redações) é salvo primeiro{' '}
          <strong>offline</strong> no dispositivo (IndexedDB) e sincronizado automaticamente em um{' '}
          <strong>GitHub Gist Privado</strong> na sua própria conta GitHub — acessível no celular,
          tablet ou computador.
        </div>

        {auth ? (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src={auth.avatarUrl} alt={auth.username} className="avatar" style={{ width: 42, height: 42 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700 }}>{auth.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  @{auth.username} • Gist Privado {auth.gistId ? `#${auth.gistId.slice(0, 8)}` : 'pendente'}
                </div>
              </div>
              <span className={`pill ${isOnline ? 'online' : 'offline'}`} style={{ marginLeft: 'auto' }}>
                {isOnline ? <Cloud size={14} /> : <CloudOff size={14} />}
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              Última sincronização:{' '}
              <strong>
                {auth.lastSyncedAt
                  ? new Date(auth.lastSyncedAt).toLocaleString('pt-BR')
                  : 'Ainda não sincronizado'}
              </strong>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onSyncNow}
                disabled={isSyncing || !isOnline}
              >
                <RefreshCw size={15} className={isSyncing ? 'spin' : ''} />
                {isSyncing ? 'Sincronizando...' : 'Sincronizar Agora'}
              </button>
              <button type="button" className="btn btn-danger" onClick={onDisconnect}>
                <LogOut size={15} /> Desconectar Conta
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Como conectar em 2 passos (gratuito):</strong>
              <ol style={{ margin: '8px 0 0 18px', padding: 0, display: 'grid', gap: 6 }}>
                <li>
                  Clique no botão abaixo para abrir o GitHub já com o escopo <code>gist</code> marcado e
                  clique em <em>Generate token</em>:
                </li>
                <li>Cole o token gerado abaixo (ele fica salvo apenas localmente no seu navegador).</li>
              </ol>
            </div>

            <div>
              <a
                href={GITHUB_TOKEN_CREATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                <ExternalLink size={14} /> Gerar Token Gratuito no GitHub (escopo gist)
              </a>
            </div>

            <label style={{ display: 'grid', gap: 6, fontSize: '0.85rem', fontWeight: 600 }}>
              GitHub Personal Access Token (escopo gist)
              <input
                type="password"
                className="input"
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                required
                autoComplete="off"
              />
            </label>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', color: 'var(--muted)' }}>
              <ShieldCheck size={15} />
              Seu token nunca é enviado para terceiros — a comunicação ocorre direto entre o seu navegador e a API oficial do GitHub.
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSyncing || !isOnline}>
              <Cloud size={15} />
              {isSyncing ? 'Conectando e sincronizando...' : 'Conectar Conta GitHub e Sincronizar'}
            </button>
          </form>
        )}

        {(localError || syncError) && (
          <div
            role="alert"
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: 'color-mix(in srgb, var(--danger) 12%, transparent)',
              color: 'var(--danger)',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            {localError || syncError}
          </div>
        )}

        <hr style={{ border: 0, borderTop: '1px solid var(--border)', width: '100%', margin: '4px 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Backup Manual Offline (Arquivo JSON)</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={handleExportJSON}>
              <Download size={14} /> Exportar Progresso (.json)
            </button>
            <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Importar / Mesclar Backup
              <input type="file" accept=".json,application/json" onChange={handleFileChange} hidden />
            </label>
          </div>
          {backupMessage && (
            <div style={{ fontSize: '0.82rem', color: 'var(--success)', fontWeight: 600 }}>
              {backupMessage}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
