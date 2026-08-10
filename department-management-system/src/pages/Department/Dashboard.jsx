import React from 'react';
import { DepartmentAi } from '../../components/DepartmentAi/DepartmentAi';
import { Building, Users, CheckSquare, BarChart3 } from 'lucide-react';

export const DepartmentDashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Software Engineering Department</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Department Code: ENG-01 • Head of Dept: System Administrator</p>
      </div>

      <DepartmentAi />

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>About Department</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Responsible for architecting scalable cloud services, web frontend interfaces, AI engine integration, and maintainable software enterprise products.
        </p>
      </div>
    </div>
  );
};
