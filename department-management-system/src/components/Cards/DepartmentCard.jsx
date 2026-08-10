import React from 'react';
import { Users, MoreVertical, Building } from 'lucide-react';
import './Cards.css';

export const DepartmentCard = ({ department, onEdit, onDelete }) => {
  return (
    <div className="glass-card dept-card">
      <div className="dept-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-hover)', color: 'var(--primary-500)' }}>
            <Building size={20} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>{department.departmentName}</h4>
            <span className="dept-code-badge">{department.departmentCode}</span>
          </div>
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {department.description || 'No description provided.'}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border-glass)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Users size={16} /> {department.memberCount || 8} Members
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {onEdit && (
            <button onClick={() => onEdit(department)} style={{ background: 'none', border: 'none', color: 'var(--primary-500)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
              Edit
            </button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(department.id)} style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
