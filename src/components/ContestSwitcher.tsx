import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronDown, Check } from 'lucide-react';
import type { ContestProfile } from '../types';
import { ContestEmblem } from './ContestEmblem';
import { getContestTheme } from '../data/contestThemes';

interface ContestSwitcherProps {
  contests: ContestProfile[];
  activeContestId: string;
  onSelectContest: (contestId: string) => void;
  onManageContests: () => void;
  compact?: boolean;
}

/** Seletor recolhido no topo da navegação; a lista só aparece quando o usuário abre. */
export const ContestSwitcher: React.FC<ContestSwitcherProps> = ({
  contests,
  activeContestId,
  onSelectContest,
  onManageContests,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menuPoint, setMenuPoint] = useState({ left: 0, top: 0 });
  const active = contests.find((contest) => contest.id === activeContestId) ?? contests[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!active) return null;
  const theme = getContestTheme(active);

  return (
    <div ref={rootRef} className={`contest-switcher ${compact ? 'is-compact' : ''} ${open ? 'is-open' : ''}`}>
      <button
        ref={triggerRef}
        type="button"
        className="contest-switcher-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Trocar concurso. Concurso atual: ${active.name}`}
        title="Clique para trocar de concurso"
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          const bounds = triggerRef.current?.getBoundingClientRect();
          if (bounds && !compact) {
            setMenuPoint({ left: Math.max(8, Math.min(bounds.left, window.innerWidth - 348)), top: bounds.bottom + 6 });
          }
          setOpen(true);
        }}
      >
        <ContestEmblem themeKey={theme.themeKey} size={compact ? 30 : 34} label={active.name} />
        <span className="contest-switcher-current">
          <strong>{active.name}</strong>
          <small>Trocar concurso</small>
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        <div
          className="contest-switcher-menu"
          role="menu"
          aria-label="Trocar concurso"
          style={!compact ? { left: menuPoint.left, top: menuPoint.top } : undefined}
        >
          <div className="contest-switcher-menu-title">Meus concursos</div>
          <div className="contest-switcher-options">
            {contests.map((contest) => {
              const contestTheme = getContestTheme(contest);
              const selected = contest.id === activeContestId;
              return (
                <button
                  key={contest.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  className={`contest-switcher-option ${selected ? 'is-active' : ''}`}
                  onClick={() => {
                    if (!selected) onSelectContest(contest.id);
                    setOpen(false);
                  }}
                >
                  <ContestEmblem themeKey={contestTheme.themeKey} size={25} label={contest.name} />
                  <span className="contest-switcher-current">
                    <strong>{contest.name}</strong>
                    <small>{contest.orgao} · {contest.banca}</small>
                  </span>
                  {selected && <Check size={16} aria-label="Selecionado" />}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="contest-switcher-manage"
            onClick={() => {
              setOpen(false);
              onManageContests();
            }}
          >
            <Award size={15} /> Gerenciar concursos
          </button>
        </div>
      )}
    </div>
  );
};
