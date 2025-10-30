import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Sidebar } from '../../components/Sidebar';
import { FiHome, FiUsers, FiUserCheck, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';

const menuItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: <FiHome /> },
  { path: '/admin/employees', label: 'Manage Employees', icon: <FiUsers /> },
  { path: '/admin/customers', label: 'Manage Customers', icon: <FiUserCheck /> },
  { path: '/admin/reports', label: 'Reports', icon: <FiBarChart2 /> },
  { path: '/admin/financial', label: 'Financial Overview', icon: <FiTrendingUp /> },
];

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar menuItems={menuItems} role="admin" />
      <main className="ml-64 mt-16 p-8">
        <Outlet />
      </main>
    </div>
  );
};
