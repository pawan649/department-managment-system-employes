import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Database, Bell, Save } from 'lucide-react';

export const AdminSettings = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '700px' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>System Configurations</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Global application settings, security rules, and database parameters.</p>
      </div>

      {saved && (
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', color: 'var(--accent-emerald)', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}>
          ✓ Settings saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={18} style={{ color: 'var(--primary-500)' }} /> JWT Security Configuration
          </h4>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Token Expiry Duration (hours)</label>
          <input type="number" defaultValue={24} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
        </div>

        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={18} style={{ color: 'var(--accent-cyan)' }} /> Database Connection Engine
          </h4>
          <select style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }}>
            <option>H2 In-Memory (Zero-Setup Instant Mode)</option>
            <option>MySQL Production Cluster (jdbc:mysql://localhost:3306/departmentdb)</option>
          </select>
        </div>

        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} style={{ color: 'var(--accent-amber)' }} /> Department AI Notifications
          </h4>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
            <input type="checkbox" defaultChecked /> Enable real-time workload anomaly warnings
          </label>
        </div>

        <button type="submit" style={{ padding: '0.85rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem', boxShadow: 'var(--shadow-glow)' }}>
          <Save size={18} /> Save Settings
        </button>
      </form>
    </div>
  );
};
