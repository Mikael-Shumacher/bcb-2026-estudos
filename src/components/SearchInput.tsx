import React from 'react';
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
export const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, placeholder, ariaLabel, className }) => (
  <div className={`search-field${className ? ` ${className}` : ''}`}>
    <Search size={15} className="search-field-icon" aria-hidden="true" />
    <input
      type="search"
      className="input"
      placeholder={placeholder}
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    {value && (
      <button
        type="button"
        className="search-field-clear"
        aria-label="Limpar busca"
        onClick={() => onChange('')}
      >
        <X size={14} />
      </button>
    )}
  </div>
);
