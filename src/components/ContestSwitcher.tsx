import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menuPoint, setMenuPoint] = useState({ left: 0, top: 0 });
  const active = contests.find((contest) => contest.id === activeContestId) ?? contests[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Não deixa o Escape fechar também o <dialog> do drawer.
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    // Menu desktop é fixed com ponto calculado na abertura: rolar a página
    // ou girar/redimensionar descolava o menu do gatilho. Fecha (o inline
    // do drawer rola junto, então só o portal precisa disso).
    const onViewportChange = () => {
      if (!compact) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange);
    };
  }, [open, compact]);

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
        title={active.name}
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          const bounds = triggerRef.current?.getBoundingClientRect();
          if (bounds) {
            const menuWidth = Math.min(340, window.innerWidth - 16);
            const menuHeight = Math.min(window.innerHeight - 16, window.innerHeight * 0.52 + 120);
            setMenuPoint({
              left: Math.max(8, Math.min(bounds.left, window.innerWidth - menuWidth - 8)),
              top: Math.max(8, Math.min(bounds.bottom + 6, window.innerHeight - menuHeight - 8)),
            });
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

      {open && (() => {
        const menu = (
        <div
          ref={menuRef}
          className={`contest-switcher-menu${compact ? ' is-compact is-inline' : ''}`}
          role="menu"
          aria-label="Trocar concurso"
          onKeyDown={(event) => {
            if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
            const items = Array.from(
              menuRef.current?.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]') ?? []
            );
            if (items.length === 0) return;
            event.preventDefault();
            const current = items.indexOf(document.activeElement as HTMLButtonElement);
            const next =
              event.key === 'Home'
                ? 0
                : event.key === 'End'
                  ? items.length - 1
                  : event.key === 'ArrowDown'
                    ? (current + 1) % items.length
                    : (current - 1 + items.length) % items.length;
            items[next]?.focus();
          }}
          style={compact ? undefined : { left: menuPoint.left, top: menuPoint.top }}
        >
          <div className="contest-switcher-menu-title">Meus concursos</div>
          <div className="contest-switcher-options">
            {contests.map((contest) => {
              const contestTheme = getContestTheme(contest);
              const selected = contest.id === active.id;
              return (
                <button
                  key={contest.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  className={`contest-switcher-option ${selected ? 'is-active' : ''}`}
                  title={`${contest.name} — ${contest.orgao} · ${contest.banca}`}
                  onClick={() => {
                    if (!selected) onSelectContest(contest.id);
                    setOpen(false);
                    // O botão focado desmonta com o menu: foco volta ao gatilho.
                    triggerRef.current?.focus();
                  }}
                >
                  <ContestEmblem themeKey={contestTheme.themeKey} size={25} label={contest.name} />
                  <span className="contest-switcher-current">
                    <strong>{contest.name}</strong>
                    <small>{contest.orgao} · {contest.banca}</small>
                  </span>
                  {selected && <Check size={16} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            role="menuitem"
            className="contest-switcher-manage"
            onClick={() => {
              setOpen(false);
              // Foco no gatilho antes de abrir o diálogo: é ele que o
              // useModalDialog captura p/ devolver o foco ao fechar.
              triggerRef.current?.focus();
              onManageContests();
            }}
          >
            <Award size={15} aria-hidden="true" /> Gerenciar concursos
          </button>
        </div>
        );
        // Dentro do drawer (<dialog> modal, top layer) o portal para o body
        // ficaria atrás do backdrop: renderiza inline. No desktop, portal.
        return compact ? menu : createPortal(menu, document.body);
      })()}
    </div>
  );
};
