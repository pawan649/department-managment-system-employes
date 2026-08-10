import React, { useEffect, useState } from 'react';
import { departmentService } from '../../services/departmentService';
import { DepartmentCard } from '../../components/Cards/DepartmentCard';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { Modal } from '../../components/Modal/Modal';
import { Plus, Building } from 'lucide-react';

export const AdminDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ departmentName: '', departmentCode: '', description: '' });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = () => {
    departmentService.getAll().then(setDepartments);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await departmentService.create(formData);
    setFormData({ departmentName: '', departmentCode: '', description: '' });
    setIsModalOpen(false);
    loadDepartments();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      await departmentService.delete(id);
      loadDepartments();
    }
  };

  const filtered = departments.filter(d => 
    d.departmentName.toLowerCase().includes(search.toLowerCase()) || 
    d.departmentCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Department Directory</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Create, modify, and audit all organizational departments.</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '600px', justifyContent: 'flex-end' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or code..." />
          <button 
            onClick={() => setIsModalOpen(true)}
            style={{ padding: '0.65rem 1.25rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', borderRadius: 'var(--radius-md)', fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-glow)' }}
          >
            <Plus size={18} /> New Dept
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filtered.map(dept => (
          <DepartmentCard key={dept.id} department={dept} onDelete={handleDelete} />
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Department">
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Department Name</label>
            <input
              type="text"
              required
              value={formData.departmentName}
              onChange={e => setFormData({ ...formData, departmentName: e.target.value })}
              placeholder="e.g. Data Analytics"
              style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Department Code</label>
            <input
              type="text"
              required
              value={formData.departmentCode}
              onChange={e => setFormData({ ...formData, departmentCode: e.target.value })}
              placeholder="e.g. DATA-05"
              style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>Description</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe department responsibilities..."
              style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-app)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', color: 'var(--text-main)', outline: 'none' }}
            />
          </div>

          <button
            type="submit"
            style={{ padding: '0.85rem', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontWeight: 700, borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer', marginTop: '0.5rem', boxShadow: 'var(--shadow-glow)' }}
          >
            Create Department
          </button>
        </form>
      </Modal>
    </div>
  );
};
