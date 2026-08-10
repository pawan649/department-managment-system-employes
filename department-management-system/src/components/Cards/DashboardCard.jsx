import React from 'react';
import './Cards.css';

export const DashboardCard = ({ title, value, subtitle, icon, color = 'var(--primary-500)' }) => {
  return (
    <div className="glass-card dashboard-card">
      <div className="dashboard-card-icon" style={{ background: color, boxShadow: `0 0 20px ${color}66` }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.2rem 0' }}>{value}</div>
        {subtitle && <div style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>{subtitle}</div>}
      </div>
    </div>
  );
};
