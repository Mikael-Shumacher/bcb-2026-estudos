import React, { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  BookMarked,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  HelpCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BookResource, SubjectId, UserStudyState } from '../types';
import {
  DriveCatalogItem,
  DriveTrack,
  ENEM_36_UNITS,
  GDC_STUDY_COURSES,
  PERSONAL_DRIVE_ITEMS,
  SHARED_DRIVE_HUBS,
  TOTAL_ENEM_UNIT_ITEMS,
} from '../data/driveCatalog';
import { SUBJECT_MAP } from '../data/syllabus';
import { normalizeSearch } from '../services/shared';

interface DriveCatalogSectionProps {
  state: UserStudyState;
  activeContestId: string;
  onAddCustomBook: (book: BookResource) => void;
  onToggleCompletedDriveId?: (id: string) => void;
  onToggleEnemUnitItem?: (id: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
}

type DriveSubView = 'meu-drive' | 'compartilhados' | 'cronograma-enem';

const TRACK_LABELS: Record<'all' | DriveTrack, string> = {
  all: 'Todos',
  concursos: 'Concursos',
  enem: 'ENEM',
  ita: 'ITA / IME',
  oab_direito: 'OAB / Direito',
};

const ENEM_TAG_OPTIONS: { id: string; label: string }[] = [
  { id: 'all', label: 'Todas áreas' },
  { id: 'biologia', label: 'Biologia' },
  { id: 'matematica', label: 'Matemática' },
  { id: 'fisica', label: 'Física' },
  { id: 'quimica', label: 'Química' },
  { id: 'historia', label: 'História' },
  { id: 'geografia', label: 'Geografia' },
  { id: 'filosofia', label: 'Filosofia' },
  { id: 'sociologia', label: 'Sociologia' },
  { id: 'portugues', label: 'Português' },
  { id: 'literatura', label: 'Literatura' },
  { id: 'lingua-estrangeira', label: 'Língua Estrangeira' },
];

export const DriveCatalogSection: React.FC<DriveCatalogSectionProps> = ({
  state,
  activeContestId,
  onAddCustomBook,
  onToggleCompletedDriveId,
  onToggleEnemUnitItem,
  onGoToQuestions,
}) => {
  const defaultTrack: 'all' | DriveTrack =
    activeContestId.includes('enem')
      ? 'enem'
      : activeContestId.includes('ita')
        ? 'ita'
        : activeContestId.includes('oab')
          ? 'oab_direito'
          : 'all';

  const [subView, setSubView] = useState<DriveSubView>(
    activeContestId.includes('enem') ? 'cronograma-enem' : 'meu-drive'
  );
  const [track, setTrack] = useState<'all' | DriveTrack>(defaultTrack);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [enemTag, setEnemTag] = useState('all');
  const [enemOnlyPending, setEnemOnlyPending] = useState(false);
  const [expandedUnit, setExpandedUnit] = useState<number>(1);
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<DriveCatalogItem | null>(null);

  const previewRef = useRef<HTMLDialogElement>(null);
  const previewTitleId = useId();

  useEffect(() => {
    const dlg = previewRef.current;
    if (!dlg) return;
    if (previewItem && !dlg.open) dlg.showModal();
    else if (!previewItem && dlg.open) dlg.close();
  }, [previewItem]);

  useEffect(() => {
    const dlg = previewRef.current;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) return;
    const onPointerDown = (event: MouseEvent) => {
      if (event.target !== dlg) return;
      const rect = dlg.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dlg.close();
    };
    dlg.addEventListener('click', onPointerDown);
    return () => dlg.removeEventListener('click', onPointerDown);
  }, [previewItem]);

  const completedDrive = useMemo(() => new Set(state.completedDriveIds ?? []), [state.completedDriveIds]);
  const completedEnem = useMemo(() => new Set(state.completedEnemUnitItems ?? []), [state.completedEnemUnitItems]);

  const q = normalizeSearch(deferredQuery.trim());

