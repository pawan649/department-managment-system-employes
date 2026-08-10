import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Shield, Building, Phone, Briefcase, Award } from 'lucide-react';

export const EmployeeProfile = () => {
  const { user } = useAuth();

  return (
    <div style={{ maxWidth: '650px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Employee Profile</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Personal credentials and assignment details.</p>
      </div>

      <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '70px', height: '70px', borderRadius: 'var(--radius-full)', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 800, boxShadow: 'var(--shadow-glow)' }}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0 }}>{user?.name}</h3>
            <div style={{ color: 'var(--primary-500)', fontWeight: 600, fontSize: '0.9rem', marginTop: '0.2rem' }}>
              Senior Full-Stack Engineer
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--bg-surface-hover)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', display: 'inline-block', marginTop: '0.4rem' }}>
              EMP Code: EMP101
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Mail size={14} /> Email</label>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>{user?.email}</div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Building size={14} /> Department</label>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>Software Engineering (ENG-01)</div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Shield size={14} /> System Role</label>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem', color: 'var(--accent-emerald)' }}>{user?.role}</div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={14} /> Phone</label>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>+1 555-0192</div>
          </div>
        </div>
      </div>
    </div>
  );
};
