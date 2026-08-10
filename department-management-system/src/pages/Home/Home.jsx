import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Users, Bot, ShieldCheck, ArrowRight, Sparkles, BarChart3, Zap } from 'lucide-react';

export const Home = () => {
  return (
    <div style={{ maxWidth: '1250px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      {/* Hero Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', margin: '1rem 0 4rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ width: 'fit-content', background: 'rgba(99, 102, 241, 0.2)', border: '1px solid rgba(99, 102, 241, 0.4)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: 600, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 0 15px rgba(99, 102, 241, 0.3)' }}>
            <Sparkles size={16} /> Next-Gen Enterprise Intelligence Engine
          </div>
          
          <h1 style={{ fontSize: '3.4rem', fontWeight: 800, lineHeight: 1.12 }}>
            Streamline Departments with <span className="gradient-text">Department AI</span>
          </h1>
          
          <p style={{ fontSize: '1.15rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Empower your organization with automated workforce analytics, department hierarchy management, real-time task distribution, and AI-driven decision support.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <Link to="/login" style={{ padding: '0.9rem 2.2rem', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 0 25px rgba(99, 102, 241, 0.5)' }}>
              Launch System Demo <ArrowRight size={18} />
            </Link>
            <Link to="/register" style={{ padding: '0.9rem 2.2rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.15)', background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(10px)', color: '#fff', fontWeight: 600 }}>
              Register Account
            </Link>
          </div>
        </div>

        {/* Futuristic Cyber Core Banner Showcase */}
        <div className="glass-card" style={{ padding: '1rem', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative', border: '1px solid rgba(236, 72, 153, 0.3)', boxShadow: '0 0 40px rgba(236, 72, 153, 0.3)' }}>
          <img 
            src="/cyber-bg.jpg" 
            alt="Department AI Cyber Core" 
            style={{ width: '100%', height: '360px', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }} 
          />
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(16px)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.15)', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <Bot size={28} style={{ color: '#ec4899' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>Department AI Active</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Real-time Neural Workload & Resource Analytics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Building2 size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Department Management</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Configure structural codes, assign department heads, and monitor cross-department operational workflows seamlessly.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'rgba(236, 72, 153, 0.2)', color: '#f472b6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Users size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Employee Operations</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Manage employee profiles, designations, salary tiers, attendance tracking, and leave request approvals in one unified portal.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 182, 212, 0.2)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Bot size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Department AI Assistant</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Real-time automated auditing, task bottleneck forecasting, attendance insights, and payroll analytics powered by AI.</p>
        </div>
      </div>
    </div>
  );
};
