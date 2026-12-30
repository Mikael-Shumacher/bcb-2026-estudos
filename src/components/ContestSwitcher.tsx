import React from 'react';
import { Award, ChevronRight, X, ArrowLeftRight } from 'lucide-react';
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

/**
 * Seletor de concurso compacto e organizado.
 * Mostra o concurso ativo destacado + lista rápida dos demais para trocar com um clique.
 */
export const ContestSwitcher: React.FC<ContestSwitcherProps> = ({
  contests,
  activeContestId,
  onSelectContest,
  onManageContests,
  compact = false,
}) => {
  const active = contests.find((c) => c.id === activeContestId) ?? contests[0];
  const others = contests.filter((c) => c.id !== activeContestId);

  if (compact) {
    return (
      <div className="contest-switcher-compact" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
          <ContestEmblem themeKey={getContestTheme(active).themeKey} size={26} label={active.name} />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                color: 'var(--text)',
              }}
            >
              {active.name}
            </div>
            <div
              style={{
                fontSize: '0.7rem',
                color: 'var(--muted)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {getContestTheme(active).themeName} • {active.banca}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-sm"
          onClick={onManageContests}
          title="Trocar ou adicionar concursos"
          style={{
            background: 'color-mix(in srgb, var(--brand) 12%, transparent)',
            color: 'var(--brand)',
            border: '1px solid color-mix(in srgb, var(--brand) 25%, transparent)',
          }}
        >
          <ArrowLeftRight size={13} /> Trocar Concurso
        </button>
      </div>
    );
  }

  return (
    <div className="contest-switcher-panel" style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ContestEmblem themeKey={getContestTheme(active).themeKey} size={34} label={active.name} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                color: 'var(--text)',
              }}
            >
              {active.name}
            </div>
            <div
              style={{
                fontSize: '0.72rem',
                color: 'var(--muted)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {active.orgao} • {active.cargo} • Banca {active.banca}
            </div>
          </div>
        </div>
        <span className="tag" style={{ background: 'color-mix(in srgb, var(--success) 15%, transparent)', color: 'var(--success)' }}>
          Ativo
        </span>
      </div>

      {others.length > 0 && (
        <>
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--muted)',
              marginBottom: 4,
            }}
          >
            Trocar rapidamente para
          </div>
          <div className="contest-switcher-list" style={{ display: 'grid', gap: 6 }}>
            {others.map((c) => {
              const theme = getContestTheme(c);
              return (
                <button
                  key={c.id}
                  type="button"
                  className="contest-switcher-item"
                  onClick={() => onSelectContest(c.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    cursor: 'pointer',
                    transition: 'all 0.14s ease',
                  }}
                >
                  <ContestEmblem themeKey={theme.themeKey} size={24} label={c.name} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        color: 'var(--text)',
                      }}
                    >
                      {c.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--muted)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.orgao} • {c.banca}
                    </div>
                  </div>
                  <ChevronRight size={12} style={{ color: 'var(--muted)' }} />
                </button>
              );
            })}
          </div>
        </>
      )}

      <div style={{ marginTop: 4 }}>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={onManageContests}
          style={{ width: '100%', fontSize: '0.8rem' }}
        >
          <Award size={13} /> Gerenciar concursos
        </button>
      </div>
    </div>
  );
};
