import React, { useId } from 'react';
import { ContestThemeKey } from '../data/contestThemes';

interface ContestEmblemProps {
  themeKey: ContestThemeKey;
  size?: number;
  className?: string;
  label?: string;
}

export const ContestEmblem: React.FC<ContestEmblemProps> = ({
  themeKey,
  size = 40,
  className,
  label,
}) => {
  // Decorativo em todos os usos (o nome do concurso está em texto ao lado):
  // role="img" + aria-label fazia o leitor de tela anunciar o nome 2x.
  // `label` segue aceito por compatibilidade, mas não é anunciado.
  void label;
  // Ids de gradiente únicos por instância: o mesmo emblema aparece várias
  // vezes na tela (topbar, dashboard, menu) e url(#id) resolvia sempre para
  // a primeira cópia — se ela desmontasse, o gradiente sumia das demais.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const grad = (name: string) => `emblem-${name}-${uid}`;
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    className,
    'aria-hidden': true as const,
    focusable: false as const,
    style: { display: 'block', flexShrink: 0, borderRadius: size >= 40 ? 12 : 9 },
  };

  if (themeKey === 'iprev') {
    // Escudo esmeralda + azulejo colonial maranhense em ouro
    return (
      <svg {...props}>
        <defs>
          <linearGradient id={grad('iprev-bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill={`url(#${grad('iprev-bg')})`} />
        <path d="M8 8h48v48H8z" fill="none" stroke="#5eead4" strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M32 10 L50 18 V33 C50 44 41 51 32 55 C23 51 14 44 14 33 V18 Z" fill="#0d9488" stroke="#fbbf24" strokeWidth="2.5" />
        <path d="M32 19 L41 28 L32 37 L23 28 Z" fill="none" stroke="#fef3c7" strokeWidth="2.2" />
        <circle cx="32" cy="28" r="4.2" fill="#fbbf24" />
        <path d="M22 41 Q32 46 42 41" fill="none" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (themeKey === 'ibge') {
    // Globo cartográfico + rosa dos ventos + barras estatísticas
    return (
      <svg {...props}>
        <defs>
          <linearGradient id={grad('ibge-bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="12" fill={`url(#${grad('ibge-bg')})`} />
        <circle cx="32" cy="30" r="18" fill="#0284c7" fillOpacity="0.35" stroke="#7dd3fc" strokeWidth="2" />
        <ellipse cx="32" cy="30" rx="8.5" ry="18" fill="none" stroke="#bae6fd" strokeWidth="1.5" />
        <path d="M14 30h36M17 21h30M17 39h30" stroke="#bae6fd" strokeWidth="1.3" opacity="0.8" />
        <path d="M32 8 L35 17 L32 15 L29 17 Z" fill="#fb923c" />
        <rect x="19" y="47" width="5" height="9" rx="1.5" fill="#fb923c" />
        <rect x="27" y="43" width="5" height="13" rx="1.5" fill="#38bdf8" />
        <rect x="35" y="40" width="5" height="16" rx="1.5" fill="#fef08a" />
        <rect x="43" y="45" width="5" height="11" rx="1.5" fill="#7dd3fc" />
      </svg>
    );
  }

  if (themeKey === 'enem') {
    // Prisma aurora acadêmico com capelo / estrela
    return (
      <svg {...props}>
        <defs>
          <linearGradient id={grad('enem-bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="55%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${grad('enem-bg')})`} />
        <polygon points="32,12 52,23 32,34 12,23" fill="#ffffff" fillOpacity="0.95" />
        <path d="M20 28 V40 C20 44 26 47 32 47 C38 47 44 44 44 40 V28" fill="none" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
        <path d="M51 24 V39" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="51" cy="41" r="3" fill="#fde047" />
        <polygon points="32,19 33.8,22.8 38,23.4 35,26.2 35.8,30.2 32,28.2 28.2,30.2 29,26.2 26,23.4 30.2,22.8" fill="#6366f1" />
      </svg>
    );
  }

  if (themeKey === 'ita') {
    // Asa delta supersônica + órbita sobre blueprint aeroespacial
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="8" fill="#071229" />
        <path d="M0 16h64M0 32h64M0 48h64M16 0v64M32 0v64M48 0v64" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="1" />
        <ellipse cx="32" cy="34" rx="23" ry="9" transform="rotate(-24 32 34)" fill="none" stroke="#06b6d4" strokeWidth="1.8" strokeDasharray="4 3" />
        <polygon points="32,11 49,47 32,39 15,47" fill="#1d4ed8" stroke="#38bdf8" strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="32,11 49,47 32,39" fill="#06b6d4" fillOpacity="0.32" />
        <path d="M32 15v24" stroke="#e0f2fe" strokeWidth="2" />
        <circle cx="48" cy="21" r="2.8" fill="#fbbf24" />
      </svg>
    );
  }

  if (themeKey === 'oab') {
    // Balança da Justiça em latão dourado sobre borgonha editorial
    return (
      <svg {...props}>
        <defs>
          <linearGradient id={grad('oab-bg')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="10" fill={`url(#${grad('oab-bg')})`} />
        <rect x="6" y="6" width="52" height="52" rx="7" fill="none" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M32 14v33M21 48h22M16 21h32" stroke="#fcd34d" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M18 21 L12 34 H24 Z" fill="none" stroke="#fde68a" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M46 21 L40 34 H52 Z" fill="none" stroke="#fde68a" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M11 34 Q18 39 25 34 M39 34 Q46 39 53 34" fill="#fbbf24" fillOpacity="0.85" />
        <circle cx="32" cy="14" r="3" fill="#fde68a" />
      </svg>
    );
  }

  if (themeKey === 'tribunal') {
    // Colunata judicial púrpura e ouro
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="12" fill="#4c1d95" />
        <polygon points="32,12 52,22 12,22" fill="#fbbf24" />
        <rect x="16" y="25" width="5" height="20" rx="1.5" fill="#ede9fe" />
        <rect x="29.5" y="25" width="5" height="20" rx="1.5" fill="#ede9fe" />
        <rect x="43" y="25" width="5" height="20" rx="1.5" fill="#ede9fe" />
        <rect x="12" y="47" width="40" height="5" rx="2" fill="#fbbf24" />
      </svg>
    );
  }

  if (themeKey === 'controle') {
    // Escudo de auditoria e lupa fiscal
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="12" fill="#1e3a8a" />
        <circle cx="29" cy="29" r="14" fill="#1d4ed8" stroke="#2dd4bf" strokeWidth="3" />
        <path d="M22 30 l5 5 l10-11" fill="none" stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 40 L52 52" stroke="#2dd4bf" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (themeKey === 'transito') {
    // Rodovia + sinalização em âmbar e azul
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="12" fill="#0369a1" />
        <polygon points="32,10 54,32 32,54 10,32" fill="#f59e0b" stroke="#fef3c7" strokeWidth="2.5" />
        <polygon points="27,45 30,20 34,20 37,45" fill="#0f172a" />
        <path d="M32 23v4M32 31v4M32 39v4" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (themeKey === 'bancario') {
    // Diamante/trama geométrica bancária azul e ouro
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="12" fill="#1e3a8a" />
        <path d="M32 10 L52 32 L32 54 L12 32 Z" fill="#facc15" />
        <path d="M32 19 L43 32 L32 45 L21 32 Z" fill="#1e3a8a" />
        <path d="M27 25 L37 39 M37 25 L27 39" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (themeKey === 'previdencia') {
    // Folha/mãos de proteção previdenciária em verde e turquesa
    return (
      <svg {...props}>
        <rect width="64" height="64" rx="14" fill="#065f46" />
        <circle cx="32" cy="24" r="9" fill="#5eead4" />
        <path d="M14 48 C18 35 46 35 50 48" fill="none" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 36 V50" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: BCB — Institucional Soberano (colunata dourada sobre navy real)
  return (
    <svg {...props}>
      <defs>
        <linearGradient id={grad('bcb-bg')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f4c81" />
          <stop offset="100%" stopColor="#072238" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="13" fill={`url(#${grad('bcb-bg')})`} />
      <rect x="5" y="5" width="54" height="54" rx="10" fill="none" stroke="#f7d16c" strokeOpacity="0.45" strokeWidth="1.4" />
      <polygon points="32,12 52,23 12,23" fill="#f7d16c" />
      <rect x="16" y="26" width="5.5" height="19" rx="1.5" fill="#e0f2fe" />
      <rect x="25.5" y="26" width="5.5" height="19" rx="1.5" fill="#e0f2fe" />
      <rect x="35" y="26" width="5.5" height="19" rx="1.5" fill="#e0f2fe" />
      <rect x="44.5" y="26" width="5.5" height="19" rx="1.5" fill="#e0f2fe" />
      <rect x="12" y="47" width="40" height="4.5" rx="2" fill="#f7d16c" />
    </svg>
  );
};
