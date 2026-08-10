import React, { useState } from 'react';
import { DataTable } from '../../components/Tables/DataTable';
import { CalendarCheck, Clock, CheckCircle2 } from 'lucide-react';

export const EmployeeAttendance = () => {
  const [logs] = useState([
    { id: 1, date: '2026-08-04', checkIn: '09:00 AM', checkOut: '05:00 PM', status: 'PRESENT' },
    { id: 2, date: '2026-08-03', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'PRESENT' },
    { id: 3, date: '2026-08-02', checkIn: '09:15 AM', checkOut: '05:00 PM', status: 'LATE' },
    { id: 4, date: '2026-08-01', checkIn: '09:00 AM', checkOut: '05:00 PM', status: 'PRESENT' },
  ]);

  const columns = [
    { header: 'Date', accessor: 'date', render: row => <span style={{ fontWeight: 600 }}>{row.date}</span> },
    { header: 'Check In', accessor: 'checkIn' },
    { header: 'Check Out', accessor: 'checkOut' },
    { 
      header: 'Status', 
      accessor: 'status',
      render: row => (
        <span style={{ 
          padding: '0.25rem 0.75rem', 
          borderRadius: 'var(--radius-full)', 
          fontSize: '0.75rem', 
          fontWeight: 700,
          background: row.status === 'PRESENT' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
          color: row.status === 'PRESENT' ? 'var(--accent-emerald)' : 'var(--accent-amber)'
        }}>
          {row.status}
        </span>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Attendance & Punch Log</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>View your historical attendance and check-in timelines.</p>
      </div>

      <DataTable columns={columns} data={logs} />
    </div>
  );
};
