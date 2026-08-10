import React from 'react';
import { Mail, Phone, Briefcase } from 'lucide-react';
import './Cards.css';

export const EmployeeCard = ({ employee }) => {
  return (
    <div className="glass-card emp-card">
      <div className="emp-avatar">
        {employee.firstName ? employee.firstName.charAt(0) : 'E'}
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>
          {employee.firstName} {employee.lastName}
        </h4>
        <div style={{ fontSize: '0.8rem', color: 'var(--primary-500)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', margin: '0.2rem 0' }}>
          <Briefcase size={14} /> {employee.designation || 'Team Member'}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '0.75rem' }}>
          <span><Mail size={12} /> {employee.email}</span>
          {employee.phone && <span><Phone size={12} /> {employee.phone}</span>}
        </div>
      </div>
    </div>
  );
};
