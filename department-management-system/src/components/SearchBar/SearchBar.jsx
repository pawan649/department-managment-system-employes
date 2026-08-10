import React from 'react';
import { Search } from 'lucide-react';

export const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
      <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '0.65rem 1rem 0.65rem 2.75rem',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-glass)',
          borderRadius: 'var(--radius-md)',
          color: 'var(--text-main)',
          outline: 'none',
          fontSize: '0.9rem'
        }}
      />
    </div>
  );
};
