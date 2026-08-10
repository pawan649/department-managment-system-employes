import React from 'react';
import { Building2, Sparkles, GraduationCap, Users, Shield, Bot, Award } from 'lucide-react';

export const About = () => {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <div style={{ background: 'rgba(99, 102, 241, 0.2)', border: '1px solid rgba(99, 102, 241, 0.4)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: 600, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} /> Enterprise & Academic Intelligence System
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>About DeptPulse AI</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.15rem', maxWidth: '750px', lineHeight: 1.6 }}>
          DeptPulse AI is an enterprise-grade Department Management and Academic Performance System designed to streamline department operations, faculty assignments, student enrollment, daily grade tracking, and real-time AI analytics.
        </p>
      </div>

      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ padding: '0.65rem', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', borderRadius: 'var(--radius-md)', width: 'fit-content', marginBottom: '1rem' }}>
            <Building2 size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Academic Departments</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Structure college departments (Computer Science, ECE, Mechanical, Business) with assigned heads and course codes.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ padding: '0.65rem', background: 'rgba(236, 72, 153, 0.2)', color: '#f472b6', borderRadius: 'var(--radius-md)', width: 'fit-content', marginBottom: '1rem' }}>
            <GraduationCap size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Student Day-by-Day Progress</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Track student roll numbers, semesters, GPA, daily exam test scores, and faculty evaluation notes.</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ padding: '0.65rem', background: 'rgba(6, 182, 212, 0.2)', color: '#38bdf8', borderRadius: 'var(--radius-md)', width: 'fit-content', marginBottom: '1rem' }}>
            <Bot size={24} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>Department AI Intelligence</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Real-time automated auditing of workload distribution, attendance drop warnings, and GPA performance trends.</p>
        </div>
      </div>
    </div>
  );
};
