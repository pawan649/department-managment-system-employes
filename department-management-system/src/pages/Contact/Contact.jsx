import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Building2 } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', department: 'Computer Science', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '3.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Contact Department Support</h1>
        <p style={{ color: '#94a3b8', fontSize: '1rem' }}>Have questions about enrollment, faculty assignments, or department AI setup?</p>
      </div>

      {submitted && (
        <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', color: 'var(--accent-emerald)', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 600 }}>
          ✓ Thank you! Your inquiry has been submitted to the Department Helpdesk.
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Your Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Email Address</label>
            <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Target Department</label>
            <select value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }}>
              <option>Computer Science & Engineering</option>
              <option>Electronics & Communication</option>
              <option>Mechanical Engineering</option>
              <option>Business Administration</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Message / Inquiry</label>
            <textarea rows={4} required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
          </div>

          <button type="submit" style={{ padding: '0.85rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-glow)' }}>
            <Send size={18} /> Submit Inquiry
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', borderRadius: 'var(--radius-md)' }}>
              <Building2 size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Academic Administration Office</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Main Science & Engineering Complex</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.2)', color: '#f472b6', borderRadius: 'var(--radius-md)' }}>
              <Mail size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Email Helpdesk</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>support@department.edu</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(6, 182, 212, 0.2)', color: '#38bdf8', borderRadius: 'var(--radius-md)' }}>
              <Phone size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>Direct Line</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>+1 (800) 555-DEPT</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
