import React, { useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { ContestProfile } from '../types';
import { ContestTemplate, FUTURE_CONTEST_TEMPLATES } from '../data/contestTemplates';
import { BUILTIN_CONTEST_CONFIGS, inferSubjectFromLabel } from '../data/contestEngine';
import { getContestTheme } from '../data/contestThemes';
import { ContestEmblem } from './ContestEmblem';
import { SUBJECT_MAP } from '../data/syllabus';
import { useModalDialog } from './useModalDialog';
import { localTodayISO } from '../services/shared';

interface ContestDialogProps {
  open: boolean;
  onClose: () => void;
  contests: ContestProfile[];
  activeContestId: string;
  onSelectContest: (contestId: string) => void;
  onAddContest: (contest: ContestProfile) => void;
  onDeleteContest: (contestId: string) => void;
  onToggleContestTopic: (contestId: string, topicId: string) => void;
  onAddContestTopic: (contestId: string, subject: string, title: string) => void;
}

/** Rótulo da data da prova tolerante a registro corrompido (antes uma
 *  data inválida virava texto embaralhado via split/reverse). */
export function contestExamDateLabel(examDate: unknown, todayISO: string): string {
  if (typeof examDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(examDate)) {
    return 'Data da prova a definir';
  }
  const br = examDate.split('-').reverse().join('/');
  return examDate < todayISO
    ? `Aguardando novo edital (última prova ${br})`
    : `Prova: ${br}`;
}

const COLOR_SWATCHES = ['#0b4f8a', '#0d9488', '#ca8a04', '#7c3aed', '#dc2626', '#0284c7'];

/**
 * Monta o concurso manual só com o que o usuário digitou (QA3): campo em
 * branco vira "A definir"/data vazia — nunca banca, data ou tópicos
 * inventados (antes: FGV, 15/08/2027 e 3 tópicos pré-preenchidos eram
 * salvos como se fossem do edital). Data vazia já é tratada como
 * "a definir" em contestExamDateLabel/Dashboard, sem countdown falso.
 */
export function buildCustomContestProfile(
  input: {
    name: string;
    orgao: string;
    cargo: string;
    banca: string;
    examDate: string;
    color: string;
    rawTopics: string;
  },
  now: number = Date.now()
): ContestProfile {
  const stamp = now.toString(36);
  const customTopics = input.rawTopics
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const colonIdx = line.indexOf(':');
      return colonIdx > 0
        ? {
            id: `ct-${stamp}-${idx}`,
            subject: line.slice(0, colonIdx).trim(),
            title: line.slice(colonIdx + 1).trim(),
            done: false,
          }
        : { id: `ct-${stamp}-${idx}`, subject: 'Edital', title: line, done: false };
    });
  return {
    id: `contest-custom-${stamp}`,
    name: input.name.trim(),
    orgao: input.orgao.trim() || 'A definir',
    cargo: input.cargo.trim() || 'A definir',
    banca: input.banca.trim() || 'A definir',
    examDate: input.examDate || '',
    color: input.color,
    customTopics,
    createdAt: now,
  };
}

