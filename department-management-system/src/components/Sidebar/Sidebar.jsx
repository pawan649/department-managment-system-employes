import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Building, Users, FileText, Settings, Bot, CalendarCheck, CheckSquare, GraduationCap, TrendingUp, Award } from 'lucide-react';
import './Sidebar.css';

export const Sidebar = () => {
  const { user } = useAuth();
  const role = user?.role || 'ROLE_STUDENT';

  const adminLinks = [
    { to: '/admin/dashboard', label: 'College Command', icon: <LayoutDashboard size={20} /> },
    { to: '/admin/departments', label: 'Academic Depts', icon: <Building size={20} /> },
    { to: '/admin/students', label: 'Students Roster', icon: <GraduationCap size={20} /> },
    { to: '/admin/employees', label: 'Faculty & Staff', icon: <Users size={20} /> },
    { to: '/admin/reports', label: 'Academic Analytics', icon: <TrendingUp size={20} /> },
    { to: '/admin/settings', label: 'System Settings', icon: <Settings size={20} /> },
  ];

  const studentLinks = [
    { to: '/student/dashboard', label: 'Student Portal', icon: <LayoutDashboard size={20} /> },
    { to: '/student/performance', label: 'My Daily Grades', icon: <Award size={20} /> },
    { to: '/employee/attendance', label: 'My Attendance', icon: <CalendarCheck size={20} /> },
    { to: '/employee/tasks', label: 'My Assignments', icon: <CheckSquare size={20} /> },
  ];

  const links = role === 'ROLE_ADMIN' ? adminLinks : studentLinks;

  return (
    <aside className="sidebar">
      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 0.5rem 0.5rem' }}>
        {role === 'ROLE_ADMIN' ? 'Academic Management' : 'Student Navigation'}
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(6, 182, 212, 0.1))', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Bot size={28} style={{ color: 'var(--primary-500)' }} />
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Academic AI Engine</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Student & Dept Insights</div>
        </div>
      </div>
    </aside>
  );
};
