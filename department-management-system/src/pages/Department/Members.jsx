import React, { useEffect, useState } from 'react';
import { employeeService } from '../../services/employeeService';
import { EmployeeCard } from '../../components/Cards/EmployeeCard';

export const DepartmentMembers = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    employeeService.getAll().then(setMembers);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Department Staff Directory</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Members assigned to Software Engineering.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {members.map(member => (
          <EmployeeCard key={member.id} employee={member} />
        ))}
      </div>
    </div>
  );
};