export const ContestDialog: React.FC<ContestDialogProps> = ({
  open,
  onClose,
  contests,
  activeContestId,
  onSelectContest,
  onAddContest,
  onDeleteContest,
  onToggleContestTopic,
  onAddContestTopic,
}) => {
  const dialogRef = useModalDialog(open);
  const [tab, setTab] = useState<'meus' | 'modelos' | 'radar' | 'novo'>('meus');

  // Form Novo Concurso Personalizado
  const [name, setName] = useState('');
  const [orgao, setOrgao] = useState('');
  const [cargo, setCargo] = useState('');
  // Sem padrões inventados: em branco = "a definir" ao salvar.
  const [banca, setBanca] = useState('');
  const [examDate, setExamDate] = useState('');
  const [color, setColor] = useState(COLOR_SWATCHES[1]);
  const [rawTopics, setRawTopics] = useState('');

  // Adicionar tópico rápido em concurso customizado
  const [quickSubject, setQuickSubject] = useState('');
  // Remover concurso era 1 toque sem volta, ao lado de "Ativar Concurso".
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [quickTitle, setQuickTitle] = useState('');

  const activeContest = contests.find((c) => c.id === activeContestId) ?? contests[0];

  const handleCloneTemplate = (tpl: ContestTemplate) => {
    const targetId = tpl.idOverride ?? `contest-${tpl.templateId}-${Date.now().toString(36)}`;
    const existing = contests.find((c) => c.id === targetId);
    if (existing) {
      onSelectContest(existing.id);
      setTab('meus');
      return;
    }
    const created: ContestProfile = {
      id: targetId,
      name: tpl.name,
      orgao: tpl.orgao,
      cargo: tpl.cargo,
      banca: tpl.banca,
      examDate: tpl.examDate || '',
      color: tpl.color,
      notes: tpl.description,
      customTopics: tpl.topics.map((t, idx) => ({
        id: `ct-${Date.now().toString(36)}-${idx}`,
        subject: t.subject,
        title: t.title,
        done: false,
      })),
      createdAt: Date.now(),
    };
    onAddContest(created);
    onSelectContest(created.id);
    setTab('meus');
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const created = buildCustomContestProfile({
      name,
      orgao,
      cargo,
      banca,
      examDate,
      color,
      rawTopics,
    });
    onAddContest(created);
    onSelectContest(created.id);
    setName('');
    setOrgao('');
    setCargo('');
    setBanca('');
    setExamDate('');
    setRawTopics('');
    setTab('meus');
  };

  const handleQuickAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeContest || activeContest.isBuiltin || !quickTitle.trim()) return;
    onAddContestTopic(activeContest.id, quickSubject.trim() || 'Geral', quickTitle.trim());
    setQuickSubject('');
    setQuickTitle('');
  };

  return (
    // QA3: sem width inline de 740px — o CSS limita todo dialog a 540px
    // (max-width vence width), então o pedido nunca valeu; remover é a
    // correção menos perceptível (zero mudança visual) e honesta.
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="contest-dialog-title"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Award size={20} color="var(--brand)" aria-hidden="true" />
          <h1 id="contest-dialog-title">Meus Concursos (Plataforma Multi-Editais)</h1>
        </div>
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar janela de concursos">
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
          Cada concurso selecionado adapta <strong>toda a plataforma</strong>: disciplinas, apostilas, livros, videoaulas, banco de questões, simulado oficial, flashcards e laboratório visual. Foco regional no <strong>Maranhão (IPREV-MA, TJ-MA, MP-MA, TCE-MA, DETRAN-MA)</strong> e carreiras Nível Médio / Direito.
        </p>

        <div className="tablist-row" role="tablist" aria-label="Seções de concursos" onKeyDown={handleTablistKeyDown}>
          <button type="button" role="tab" className="tab-item" aria-selected={tab === 'meus'} tabIndex={tab === 'meus' ? 0 : -1} onClick={() => setTab('meus')}>
            Meus Concursos ({contests.length})
          </button>
          <button type="button" role="tab" className="tab-item" aria-selected={tab === 'modelos'} tabIndex={tab === 'modelos' ? 0 : -1} onClick={() => setTab('modelos')}>
            <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Modelos ({FUTURE_CONTEST_TEMPLATES.length})
          </button>
          <button type="button" role="tab" className="tab-item" aria-selected={tab === 'radar'} tabIndex={tab === 'radar' ? 0 : -1} onClick={() => setTab('radar')}>
            Radar MA &amp; Brasil
          </button>
          <button type="button" role="tab" className="tab-item" aria-selected={tab === 'novo'} tabIndex={tab === 'novo' ? 0 : -1} onClick={() => setTab('novo')}>
            <FolderPlus size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Criar Concurso
          </button>
        </div>

        {/* ABA 1: MEUS CONCURSOS */}
        {tab === 'meus' && (
          <div style={{ display: 'grid', gap: 12 }}>
            {contests.map((c) => {
              const isActive = c.id === activeContestId;
              const topics = Array.isArray(c.customTopics) ? c.customTopics : [];
              const doneCount = topics.filter((t) => t.done).length;
              const totalCount = topics.length;
              return (
                <div
                  key={c.id}
                  className="subject-row-card"
                  style={{
                    borderColor: isActive ? 'var(--brand)' : 'var(--border)',
                    background: isActive ? 'color-mix(in srgb, var(--brand) 6%, var(--surface))' : 'var(--surface)',
                  }}
                >
                  <div className="header-top-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <ContestEmblem themeKey={getContestTheme(c).themeKey} size={32} label={c.name} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <strong>{c.name}</strong>
                          {isActive && (
                            <span className="tag" style={{ color: 'var(--success)' }}>
                              Ativo ✓
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                          Visual: <strong>{getContestTheme(c).themeName}</strong>
                        </span>
                      </div>
                    </div>
                    <div className="btn-row">
                      {!isActive && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => onSelectContest(c.id)}
                        >
                          Ativar Concurso
                        </button>
                      )}
                      {!c.isBuiltin && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            if (pendingDeleteId !== c.id) {
                              setPendingDeleteId(c.id);
                              return;
                            }
                            setPendingDeleteId(null);
                            onDeleteContest(c.id);
                          }}
                          onBlur={() =>
                            setPendingDeleteId((cur) => (cur === c.id ? null : cur))
                          }
                          aria-label={
                            pendingDeleteId === c.id
                              ? `Confirmar remoção de ${c.name}`
                              : `Remover ${c.name}`
                          }
                        >
                          <Trash2 size={14} aria-hidden="true" />
                          {pendingDeleteId === c.id ? ' Remover?' : ''}
                        </button>
                      )}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <span>{c.orgao} • {c.cargo}</span>
                    <span>Banca: <strong>{c.banca}</strong></span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={12} aria-hidden="true" />{' '}
                      {contestExamDateLabel(c.examDate, localTodayISO())}
                    </span>
                  </div>

                  {!c.isBuiltin && isActive && (
                    <div style={{ display: 'grid', gap: 8, marginTop: 6, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                        Checklist Próprio deste Concurso ({doneCount}/{totalCount} concluídos)
                      </div>
                      {topics.map((tp) => (
                        <label
                          key={tp.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            overflowWrap: 'anywhere',
                            textDecoration: tp.done ? 'line-through' : 'none',
                            color: tp.done ? 'var(--muted)' : 'var(--text)',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={tp.done}
                            onChange={() => onToggleContestTopic(c.id, tp.id)}
                          />
                          <span className="tag" style={{ flexShrink: 0 }}>{tp.subject}</span>
                          <span style={{ minWidth: 0 }}>{tp.title}</span>
                        </label>
                      ))}
                      <form onSubmit={handleQuickAddTopic} className="filter-bar" style={{ marginTop: 4 }}>
                        <input
                          className="input"
                          aria-label="Matéria do novo tópico"
                          autoComplete="off"
                          placeholder="Matéria (ex.: Direito Tributário)"
                          value={quickSubject}
                          onChange={(e) => setQuickSubject(e.target.value)}
                        />
                        <input
                          className="input"
                          aria-label="Título do novo tópico"
                          autoComplete="off"
                          enterKeyHint="done"
                          placeholder="Novo tópico do edital..."
                          value={quickTitle}
                          onChange={(e) => setQuickTitle(e.target.value)}
                          required
                        />
                        <button type="submit" className="btn btn-primary btn-sm" style={{ flex: '0 0 auto' }}>
                          <Plus size={14} aria-hidden="true" /> Adicionar Tópico
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ABA 2: MODELOS PRONTOS DE FUTUROS CONCURSOS */}
        {tab === 'modelos' && (
          <div className="grid-2">
            {FUTURE_CONTEST_TEMPLATES.map((tpl) => {
              const targetId = tpl.idOverride ?? `contest-${tpl.templateId}`;
              const alreadyAdded = contests.some((c) => c.id === targetId);
              const tplTheme = getContestTheme({ id: targetId, name: tpl.name, orgao: tpl.orgao, banca: tpl.banca });
              return (
                <div key={tpl.templateId} className="subject-row-card">
                  <div className="header-top-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <ContestEmblem themeKey={tplTheme.themeKey} size={30} label={tpl.name} />
                      <strong style={{ fontSize: '0.92rem' }}>{tpl.name}</strong>
                    </div>
                    <span className="tag">{tpl.banca}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="contest-theme-pill">{tplTheme.themeName}</span>
                    <span className="tag" style={{ background: 'color-mix(in srgb, var(--brand) 12%, transparent)', color: 'var(--brand)' }}>
                      {tpl.estado}
                    </span>
                    <span className="tag">{tpl.escolaridade}</span>
                    <span className="tag" style={{ color: 'var(--success)' }}>{tpl.statusLabel}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                    {tpl.description}
                  </p>
                  <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                    Inclui {tpl.topics.length} {tpl.topics.length === 1 ? 'bloco inicial pronto' : 'blocos iniciais prontos'} no checklist.
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${alreadyAdded ? 'btn-soft' : 'btn-primary'}`}
                    style={{ marginTop: 'auto' }}
                    onClick={() => handleCloneTemplate(tpl)}
                  >
                    <CheckCircle2 size={14} aria-hidden="true" /> {alreadyAdded ? 'Ativar este Concurso' : 'Adicionar e Ativar Modo'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* ABA 3: CRIAR CONCURSO PERSONALIZADO */}
        {tab === 'novo' && (
          <form onSubmit={handleCreateCustom} style={{ display: 'grid', gap: 10 }}>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)' }}>
              Cadastro <strong>manual</strong>: nada é importado automaticamente de um edital.
              Preencha com os dados que você tem; campo em branco fica como{' '}
              <strong>“a definir”</strong> (sem banca, data ou tópicos inventados).
            </p>
            <div className="grid-2">
              <label className="field-label">
                Nome do Concurso *
                <input
                  className="input"
                  autoComplete="off" autoCapitalize="words" enterKeyHint="next" placeholder="Ex.: Caixa 2027 ou TJ-SP Escrevente"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label className="field-label">
                Órgão / Instituição
                <input
                  className="input"
                  autoComplete="off" autoCapitalize="words" enterKeyHint="next" placeholder="Ex.: Tribunal de Justiça / Banco do Brasil"
                  value={orgao}
                  onChange={(e) => setOrgao(e.target.value)}
                />
              </label>
            </div>
            <div className="grid-3">
              <label className="field-label">
                Cargo
                <input
                  className="input"
                  autoComplete="off" autoCapitalize="words" enterKeyHint="next" placeholder="Ex.: Técnico / Analista"
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                />
              </label>
              <label className="field-label">
                Banca (se já souber)
                <input
                  className="input"
                  autoComplete="off" autoCapitalize="words" enterKeyHint="next" placeholder="Ex.: FGV, Cebraspe, FCC"
                  value={banca}
                  onChange={(e) => setBanca(e.target.value)}
                />
              </label>
              <label className="field-label">
                Data da Prova (se já houver)
                <input
                  type="date"
                  className="input"
                  min={localTodayISO()}
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Cor do Perfil:</span>
              {COLOR_SWATCHES.map((sw) => (
                <button
                  key={sw}
                  type="button"
                  onClick={() => setColor(sw)}
                  aria-label={`Cor do perfil ${sw}`}
                  aria-pressed={color === sw}
                  className="contest-color-swatch"
                  title={sw}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    background: sw,
                    border: color === sw ? '3px solid var(--text)' : '2px solid transparent',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>

            <label className="field-label">
              Tópicos do conteúdo programático (1 por linha, opcional)
              <textarea
                className="textarea"
                rows={4}
                placeholder={'Ex.:\nPortuguês: Interpretação e Gramática\nDireito: Constitucional e Administrativo'}
                value={rawTopics}
                onChange={(e) => setRawTopics(e.target.value)}
              />
            </label>

            {(() => {
              const detected = Array.from(
                new Set(
                  rawTopics
                    .split('\n')
                    .map((l) => l.trim())
                    .filter(Boolean)
                    .map((l) => inferSubjectFromLabel(l))
                )
              );
              return detected.length > 0 ? (
                <div className="callout-box" style={{ fontSize: '0.8rem', display: 'grid', gap: 6 }}>
                  <strong>Disciplinas detectadas automaticamente ({detected.length}):</strong>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {detected.map((id) => (
                      <span key={id} className="tag" style={{ color: 'var(--brand)' }}>
                        {SUBJECT_MAP[id]?.shortName ?? id}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null;
            })()}

            <div>
              <button type="submit" className="btn btn-primary">
                <Plus size={15} aria-hidden="true" /> Criar Concurso e Ativar Agora
              </button>
            </div>
          </form>
        )}

        {/* ABA 4: RADAR DE CONCURSOS ABERTOS & PREVISTOS (MA & BRASIL) */}
        {tab === 'radar' && (
          <div style={{ display: 'grid', gap: 10 }}>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)' }}>
              Concursos com foco no <strong>Maranhão</strong>, <strong>Nível Médio</strong> e carreiras de <strong>Direito / IBGE</strong> já mapeados na plataforma:
            </p>
            {Object.values(BUILTIN_CONTEST_CONFIGS).map((cfg) => {
              const exists = contests.some((c) => c.id === cfg.id);
              const isAct = activeContestId === cfg.id;
              return (
                <div key={cfg.id} className="subject-row-card">
                  <div className="header-top-row">
                    <strong>{cfg.name}</strong>
                    <span className="tag">{cfg.banca}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag" style={{ color: 'var(--brand)' }}>{cfg.estado}</span>
                    <span className="tag">{cfg.escolaridade}</span>
                    <span className="tag" style={{ color: 'var(--success)' }}>{cfg.remuneracao}</span>
                    <span className="tag">{cfg.statusLabel}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isAct ? 'btn-soft' : 'btn-primary'}`}
                      disabled={isAct}
                      onClick={() => {
                        if (exists) {
                          onSelectContest(cfg.id);
                        } else {
                          onAddContest({
                            id: cfg.id,
                            name: cfg.name,
                            orgao: cfg.orgao,
                            cargo: cfg.cargo,
                            banca: cfg.banca,
                            examDate: cfg.examDate,
                            color: cfg.color,
                            notes: cfg.statusLabel,
                            customTopics: [],
                            createdAt: Date.now(),
                          });
                          onSelectContest(cfg.id);
                        }
                        setTab('meus');
                      }}
                    >
                      {isAct ? 'Ativo na Plataforma ✓' : exists ? 'Ativar Modo' : 'Adicionar & Ativar'}
                    </button>
                    {cfg.portalUrl && (
                      <a href={cfg.portalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                        <ExternalLink size={13} aria-hidden="true" /> Edital / Banca
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </dialog>
  );
};
