import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { EmployeeLayout } from '../layouts/EmployeeLayout';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';

import { Home } from '../pages/Home/Home';
import { About } from '../pages/About/About';
import { Contact } from '../pages/Contact/Contact';
import { Login } from '../pages/Login/Login';
import { Register } from '../pages/Register/Register';

import { AdminDashboard } from '../pages/Admin/Dashboard';
import { AdminDepartments } from '../pages/Admin/Departments';
import { AdminEmployees } from '../pages/Admin/Employees';
import { AdminStudents } from '../pages/Admin/Students';
import { AdminReports } from '../pages/Admin/Reports';
import { AdminSettings } from '../pages/Admin/Settings';

import { EmployeeDashboard } from '../pages/Employee/Dashboard';
import { EmployeeProfile } from '../pages/Employee/Profile';
import { EmployeeAttendance } from '../pages/Employee/Attendance';
import { EmployeeTasks } from '../pages/Employee/Tasks';

import { StudentPerformance } from '../pages/Student/Performance';
import { DepartmentDashboard } from '../pages/Department/Dashboard';
import { DepartmentMembers } from '../pages/Department/Members';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/departments" element={<AdminDepartments />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/employees" element={<AdminEmployees />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/department/dashboard" element={<DepartmentDashboard />} />
          <Route path="/department/members" element={<DepartmentMembers />} />
        </Route>
      </Route>

      {/* Student & Faculty Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['ROLE_STUDENT', 'ROLE_EMPLOYEE', 'ROLE_ADMIN', 'ROLE_FACULTY']} />}>
        <Route element={<EmployeeLayout />}>
          <Route path="/student/dashboard" element={<EmployeeDashboard />} />
          <Route path="/student/performance" element={<StudentPerformance />} />
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="/employee/profile" element={<EmployeeProfile />} />
          <Route path="/employee/attendance" element={<EmployeeAttendance />} />
          <Route path="/employee/tasks" element={<EmployeeTasks />} />
        </Route>
      </Route>

      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
