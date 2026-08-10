import React, { useEffect, useState } from 'react';
import { employeeService } from '../../services/employeeService';
import { DataTable } from '../../components/Tables/DataTable';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { Modal } from '../../components/Modal/Modal';
import { Plus, Mail, Phone, Briefcase } from 'lucide-react';

export const AdminEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ employeeCode: '', firstName: '', lastName: '', email: '', phone: '', designation: '', salary: '' });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    employeeService.getAll().then(setEmployees);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await employeeService.create({ ...formData, salary: Number(formData.salary) });
    setFormData({ employeeCode: '', firstName: '', lastName: '', email: '', phone: '', designation: '', salary: '' });
    setIsModalOpen(false);
    loadEmployees();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete employee record?')) {
      await employeeService.delete(id);
      loadEmployees();
    }
  };

  const filtered = employees.filter(emp => 
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase()) ||
    emp.employeeCode.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      header: 'Employee Code',
      accessor: 'employeeCode',
      render: (row) => <span style={{ fontWeight: 700, color: 'var(--primary-500)' }}>{row.employeeCode}</span>
    },
    {
      header: 'Full Name',
      accessor: 'firstName',
      render: (row) => <span style={{ fontWeight: 600 }}>{row.firstName} {row.lastName}</span>
    },
    {
      header: 'Designation',
      accessor: 'designation',
      render: (row) => <span>{row.designation || 'Staff'}</span>
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Salary',
      accessor: 'salary',
      render: (row) => <span style={{ fontWeight: 600, color: 'var(--accent-emerald)' }}>${row.salary ? row.salary.toLocaleString() : 'N/A'}</span>
    },
    {
      header: 'Actions',
      render: (row) => (
        <button onClick={() => handleDelete(row.id)} style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>
          Delete
        </button>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Employee Master Roster</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage company staff, assignments, designations, and salaries.</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '600px', justifyContent: 'flex-end' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search employee..." />
          <button 
            onClick={() => setIsModalOpen(true)}
            style={{ padding: '0.65rem 1.25rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-glow)' }}
          >
            <Plus size={18} /> Add Employee
          </button>
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Employee">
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
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Employee Code</label>
              <input type="text" required value={formData.employeeCode} onChange={e => setFormData({ ...formData, employeeCode: e.target.value })} placeholder="EMP105" style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Email</label>
              <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Designation</label>
              <input type="text" value={formData.designation} onChange={e => setFormData({ ...formData, designation: e.target.value })} placeholder="Engineer" style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Salary ($)</label>
              <input type="number" value={formData.salary} onChange={e => setFormData({ ...formData, salary: e.target.value })} placeholder="90000" style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)' }} />
            </div>
          </div>

          <button type="submit" style={{ padding: '0.85rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', marginTop: '0.5rem', boxShadow: 'var(--shadow-glow)' }}>
            Register Employee
          </button>
        </form>
      </Modal>
    </div>
  );
};
