import React, { useEffect, useState } from 'react';
import { DashboardCard } from '../../components/Cards/DashboardCard';
import { DepartmentAi } from '../../components/DepartmentAi/DepartmentAi';
import { departmentService } from '../../services/departmentService';
import { employeeService } from '../../services/employeeService';
import { Building, Users, CheckSquare, TrendingUp, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({ depts: 4, emps: 37, tasks: 12, growth: '+14.2%' });
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    departmentService.getAll().then(depts => {
      setDepartments(depts);
      setStats(prev => ({ ...prev, depts: depts.length }));
    });
    employeeService.getAll().then(emps => {
      setStats(prev => ({ ...prev, emps: emps.length }));
    });
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Admin Command Center</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time overview of departments, staff allocation, and AI insights.</p>
        </div>

        <Link to="/admin/departments" style={{ padding: '0.65rem 1.25rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-glow)' }}>
          <Plus size={18} /> Add Department
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
        <DashboardCard title="Total Departments" value={stats.depts} subtitle="+2 active this quarter" icon={<Building size={24} />} color="var(--primary-500)" />
        <DashboardCard title="Active Employees" value={stats.emps} subtitle="96.4% attendance" icon={<Users size={24} />} color="var(--secondary-500)" />
        <DashboardCard title="Pending Tasks" value={stats.tasks} subtitle="3 high priority" icon={<CheckSquare size={24} />} color="var(--accent-amber)" />
        <DashboardCard title="Department Health" value="98.5%" subtitle="Optimal efficiency" icon={<TrendingUp size={24} />} color="var(--accent-emerald)" />
      </div>

      {/* Department AI Widget */}
      <DepartmentAi />

      {/* Quick Departments Overview */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Active Department Roster</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {departments.map((dept) => (
            <div key={dept.id} style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{dept.departmentName}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--primary-500)', fontWeight: 600 }}>Code: {dept.departmentCode}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{dept.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
