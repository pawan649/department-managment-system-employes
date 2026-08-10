import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/studentService';
import { DataTable } from '../../components/Tables/DataTable';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { Modal } from '../../components/Modal/Modal';
import { Plus, GraduationCap, Award, Calendar } from 'lucide-react';

export const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ rollNumber: '', firstName: '', lastName: '', email: '', phone: '', semester: 'Semester 6', academicYear: 'Year 3', gpa: '3.80' });

  useEffect(() => {
    studentService.getAll().then(setStudents);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const newStudent = await studentService.create({ ...formData, gpa: Number(formData.gpa) });
    setStudents(prev => [...prev, newStudent]);
    setFormData({ rollNumber: '', firstName: '', lastName: '', email: '', phone: '', semester: 'Semester 6', academicYear: 'Year 3', gpa: '3.80' });
    setIsModalOpen(false);
  };

  const filtered = students.filter(stu => 
    `${stu.firstName} ${stu.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    stu.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
    stu.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: 'Roll Number',
      accessor: 'rollNumber',
      render: (row) => <span style={{ fontWeight: 700, color: 'var(--primary-500)' }}>{row.rollNumber}</span>
    },
    {
      header: 'Student Name',
      accessor: 'firstName',
      render: (row) => <span style={{ fontWeight: 600 }}>{row.firstName} {row.lastName}</span>
    },
    {
      header: 'Semester & Year',
      accessor: 'semester',
      render: (row) => <span>{row.semester} ({row.academicYear})</span>
    },
    {
      header: 'GPA Performance',
      accessor: 'gpa',
      render: (row) => (
        <span style={{ fontWeight: 800, color: row.gpa >= 3.5 ? 'var(--accent-emerald)' : 'var(--accent-amber)' }}>
          {row.gpa} / 4.0
        </span>
      )
    },
    {
      header: 'Attendance %',
      accessor: 'attendanceRate',
      render: (row) => <span style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{row.attendanceRate || '96%'}</span>
    },
    {
      header: 'Email',
      accessor: 'email',
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Student Master Directory</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage enrolled students, academic years, GPA metrics, and daily attendance.</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '600px', justifyContent: 'flex-end' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search student name or roll number..." />
          <button 
            onClick={() => setIsModalOpen(true)}
            style={{ padding: '0.65rem 1.25rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-glow)' }}
          >
            <Plus size={18} /> Register Student
          </button>
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Enroll New Student">
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>First Name</label>
              <input type="text" required value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Last Name</label>
              <input type="text" required value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Roll Number</label>
              <input type="text" required value={formData.rollNumber} onChange={e => setFormData({ ...formData, rollNumber: e.target.value })} placeholder="STU2026-05" style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Email</label>
              <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Semester</label>
              <select value={formData.semester} onChange={e => setFormData({ ...formData, semester: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }}>
                <option value="Semester 1">Semester 1</option>
                <option value="Semester 2">Semester 2</option>
                <option value="Semester 4">Semester 4</option>
                <option value="Semester 6">Semester 6</option>
                <option value="Semester 8">Semester 8</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Initial GPA</label>
              <input type="number" step="0.01" value={formData.gpa} onChange={e => setFormData({ ...formData, gpa: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
          </div>

          <button type="submit" style={{ padding: '0.85rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', marginTop: '0.5rem', boxShadow: 'var(--shadow-glow)' }}>
            Enroll Student
          </button>
        </form>
      </Modal>
    </div>
  );
};