  const filteredPersonal = useMemo(
    () =>
      PERSONAL_DRIVE_ITEMS.filter((item) => {
        if (track !== 'all' && item.track !== track) return false;
        if (!q) return true;
        const hay = normalizeSearch(`${item.title} ${item.collection} ${item.studySummary} ${SUBJECT_MAP[item.subjectId]?.name ?? ''}`);
        return hay.includes(q);
      }),
    [track, q]
  );

  const filteredCourses = useMemo(
    () =>
      GDC_STUDY_COURSES.filter((c) => {
        if (track !== 'all' && c.track !== track) return false;
        if (!q) return true;
        const hay = normalizeSearch(`${c.title} ${c.driveName} ${c.category} ${SUBJECT_MAP[c.subjectId]?.name ?? ''}`);
        return hay.includes(q);
      }),
    [track, q]
  );

  const filteredEnemUnits = useMemo(
    () =>
      ENEM_36_UNITS.map((u) => ({
        ...u,
        items: u.items.filter((it) => {
          if (enemTag !== 'all' && it.tag !== enemTag) return false;
          if (enemOnlyPending && completedEnem.has(it.id)) return false;
          if (!q) return true;
          return normalizeSearch(`${it.subjectLabel} ${it.topic} ${it.tag}`).includes(q);
        }),
      })).filter((u) => u.items.length > 0),
    [enemTag, enemOnlyPending, completedEnem, q]
  );

  const enemDoneCount = useMemo(
    () => ENEM_36_UNITS.reduce((acc, u) => acc + u.items.filter((it) => completedEnem.has(it.id)).length, 0),
    [completedEnem]
  );
  const enemDonePct = TOTAL_ENEM_UNIT_ITEMS > 0 ? Math.round((enemDoneCount / TOTAL_ENEM_UNIT_ITEMS) * 100) : 0;

  const getDriveUrl = (item: DriveCatalogItem) =>
    item.kind === 'folder'
      ? `https://drive.google.com/drive/folders/${item.driveId}`
      : `https://drive.google.com/file/d/${item.driveId}/view`;

  const saveToShelf = (item: DriveCatalogItem) => {
    const newBook: BookResource = {
      id: `drv-book-${item.id}`,
      subjectId: item.subjectId,
      title: item.title,
      author: `Google Drive • ${item.collection}`,
      type: item.kind === 'pdf' ? 'livro_referencia' : 'apostila',
      description: item.studySummary,
      url: getDriveUrl(item),
      offlineExcerpt: item.studySummary,
      offlineChapters: [
        {
          title: 'Resumo de Estudo (Offline)',
          content: `${item.studySummary}\n\nFonte verificada no seu Google Drive (${item.collection} • ID: ${item.driveId}).\nClique em "Texto Integral" acima quando estiver online para abrir o arquivo completo.`,
        },
      ],
    };
    onAddCustomBook(newBook);
    setSavedNoticeId(item.id);
    window.setTimeout(() => setSavedNoticeId((cur) => (cur === item.id ? null : cur)), 2500);
  };

