import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Brain,
  Cloud,
  Flame,
  HelpCircle,
  Moon,
  Play,
  Scale,
  Search,
  Settings,
  Timer,
  Video,
  X,
} from 'lucide-react';
import type {
  BookResource,
  ContestConfig,
  ContestProfile,
  MainSection,
  StudyArticle,
  SubjectId,
  VideoLesson,
} from '../types';
import type { VadeLaw } from '../data/vadeMecum';
import { ARTICLE_INDEX } from '../data/materialsIndex';
import { matchesSearchTokens, normalizeSearch, searchTokens } from '../services/shared';
import type { NavigateOptions } from '../services/recommendation';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  contests: ContestProfile[];
  activeContestId: string;
  contestConfig: ContestConfig;
  pomoRunning: boolean;
  onNavigate: (section: MainSection, subjectFilter?: SubjectId, topicId?: string, opts?: NavigateOptions) => void;
  onOpenSimulados: () => void;
  onOpenFlashcards: () => void;
  onOpenStudyLibrary: (subjectId: SubjectId | 'redacao', topicId?: string) => void;
  onOpenVadeMecum: (lawId?: string) => void;
  onSelectContest: (contestId: string) => void;
  onTogglePomodoro: () => void;
  onCycleTheme: () => void;
  onOpenSync: () => void;
  onOpenSettings: () => void;
}

interface PaletteItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  keywords: string;
  /** Haystack já normalizado: calculado uma vez, não a cada tecla. */
  searchText: string;
  icon: React.ReactNode;
  run: () => void;
}

/**
 * Acervo pesado da busca (apostilas completas, livros, vídeos e leis).
 *
 * Antes, a paleta importava studyLibrary + vadeMecum estaticamente: abrir
 * o Ctrl+K pela primeira vez baixava ~882 kB gzip de apostilas + ~28 kB
 * gzip de leis ANTES de o diálogo aparecer. Agora o diálogo abre na hora
 * com ações/concursos/tópicos e as apostilas pelo índice leve
 * (ARTICLE_INDEX, que já viaja no bundle inicial via App/EditalView), e o
 * acervo completo entra via dynamic import ao abrir — enriquecendo a
 * busca com subtítulo/tags das apostilas e somando livros, videoaulas e
 * leis. Os chunks são os mesmos das telas de estudo, então quem já abriu
 * a biblioteca não baixa nada de novo; offline, eles vêm do pacote
 * "Baixar para offline" (offlineCache inclui as telas de estudo).
 */
interface PaletteLibrary {
  articles: StudyArticle[];
  books: BookResource[];
  videos: VideoLesson[];
  laws: VadeLaw[];
}

let libraryPromise: Promise<PaletteLibrary> | null = null;

function loadPaletteLibrary(): Promise<PaletteLibrary> {
  if (!libraryPromise) {
    libraryPromise = Promise.all([
      import('../data/studyLibrary'),
      import('../data/vadeMecum'),
      import('../data/focusedStudyAdditions'),
    ]).then(
      ([library, vade, focused]) => ({
        articles: library.STUDY_ARTICLES,
        books: library.BOOK_RESOURCES,
        videos: [...library.INITIAL_VIDEOS, ...focused.FOCUSED_VIDEO_LESSONS],
        laws: vade.VADE_MECUM_LAWS,
      }),
      (error: unknown) => {
        // Falha (ex.: offline sem o pacote baixado) não pode envenenar o
        // cache: a próxima abertura tenta de novo.
        libraryPromise = null;
        throw error;
      }
    );
  }
  return libraryPromise;
}

