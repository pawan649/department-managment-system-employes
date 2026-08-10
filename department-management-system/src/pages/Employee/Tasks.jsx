import React, { useState } from 'react';
import { CheckSquare, Clock, AlertCircle } from 'lucide-react';

export const EmployeeTasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Migrate Auth Engine to OAuth2/JWT', description: 'Upgrade token expiration logic and refresh handlers.', deadline: '2026-08-09', status: 'IN_PROGRESS' },
    { id: 2, title: 'Design Glassmorphic UI Dashboard', description: 'Create modern dark/light mode responsive layout templates.', deadline: '2026-08-06', status: 'COMPLETED' },
    { id: 3, title: 'API Integration Test Suite', description: 'Write end-to-end tests for Department endpoints.', deadline: '2026-08-12', status: 'PENDING' },
  ]);

  const toggleStatus = (id) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'COMPLETED' ? 'IN_PROGRESS' : 'COMPLETED';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Assigned Tasks</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Track your active department assignments and deadlines.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {tasks.map(task => (
          <div key={task.id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <input 
                type="checkbox" 
                checked={task.status === 'COMPLETED'} 
                onChange={() => toggleStatus(task.id)}
                style={{ width: '20px', height: '20px', cursor: 'pointer', accentColor: 'var(--primary-500)' }}
              />
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none', color: task.status === 'COMPLETED' ? 'var(--text-muted)' : 'var(--text-main)' }}>
                  {task.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>{task.description}</p>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.4rem' }}>
                  <Clock size={12} /> Deadline: {task.deadline}
                </div>
              </div>
            </div>

            <span style={{ 
              padding: '0.3rem 0.8rem', 
              borderRadius: 'var(--radius-full)', 
              fontSize: '0.75rem', 
              fontWeight: 700,
              background: task.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(99, 102, 241, 0.15)',
              color: task.status === 'COMPLETED' ? 'var(--accent-emerald)' : 'var(--primary-500)'
            }}>
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
