import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { DepartmentAi } from '../../components/DepartmentAi/DepartmentAi';
import { DashboardCard } from '../../components/Cards/DashboardCard';
import { CheckSquare, CalendarCheck, Clock, UserCheck, AlertCircle } from 'lucide-react';

export const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [clockedIn, setClockedIn] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Welcome back, {user?.name || 'Employee'}!</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Software Engineering Department Portal.</p>
        </div>

        <button 
          onClick={() => setClockedIn(!clockedIn)}
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: 'var(--radius-full)',
            background: clockedIn ? 'rgba(16, 185, 129, 0.2)' : 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))',
            color: clockedIn ? 'var(--accent-emerald)' : '#fff',
            border: clockedIn ? '1px solid rgba(16, 185, 129, 0.4)' : 'none',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <Clock size={18} /> {clockedIn ? 'Clocked In Today' : 'Clock In Now'}
        </button>
      </div>

      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
        <DashboardCard title="Active Tasks" value="2 Pending" subtitle="1 due tomorrow" icon={<CheckSquare size={24} />} color="var(--primary-500)" />
        <DashboardCard title="Monthly Attendance" value="98%" subtitle="Present 22/22 days" icon={<CalendarCheck size={24} />} color="var(--accent-emerald)" />
        <DashboardCard title="Leave Balance" value="14 Days" subtitle="2 days requested" icon={<UserCheck size={24} />} color="var(--accent-cyan)" />
      </div>

      <DepartmentAi />
    </div>
  );
};