type LibraryStatus = 'idle' | 'loading' | 'ready' | 'error';

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  contests,
  activeContestId,
  contestConfig,
  pomoRunning,
  onNavigate,
  onOpenSimulados,
  onOpenFlashcards,
  onOpenStudyLibrary,
  onOpenVadeMecum,
  onSelectContest,
  onTogglePomodoro,
  onCycleTheme,
  onOpenSync,
  onOpenSettings,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [activeIdx, setActiveIdx] = useState(0);
  const [library, setLibrary] = useState<PaletteLibrary | null>(null);
  const [libraryStatus, setLibraryStatus] = useState<LibraryStatus>('idle');
  // Só a navegação por teclado rola a lista: com o mouse, o hover num item
  // parcialmente visível disparava scrollIntoView e a lista "fugia" do cursor.
  const keyboardNavRef = useRef(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
      setQuery('');
      setActiveIdx(0);
      const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(focusTimer);
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open]);

  // Dynamic import ao abrir (não no carregamento da página nem no chunk da
  // paleta): a busca leve já responde enquanto o acervo completo chega.
  useEffect(() => {
    if (!open || library) return;
    let cancelled = false;
    setLibraryStatus('loading');
    loadPaletteLibrary().then(
      (loaded) => {
        if (cancelled) return;
        setLibrary(loaded);
        setLibraryStatus('ready');
      },
      () => {
        if (!cancelled) setLibraryStatus('error');
      }
    );
    return () => {
      cancelled = true;
    };
  }, [open, library]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = [];
    const seenIds = new Set<string>();
    const push = (item: Omit<PaletteItem, 'searchText'>) => {
      // Id repetido (tópico/artigo duplicado no acervo) quebra key do
      // React e o aria-activedescendant: fica a primeira ocorrência.
      if (seenIds.has(item.id)) return;
      seenIds.add(item.id);
      items.push({
        ...item,
        searchText: normalizeSearch(
          `${item.category} ${item.title} ${item.subtitle ?? ''} ${item.keywords}`
        ),
      });
    };

    push({
      id: 'act-simulado',
      category: 'Ações Rápidas',
      title: 'Iniciar Simulado Oficial',
      subtitle: `Provas e simulados de ${contestConfig.name.split('—')[0].trim()}`,
      keywords: 'simulado prova oficial cronometro',
      icon: <Award size={16} />,
      run: onOpenSimulados,
    });
    push({
      id: 'act-erros',
      category: 'Ações Rápidas',
      title: 'Treinar Caderno de Erros & Questões',
      subtitle: 'Abrir banco de questões e revisar erros',
      keywords: 'questoes erros caderno treino revisar',
      icon: <HelpCircle size={16} />,
      run: () => onNavigate('questoes'),
    });
    push({
      id: 'act-revisar',
      category: 'Ações Rápidas',
      title: 'Abrir Revisões & Checklist do Edital',
      subtitle: 'Acompanhar progresso por tópico',
      keywords: 'revisao agenda checklist edital',
      icon: <Flame size={16} />,
      run: () => onNavigate('revisar'),
    });
    push({
      id: 'act-flashcards',
      category: 'Ações Rápidas',
      title: 'Abrir Flashcards (SM-2)',
      subtitle: 'Repetição espaçada inteligente',
      keywords: 'flashcards cartoes sm2 revisao espacada',
      icon: <Brain size={16} />,
      run: onOpenFlashcards,
    });
    push({
      id: 'act-vade',
      category: 'Ações Rápidas',
      title: 'Abrir Vade Mecum Offline',
      subtitle: 'Leis secas anotáveis com dicas de prova',
      keywords: 'vade mecum leis seca legislacao cf88',
      icon: <Scale size={16} />,
      run: () => onOpenVadeMecum(),
    });
    push({
      id: 'act-pomo',
      category: 'Ações Rápidas',
      title: pomoRunning ? 'Pausar Pomodoro Global' : 'Iniciar Pomodoro Global',
      subtitle: 'Cronômetro de foco persistente entre abas',
      keywords: 'pomodoro timer foco pausa cronometro',
      icon: pomoRunning ? <Timer size={16} /> : <Play size={16} />,
      run: onTogglePomodoro,
    });
    push({
      id: 'act-theme',
      category: 'Ações Rápidas',
      title: 'Alternar Tema (Claro / Escuro / Sistema)',
      keywords: 'tema claro escuro dark light modo noturno',
      icon: <Moon size={16} />,
      run: onCycleTheme,
    });
    push({
      id: 'act-sync',
      category: 'Ações Rápidas',
      title: 'Sincronização na Nuvem (GitHub Gist / API)',
      keywords: 'sync nuvem github gist backup',
      icon: <Cloud size={16} />,
      run: onOpenSync,
    });
    push({
      id: 'act-settings',
      category: 'Ações Rápidas',
      title: 'Configurações & Backup (.json)',
      keywords: 'configuracoes backup exportar importar fonte',
      icon: <Settings size={16} />,
      run: onOpenSettings,
    });

    const todayIso = (() => {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    })();
    for (const c of contests) {
      const examValid = /^\d{4}-\d{2}-\d{2}$/.test(c.examDate);
      const examPast = examValid && c.examDate < todayIso;
      push({
        id: `contest-${c.id}`,
        category: 'Concursos',
        title: c.name,
        subtitle: !examValid
          ? `${c.banca} • Sem data de prova válida${c.id === activeContestId ? ' • Ativo' : ''}`
          : examPast
            ? `${c.banca} • Aguardando novo edital (última prova ${c.examDate.split('-').reverse().join('/')})${c.id === activeContestId ? ' • Ativo' : ''}`
            : `${c.banca} • Prova em ${c.examDate.split('-').reverse().join('/')}${c.id === activeContestId ? ' • Ativo' : ''}`,
        keywords: `${c.name} ${c.orgao} ${c.cargo} ${c.banca}`,
        icon: <Award size={16} />,
        run: () => onSelectContest(c.id),
      });
    }

    const activeSubjectIds = new Set<string>(contestConfig.subjects.map((s) => s.id));
    for (const s of contestConfig.subjects) {
      push({
        id: `subj-${s.id}`,
        category: 'Disciplinas do Edital',
        title: s.name,
        subtitle: s.examQuestions > 0
          ? `Ir para questões de ${s.shortName} (${s.examQuestions}q na prova)`
          : `Ir para questões de ${s.shortName} (edital sem divisão por matéria)`,
        keywords: `${s.name} ${s.shortName} questoes materia`,
        icon: <HelpCircle size={16} />,
        run: () => onNavigate('questoes', s.id),
      });
      for (const t of s.topics) {
        push({
          id: `topic-${t.id}`,
          category: 'Tópicos do Edital',
          title: `${s.shortName}: ${t.title}`,
          subtitle: `[${t.code}] Abrir no edital — conteúdo, vídeo e questões deste tópico`,
          keywords: `${s.name} ${s.shortName} ${t.code} ${t.title} ${t.details} edital estudar`,
          icon: <BookOpen size={16} />,
          run: () => onNavigate('revisar', s.id, t.id, { editalTopic: true }),
        });
      }
    }

    const byActiveSubject = <T extends { subjectId: string }>(list: readonly T[]): T[] =>
      [...list].sort((a, b) => {
        const aHit = activeSubjectIds.has(a.subjectId) ? 0 : 1;
        const bHit = activeSubjectIds.has(b.subjectId) ? 0 : 1;
        return aHit - bHit;
      });

    if (library) {
      for (const art of byActiveSubject(library.articles)) {
        push({
          id: `art-${art.id}`,
          category: 'Apostilas & Guias',
          title: art.title,
          subtitle: `${art.readTimeMin} min • ${activeSubjectIds.has(art.subjectId) ? 'Do edital ativo' : art.subjectId}`,
          keywords: `${art.title} ${art.subtitle} ${art.tags.join(' ')}`,
          icon: <BookOpen size={16} />,
          run: () => onOpenStudyLibrary(art.subjectId, art.topicId),
        });
      }
      for (const book of byActiveSubject(library.books)) {
        push({
          id: `book-${book.id}`,
          category: 'Livros & Materiais',
          title: book.title,
          subtitle: book.author,
          keywords: `${book.title} ${book.author} ${book.type} livro material`,
          icon: <BookMarked size={16} />,
          run: () => onOpenStudyLibrary(book.subjectId),
        });
      }
      for (const video of byActiveSubject(library.videos)) {
        push({
          id: `video-${video.id}`,
          category: 'Videoaulas',
          title: video.title,
          subtitle: `${video.channel} • ${video.durationHint}`,
          keywords: `${video.title} ${video.channel} ${video.topicTag} video aula`,
          icon: <Video size={16} />,
          run: () => onOpenStudyLibrary(video.subjectId, video.topicId),
        });
      }
      for (const law of library.laws) {
        push({
          id: `law-${law.id}`,
          category: 'Vade Mecum (Leis)',
          title: law.title,
          subtitle: law.shortTitle,
          keywords: `${law.title} ${law.shortTitle} ${law.contests}`,
          icon: <Scale size={16} />,
          run: () => onOpenVadeMecum(law.id),
        });
      }
    } else {
      // Índice leve (já no bundle inicial): apostilas acháveis pelo título
      // desde o primeiro instante, antes do acervo completo chegar — e
      // também se ele não puder ser baixado (offline sem o pacote).
      for (const art of byActiveSubject(ARTICLE_INDEX)) {
        push({
          id: `art-${art.id}`,
          category: 'Apostilas & Guias',
          title: art.title,
          subtitle: activeSubjectIds.has(art.subjectId) ? 'Do edital ativo' : art.subjectId,
          keywords: art.title,
          icon: <BookOpen size={16} />,
          run: () => onOpenStudyLibrary(art.subjectId, art.topicId),
        });
      }
    }

    return items;
  }, [
    activeContestId,
    contestConfig,
    contests,
    library,
    onCycleTheme,
    onNavigate,
    onOpenFlashcards,
    onOpenSettings,
    onOpenSimulados,
    onOpenStudyLibrary,
    onOpenSync,
    onOpenVadeMecum,
    onSelectContest,
    onTogglePomodoro,
    pomoRunning,
  ]);

  const { filtered, totalMatches } = useMemo(() => {
    const tokens = searchTokens(deferredQuery);
    if (tokens.length === 0) {
      return { filtered: allItems.slice(0, 26), totalMatches: allItems.length };
    }
    const matches = allItems.filter((it) => matchesSearchTokens(it.searchText, tokens));
    return { filtered: matches.slice(0, 35), totalMatches: matches.length };
  }, [allItems, deferredQuery]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  // Resultado que some sem a consulta mudar (acervo carrega, concurso
  // troca): índice ativo nunca pode apontar para fora da lista, senão o
  // Enter vira no-op e nenhum item aparece selecionado.
  useEffect(() => {
    setActiveIdx((i) => (filtered.length === 0 ? 0 : Math.min(i, filtered.length - 1)));
  }, [filtered.length]);

  useEffect(() => {
    if (!keyboardNavRef.current) return;
    keyboardNavRef.current = false;
    const el = listRef.current?.querySelector<HTMLButtonElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  const execute = (item: PaletteItem | undefined) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'PageDown' || e.key === 'PageUp') {
      e.preventDefault();
      keyboardNavRef.current = true;
      const step = e.key === 'PageDown' ? 8 : e.key === 'PageUp' ? -8 : e.key === 'ArrowDown' ? 1 : -1;
      setActiveIdx((i) =>
        filtered.length > 0 ? (i + step + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Home') {
      e.preventDefault();
      keyboardNavRef.current = true;
      setActiveIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      keyboardNavRef.current = true;
      setActiveIdx(Math.max(0, filtered.length - 1));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      execute(filtered[activeIdx]);
    }
  };

  // Group filtered items preserving order
  const grouped = useMemo(() => {
    const map = new Map<string, { item: PaletteItem; flatIdx: number }[]>();
    filtered.forEach((item, flatIdx) => {
      const list = map.get(item.category) ?? [];
      list.push({ item, flatIdx });
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <dialog
      ref={dialogRef}
      className="cmd-palette-dialog"
      aria-label="Busca rápida e comandos"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="cmd-input-row" onKeyDown={handleKeyDown}>
        <Search size={18} className="u-ink-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={grouped.length > 0}
          aria-controls="cmd-results-list"
          aria-activedescendant={filtered[activeIdx] ? `cmd-option-${filtered[activeIdx].id}` : undefined}
          aria-label="Buscar ação, concurso, matéria, apostila ou lei"
          maxLength={200}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
          className="cmd-search-input"
          placeholder="Buscar ação, concurso, matéria, apostila ou lei (Ctrl+K)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar busca">
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div ref={listRef} id="cmd-results-list" className="cmd-results" role="listbox" aria-label="Resultados da busca rápida">
        {grouped.length === 0 ? (
          <div className="cmd-empty" role="status">
            {libraryStatus === 'loading' ? (
              <span>
                Carregando apostilas, livros, vídeos e leis para completar a busca de
                &ldquo;{query}&rdquo;&hellip;
              </span>
            ) : (
              <>
                <span>
                  Nenhum resultado encontrado para &ldquo;{query}&rdquo;. Confira a grafia ou busque
                  por matéria, concurso ou ação.
                  {libraryStatus === 'error'
                    ? ' A biblioteca completa não pôde ser baixada (offline?) — a busca por título das apostilas continua disponível.'
                    : ''}
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setQuery('')}>
                  Limpar busca
                </button>
              </>
            )}
          </div>
        ) : (
          grouped.map(([category, entries]) => (
            <div key={category} className="cmd-group" role="group" aria-label={category}>
              <div className="cmd-group-label" aria-hidden="true">{category}</div>
              {entries.map(({ item, flatIdx }) => (
                <button
                  key={item.id}
                  id={`cmd-option-${item.id}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={flatIdx === activeIdx}
                  data-idx={flatIdx}
                  data-active={flatIdx === activeIdx ? 'true' : 'false'}
                  className="cmd-item"
                  title={item.subtitle ? `${item.title} — ${item.subtitle}` : item.title}
                  onMouseEnter={() => setActiveIdx(flatIdx)}
                  onClick={() => execute(item)}
                >
                  <span className="cmd-item-icon" aria-hidden="true">{item.icon}</span>
                  <span className="cmd-item-copy">
                    <span className="cmd-item-title">{item.title}</span>
                    {item.subtitle && <span className="cmd-item-sub">{item.subtitle}</span>}
                  </span>
                </button>
              ))}
            </div>
          ))
        )}
      </div>

      <span className="sr-only" role="status">
        {query
          ? filtered.length === 0
            ? 'Nenhum resultado para a busca.'
            : `${totalMatches} resultado${totalMatches === 1 ? '' : 's'} para a busca${totalMatches > filtered.length ? `, mostrando ${filtered.length}` : ''}.`
          : ''}
      </span>
      <div className="cmd-footer">
        <span><code>↑</code> <code>↓</code> navegar</span>
        <span><code>Enter</code> abrir</span>
        <span><code>Esc</code> fechar</span>
        {query && totalMatches > filtered.length && (
          <span role="status">Mostrando {filtered.length} de {totalMatches} — refine a busca</span>
        )}
        {libraryStatus === 'loading' && (
          <span role="status">Carregando apostilas, livros, vídeos e leis&hellip;</span>
        )}
        {libraryStatus === 'error' && (
          <span role="status">Biblioteca indisponível — busca por título ativa</span>
        )}
      </div>
    </dialog>
  );
};
