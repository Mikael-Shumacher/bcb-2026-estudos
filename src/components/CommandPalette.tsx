import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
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
  X,
} from 'lucide-react';
import { ContestConfig, ContestProfile, MainSection, SubjectId } from '../types';
import { STUDY_ARTICLES } from '../data/studyLibrary';
import { VADE_MECUM_LAWS } from '../data/vadeMecum';
import { normalizeSearch } from '../services/shared';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  contests: ContestProfile[];
  activeContestId: string;
  contestConfig: ContestConfig;
  pomoRunning: boolean;
  onNavigate: (section: MainSection, subjectFilter?: SubjectId, topicId?: string) => void;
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
  icon: React.ReactNode;
  run: () => void;
}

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
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = [
      {
        id: 'act-simulado',
        category: 'Ações Rápidas',
        title: 'Iniciar Simulado Oficial',
        subtitle: `Provas e simulados de ${contestConfig.name.split('—')[0].trim()}`,
        keywords: 'simulado prova oficial cronometro',
        icon: <Award size={16} />,
        run: onOpenSimulados,
      },
      {
        id: 'act-erros',
        category: 'Ações Rápidas',
        title: 'Treinar Caderno de Erros & Questões',
        subtitle: 'Abrir banco de questões e revisar erros',
        keywords: 'questoes erros caderno treino revisar',
        icon: <HelpCircle size={16} />,
        run: () => onNavigate('questoes'),
      },
      {
        id: 'act-revisar',
        category: 'Ações Rápidas',
        title: 'Abrir Revisões & Checklist do Edital',
        subtitle: 'Acompanhar progresso por tópico',
        keywords: 'revisao agenda checklist edital',
        icon: <Flame size={16} />,
        run: () => onNavigate('revisar'),
      },
      {
        id: 'act-flashcards',
        category: 'Ações Rápidas',
        title: 'Abrir Flashcards (SM-2)',
        subtitle: 'Repetição espaçada inteligente',
        keywords: 'flashcards cartoes sm2 revisao espacada',
        icon: <Brain size={16} />,
        run: onOpenFlashcards,
      },
      {
        id: 'act-vade',
        category: 'Ações Rápidas',
        title: 'Abrir Vade Mecum Offline',
        subtitle: 'Leis secas anotáveis com dicas de prova',
        keywords: 'vade mecum leis seca legislacao cf88',
        icon: <Scale size={16} />,
        run: () => onOpenVadeMecum(),
      },
      {
        id: 'act-pomo',
        category: 'Ações Rápidas',
        title: pomoRunning ? 'Pausar Pomodoro Global' : 'Iniciar Pomodoro Global',
        subtitle: 'Cronômetro de foco persistente entre abas',
        keywords: 'pomodoro timer foco pausa cronometro',
        icon: pomoRunning ? <Timer size={16} /> : <Play size={16} />,
        run: onTogglePomodoro,
      },
      {
        id: 'act-theme',
        category: 'Ações Rápidas',
        title: 'Alternar Tema (Claro / Escuro / Sistema)',
        keywords: 'tema claro escuro dark light modo noturno',
        icon: <Moon size={16} />,
        run: onCycleTheme,
      },
      {
        id: 'act-sync',
        category: 'Ações Rápidas',
        title: 'Sincronização na Nuvem (GitHub Gist / API)',
        keywords: 'sync nuvem github gist backup',
        icon: <Cloud size={16} />,
        run: onOpenSync,
      },
      {
        id: 'act-settings',
        category: 'Ações Rápidas',
        title: 'Configurações & Backup (.json)',
        keywords: 'configuracoes backup exportar importar fonte',
        icon: <Settings size={16} />,
        run: onOpenSettings,
      },
    ];

    for (const c of contests) {
      items.push({
        id: `contest-${c.id}`,
        category: 'Concursos',
        title: c.name,
        subtitle: `${c.banca} • Prova em ${c.examDate.split('-').reverse().join('/')}${c.id === activeContestId ? ' • Ativo' : ''}`,
        keywords: `${c.name} ${c.orgao} ${c.cargo} ${c.banca}`,
        icon: <Award size={16} />,
        run: () => onSelectContest(c.id),
      });
    }

    const activeSubjectIds = new Set<string>(contestConfig.subjects.map((s) => s.id));
    for (const s of contestConfig.subjects) {
      items.push({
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
        items.push({
          id: `topic-${t.id}`,
          category: 'Tópicos do Edital',
          title: `${s.shortName}: ${t.title}`,
          subtitle: `[${t.code}] Abrir questões deste tópico`,
          keywords: `${s.name} ${s.shortName} ${t.code} ${t.title} ${t.details}`,
          icon: <HelpCircle size={16} />,
          run: () => onNavigate('questoes', s.id, t.id),
        });
      }
    }

    const sortedArticles = [...STUDY_ARTICLES].sort((a, b) => {
      const aHit = activeSubjectIds.has(a.subjectId) ? 0 : 1;
      const bHit = activeSubjectIds.has(b.subjectId) ? 0 : 1;
      return aHit - bHit;
    });
    for (const art of sortedArticles) {
      items.push({
        id: `art-${art.id}`,
        category: 'Apostilas & Guias',
        title: art.title,
        subtitle: `${art.readTimeMin} min • ${activeSubjectIds.has(art.subjectId) ? 'Do edital ativo' : art.subjectId}`,
        keywords: `${art.title} ${art.subtitle} ${art.tags.join(' ')}`,
        icon: <BookOpen size={16} />,
        run: () => onOpenStudyLibrary(art.subjectId, art.topicId),
      });
    }

    for (const law of VADE_MECUM_LAWS) {
      items.push({
        id: `law-${law.id}`,
        category: 'Vade Mecum (Leis)',
        title: law.title,
        subtitle: law.shortTitle,
        keywords: `${law.title} ${law.shortTitle} ${law.contests}`,
        icon: <Scale size={16} />,
        run: () => onOpenVadeMecum(law.id),
      });
    }

    return items;
  }, [
    activeContestId,
    contestConfig,
    contests,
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

  const filtered = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) {
      return allItems.slice(0, 26);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter((it) => {
        const hay = normalizeSearch(`${it.category} ${it.title} ${it.subtitle ?? ''} ${it.keywords}`);
        return tokens.every((tk) => hay.includes(tk));
      })
      .slice(0, 35);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLButtonElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  const execute = (item: PaletteItem | undefined) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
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
        <Search size={18} className="u-ink-muted" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={grouped.length > 0}
          aria-controls="cmd-results-list"
          aria-activedescendant={filtered[activeIdx] ? `cmd-option-${filtered[activeIdx].id}` : undefined}
          aria-label="Buscar ação, concurso, matéria, apostila ou lei"
          className="cmd-search-input"
          placeholder="Buscar ação, concurso, matéria, apostila ou lei (Ctrl+K)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" className="btn btn-sm" onClick={onClose} aria-label="Fechar busca">
          <X size={15} />
        </button>
      </div>

      <div ref={listRef} id="cmd-results-list" className="cmd-results" role="listbox" aria-label="Resultados da busca rápida">
        {grouped.length === 0 ? (
          <div className="cmd-empty">
            <span>Nenhum resultado encontrado para &ldquo;{query}&rdquo;. Confira a grafia ou busque por matéria, concurso ou ação.</span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setQuery('')}>
              Limpar busca
            </button>
          </div>
        ) : (
          grouped.map(([category, entries]) => (
            <div key={category} className="cmd-group">
              <div className="cmd-group-label">{category}</div>
              {entries.map(({ item, flatIdx }) => (
                <button
                  key={item.id}
                  id={`cmd-option-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={flatIdx === activeIdx}
                  data-idx={flatIdx}
                  data-active={flatIdx === activeIdx ? 'true' : 'false'}
                  className="cmd-item"
                  onMouseEnter={() => setActiveIdx(flatIdx)}
                  onClick={() => execute(item)}
                >
                  <span className="cmd-item-icon">{item.icon}</span>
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

      <div className="cmd-footer">
        <span><code>↑</code> <code>↓</code> navegar</span>
        <span><code>Enter</code> abrir</span>
        <span><code>Esc</code> fechar</span>
      </div>
    </dialog>
  );
};
