import React from 'react';
import { DepartmentAi } from '../../components/DepartmentAi/DepartmentAi';
import { BarChart3, PieChart, FileSpreadsheet, Download } from 'lucide-react';

export const AdminReports = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Department Intelligence & Analytics</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Automated organizational metrics, attendance ratios, and audit logs.</p>
      </div>

      <DepartmentAi />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary-500)', borderRadius: 'var(--radius-md)' }}>
              <BarChart3 size={20} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Attendance Ratios</h3>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>96.4%</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>3.6% higher than company target benchmark.</p>
          <button style={{ marginTop: '1rem', width: '100%', padding: '0.65rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Download size={16} /> Export Attendance CSV
          </button>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', background: 'rgba(236, 72, 153, 0.15)', color: 'var(--secondary-500)', borderRadius: 'var(--radius-md)' }}>
              <PieChart size={20} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Payroll Distribution</h3>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-500)' }}>$384,000 / mo</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Balanced across 4 active operational units.</p>
          <button style={{ marginTop: '1rem', width: '100%', padding: '0.65rem', background: 'var(--bg-surface-hover)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Download size={16} /> Export Payroll Report
          </button>
        </div>
      </div>
    </div>
  );
};
