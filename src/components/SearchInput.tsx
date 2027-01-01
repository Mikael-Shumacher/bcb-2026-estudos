import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  /** Rótulo acessível (o placeholder sozinho não basta). */
  ariaLabel: string;
  className?: string;
}

/**
 * Campo de busca compartilhado: lupa à esquerda e botão de limpar
 * (aparece só com texto). Substitui o padrão inline repetido nas views.
 */
export const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, placeholder, ariaLabel, className }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  // Limpar desmonta o botão focado: sem devolver o foco, ele cai no <body>
  // e o teclado virtual fecha no meio da busca.
  const clear = () => {
    onChange('');
    inputRef.current?.focus();
  };
  return (
    <div className={`search-field${className ? ` ${className}` : ''}`}>
      <Search size={15} className="search-field-icon" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        className="input"
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={value}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="search"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            clear();
          }
        }}
      />
      {value && (
        <button
          type="button"
          className="search-field-clear"
          aria-label="Limpar busca"
          onClick={clear}
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