  return (
    <div className="view-stack">
      <div className="card" style={{ display: 'grid', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Cloud size={18} color="var(--brand)" /> Drive &amp; Cursos Integrados
            </h2>
            <p className="page-sub">
              <strong>{PERSONAL_DRIVE_ITEMS.length} PDFs/pastas</strong> do seu Google Drive •{' '}
              <strong>{SHARED_DRIVE_HUBS.length} Drives Compartilhados</strong> ({GDC_STUDY_COURSES.length} cursos curados da planilha GDC) •{' '}
              <strong>{ENEM_36_UNITS.length} Unidades ENEM</strong> ({TOTAL_ENEM_UNIT_ITEMS} tópicos marcáveis).
            </p>
          </div>
          <span className="pill tabular">
            <CheckCircle2 size={14} /> {completedDrive.size} estudados
          </span>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Acervos do Google Drive" onKeyDown={handleTablistKeyDown}>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subView === 'meu-drive'} tabIndex={subView === 'meu-drive' ? 0 : -1}
            onClick={() => setSubView('meu-drive')}
          >
            Meu Drive ({PERSONAL_DRIVE_ITEMS.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subView === 'compartilhados'} tabIndex={subView === 'compartilhados' ? 0 : -1}
            onClick={() => setSubView('compartilhados')}
          >
            Cursos GDC ({GDC_STUDY_COURSES.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subView === 'cronograma-enem'} tabIndex={subView === 'cronograma-enem' ? 0 : -1}
            onClick={() => setSubView('cronograma-enem')}
          >
            Cronograma ENEM ({enemDoneCount}/{TOTAL_ENEM_UNIT_ITEMS})
          </button>
        </div>

        <div className="filter-bar">
          {subView !== 'cronograma-enem' ? (
            <div className="btn-row" role="group" aria-label="Filtrar por trilha">
              {(['all', 'concursos', 'enem', 'ita', 'oab_direito'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={track === t}
                  className={`btn btn-sm ${track === t ? 'btn-primary' : ''}`}
                  onClick={() => setTrack(t)}
                >
                  {TRACK_LABELS[t]}
                </button>
              ))}
            </div>
          ) : (
            <select
              className="select"
              value={enemTag}
              onChange={(e) => setEnemTag(e.target.value)}
              aria-label="Filtrar cronograma ENEM por matéria"
            >
              {ENEM_TAG_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
            />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder={
                subView === 'cronograma-enem'
                  ? 'Buscar assunto (ex: genética, óptica, revolução)...'
                  : 'Buscar apostila, livro, professor ou curso...'
              }
              aria-label="Buscar no Drive e nos cursos"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {subView === 'cronograma-enem' && (
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
              <input type="checkbox" checked={enemOnlyPending} onChange={(e) => setEnemOnlyPending(e.target.checked)} />
              Só pendentes
            </label>
          )}
        </div>
      </div>

      {/* ================= SUB-VIEW 1: MEU DRIVE ================= */}
      {subView === 'meu-drive' && (
        <div className="grid-2">
          {filteredPersonal.map((item) => {
            const done = completedDrive.has(item.id);
            const justSaved = savedNoticeId === item.id;
            const subjName = SUBJECT_MAP[item.subjectId]?.shortName ?? item.subjectId;
            return (
              <article key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="header-top-row" style={{ alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag" style={{ color: 'var(--brand)' }}>
                      {item.kind === 'folder' ? <FolderOpen size={12} /> : <FileText size={12} />} {item.sizeLabel}
                    </span>
                    <span className="tag">{TRACK_LABELS[item.track]}</span>
                    <span className="tag">{subjName}</span>
                  </div>
                  {done && (
                    <span className="tag" style={{ color: 'var(--success)' }}>
                      Estudado ✓
                    </span>
                  )}
                </div>

                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '0.98rem', lineHeight: 1.35, overflowWrap: 'break-word' }}>{item.title}</h3>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 6 }}>{item.collection}</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                    {item.studySummary}
                  </p>
                </div>

                <div className="btn-row" style={{ marginTop: 'auto' }}>
                  {item.kind !== 'folder' && (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setPreviewItem(item)}>
                      <Eye size={14} /> Ler PDF Aqui
                    </button>
                  )}
                  <a href={getDriveUrl(item)} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                    <ExternalLink size={13} /> Abrir no Drive
                  </a>
                  <button
                    type="button"
                    aria-pressed={justSaved}
                    className={`btn btn-sm ${justSaved ? 'btn-success' : ''}`}
                    onClick={() => saveToShelf(item)}
                  >
                    <BookMarked size={13} /> {justSaved ? 'Na Estante ✓' : '+ Estante'}
                  </button>
                  {onToggleCompletedDriveId && (
                    <button
                      type="button"
                      aria-pressed={done}
                      className={`btn btn-sm ${done ? 'btn-success' : ''}`}
                      onClick={() => onToggleCompletedDriveId(item.id)}
                    >
                      <CheckCircle2 size={13} /> {done ? 'Feito' : 'Estudado'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
          {filteredPersonal.length === 0 && (
            <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--muted)', padding: 28 }}>
              Nenhum item do Meu Drive corresponde ao filtro atual. Ajuste a busca ou a trilha para ver seus itens de novo.
            </div>
          )}
        </div>
      )}

      {/* ================= SUB-VIEW 2: DRIVES COMPARTILHADOS & GDC ================= */}
      {subView === 'compartilhados' && (
        <div className="view-stack">
          <section className="card" style={{ display: 'grid', gap: 10 }}>
            <h3 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <FolderOpen size={16} color="var(--brand)" /> 10 Drives Compartilhados Verificados
            </h3>
            <div className="grid-2">
              {SHARED_DRIVE_HUBS.map((hub) => (
                <div key={hub.id} className="subject-row-card" style={{ display: 'grid', gap: 6 }}>
                  <div className="header-top-row">
                    <strong style={{ fontSize: '0.9rem' }}>{hub.name}</strong>
                    <a href={hub.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                      <ExternalLink size={12} /> Abrir Hub
                    </a>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{hub.highlight}</span>
                  {hub.sublinks.length > 0 && (
                    <div className="btn-row">
                      {hub.sublinks.map((sl) => (
                        <a key={sl.url} href={sl.url} target="_blank" rel="noopener noreferrer" className="tag" style={{ textDecoration: 'none' }}>
                          {sl.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="card" style={{ display: 'grid', gap: 10 }}>
            <div className="header-top-row">
              <h3 className="section-h2">
                Catálogo Curado LISTA_CURSOS_GDC ({filteredCourses.length})
              </h3>
              <span className="tag">Concursos • ENEM • ITA • OAB</span>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {filteredCourses.map((course) => {
                const done = completedDrive.has(course.id);
                return (
                  <div key={course.id} className="subject-row-card" style={{ display: 'grid', gap: 6 }}>
                    <div className="header-top-row" style={{ alignItems: 'flex-start' }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span className="tag" style={{ color: 'var(--brand)' }}>{TRACK_LABELS[course.track]}</span>
                          <span className="tag">{course.driveName}</span>
                          <span className="tag">{SUBJECT_MAP[course.subjectId]?.shortName ?? course.category}</span>
                        </div>
                        <strong style={{ fontSize: '0.88rem', lineHeight: 1.35, display: 'block', wordBreak: 'break-word' }}>
                          {course.title}
                        </strong>
                      </div>
                      <div className="btn-row">
                        <a href={course.driveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                          <ExternalLink size={12} /> Drive
                        </a>
                        {onToggleCompletedDriveId && (
                          <button
                            type="button"
                            aria-pressed={done}
                      className={`btn btn-sm ${done ? 'btn-success' : ''}`}
                            onClick={() => onToggleCompletedDriveId(course.id)}
                          >
                            <CheckCircle2 size={13} /> {done ? 'Concluído' : 'Marcar'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {filteredCourses.length === 0 && (
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.86rem' }}>
                  Nenhum curso encontrado para este filtro. Ajuste a busca para ver todos os cursos de novo.
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================= SUB-VIEW 3: CRONOGRAMA ENEM (36 UNIDADES) ================= */}
      {subView === 'cronograma-enem' && (
        <div className="view-stack">
          <div className="card" style={{ display: 'grid', gap: 10 }}>
            <div className="header-top-row">
              <div>
                <h3 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={16} color="var(--brand)" /> Cronograma Completo ENEM — 36 Unidades do Drive
                </h3>
                <p className="page-sub">
                  Importado do seu arquivo oficial <code>Cronograma Completo — ENEM</code> no Google Drive. Seu progresso fica salvo offline e sincroniza com a nuvem.
                </p>
              </div>
              <strong className="pill tabular">
                {enemDoneCount}/{TOTAL_ENEM_UNIT_ITEMS} ({enemDonePct}%)
              </strong>
            </div>
            <div className="progress-track" style={{ height: 10 }} role="progressbar" aria-label="Progresso do cronograma ENEM" aria-valuemin={0} aria-valuemax={100} aria-valuenow={enemDonePct}>
              <div className="progress-fill" style={{ width: `${enemDonePct}%`, background: 'var(--success)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {filteredEnemUnits.map((unit) => {
              const unitDone = unit.items.filter((it) => completedEnem.has(it.id)).length;
              const isOpen = q.length > 0 || enemTag !== 'all' || expandedUnit === unit.unit;
              return (
                <section key={unit.unit} className="card" style={{ display: 'grid', gap: 10 }}>
                  <button
                    type="button"
                    className="btn"
                    style={{
                      width: '100%',
                      justifyContent: 'space-between',
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                    }}
                    onClick={() => setExpandedUnit((cur) => (cur === unit.unit ? 0 : unit.unit))}
                    aria-expanded={isOpen}
                    aria-controls={`drive-unit-${unit.unit}`}
                  >
                    <strong style={{ minWidth: 0, textAlign: 'left', overflowWrap: 'break-word' }}>{unit.title}</strong>
                    <span className="tag tabular">
                      {unitDone}/{unit.items.length} concluídos {isOpen ? '▲' : '▼'}
                    </span>
                  </button>

                  {isOpen && (
                    <div id={`drive-unit-${unit.unit}`} style={{ display: 'grid', gap: 8 }}>
                      {unit.items.map((it) => {
                        const checked = completedEnem.has(it.id);
                        return (
                          <div key={it.id} className="subject-row-card" style={{ padding: '10px 12px' }}>
                            <div className="header-top-row" style={{ gap: 10, alignItems: 'center' }}>
                              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', flex: 1, minWidth: 0 }}>
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => onToggleEnemUnitItem?.(it.id)}
                                  style={{ marginTop: 3 }}
                                />
                                <span style={{ textDecoration: checked ? 'line-through' : 'none', opacity: checked ? 0.72 : 1, fontSize: '0.88rem', lineHeight: 1.4 }}>
                                  <strong>{it.subjectLabel}</strong> — {it.topic}{' '}
                                  <span className="tag" style={{ fontSize: '0.7rem', marginLeft: 4 }}>#{it.tag}</span>
                                </span>
                              </label>
                              <button
                                type="button"
                                className="btn btn-sm"
                                onClick={() => onGoToQuestions(it.subjectId)}
                                title={`Praticar questões de ${it.subjectLabel}`}
                              >
                                <HelpCircle size={13} /> Questões
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
            {filteredEnemUnits.length === 0 && (
              <div className="card" style={{ textAlign: 'center', color: 'var(--muted)', padding: 24 }}>
                Nenhum tópico do cronograma ENEM corresponde aos filtros selecionados. Ajuste os filtros para ver o cronograma completo.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= DIALOG NATIVO DE PRÉ-VISUALIZAÇÃO DE PDF DO DRIVE ================= */}
      <dialog
        ref={previewRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby={previewTitleId}
        style={{ width: 'min(960px, calc(100vw - 24px))', maxWidth: 'calc(100vw - 24px)', padding: 0 }}
        onClose={() => setPreviewItem(null)}
      >
        {previewItem && (
          <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100dvh - 32px)' }}>
            <div className="dialog-head" style={{ gap: 10 }}>
              <div style={{ minWidth: 0 }}>
                <h2 id={previewTitleId} style={{ fontSize: '1rem', margin: 0, lineHeight: 1.3, overflowWrap: 'break-word' }}>
                  {previewItem.title}
                </h2>
                <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                  {previewItem.collection} • {previewItem.sizeLabel}
                </div>
              </div>
              <div className="btn-row">
                <a
                  href={getDriveUrl(previewItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={13} /> Abrir no Drive
                </a>
                <button
                  type="button"
                  autoFocus
                  className="btn btn-sm"
                  onClick={() => previewRef.current?.close()}
                  aria-label="Fechar leitor"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="dialog-body" style={{ padding: 14, gap: 10 }}>
              <div className="callout-box" style={{ fontSize: '0.83rem', lineHeight: 1.5 }}>
                <strong>Resumo offline:</strong> {previewItem.studySummary}
              </div>
              <iframe
                src={`https://drive.google.com/file/d/${previewItem.driveId}/preview`}
                title={previewItem.title}
                style={{ width: '100%', height: 'min(65dvh, 720px)', border: '1px solid var(--border)', borderRadius: 10, background: '#fff' }}
                allow="autoplay"
              />
              <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--muted)' }}>
                Se o navegador bloquear o visualizador embutido ou você estiver sem internet, use <strong>Abrir no Drive</strong> ou salve o PDF em <strong>PDFs Offline</strong>.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};
