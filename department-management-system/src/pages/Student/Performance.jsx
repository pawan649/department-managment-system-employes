import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService';
import { DataTable } from '../../components/Tables/DataTable';
import { Award, Calendar, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';

export const StudentPerformance = () => {
  const [performances, setPerformances] = useState([]);

  useEffect(() => {
    studentService.getPerformance(1).then(setPerformances);
  }, []);

  const columns = [
    {
      header: 'Date',
      accessor: 'date',
      render: (row) => <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{row.date}</span>
    },
    {
      header: 'Subject / Course',
      accessor: 'subject',
      render: (row) => <span style={{ fontWeight: 700, color: 'var(--primary-500)' }}>{row.subject}</span>
    },
    {
      header: 'Score',
      accessor: 'score',
      render: (row) => <span style={{ fontWeight: 800 }}>{row.score} / {row.maxScore}</span>
    },
    {
      header: 'Grade',
      accessor: 'grade',
      render: (row) => (
        <span style={{ 
          padding: '0.25rem 0.75rem', 
          borderRadius: 'var(--radius-full)', 
          fontSize: '0.8rem', 
          fontWeight: 800,
          background: 'rgba(16, 185, 129, 0.15)',
          color: 'var(--accent-emerald)'
        }}>
          {row.grade}
        </span>
      )
    },
    {
      header: 'Teacher Remarks / Day-by-Day Evaluation',
      accessor: 'remarks',
      render: (row) => <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{row.remarks}</span>
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Student Day-by-Day Academic Progress</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time daily evaluation scores, lab performance, and faculty progress notes.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Current Semester Cumulative GPA</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-emerald)', margin: '0.2rem 0' }}>3.88 / 4.0</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>Top 5% of Department</div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Overall Class Attendance</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary-500)', margin: '0.2rem 0' }}>98.2%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>Zero At-Risk Alerts</div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Day-by-Day Performance Rank</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary-500)', margin: '0.2rem 0' }}>Rank #2</div>
          <div style={{ fontSize: '0.75rem', color: '#a5b4fc', fontWeight: 600 }}>Computer Science Dept</div>
        </div>
      </div>

      <DataTable columns={columns} data={performances} />
    </div>
  );
};
