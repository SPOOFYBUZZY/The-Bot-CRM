import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Sidebar } from '../../components/Sidebar';
import {
  FiHome,
  FiUsers,
  FiCheckSquare,
  FiFileText,
  FiFile,
  FiCreditCard,
  FiDollarSign,
  FiClipboard,
  FiMapPin,
  FiTrendingUp,
  FiHeadphones,
} from 'react-icons/fi';

const menuItems = [
  { path: '/employee/dashboard', label: 'Dashboard', icon: <FiHome /> },
  { path: '/employee/leads', label: 'Leads', icon: <FiUsers /> },
  { path: '/employee/follow-ups', label: 'Follow-ups', icon: <FiCheckSquare /> },
  { path: '/employee/proposals', label: 'Proposals', icon: <FiFileText /> },
  { path: '/employee/estimates', label: 'Estimates', icon: <FiFile /> },
  { path: '/employee/contracts', label: 'Contracts', icon: <FiFile /> },
  { path: '/employee/invoices', label: 'Invoices', icon: <FiCreditCard /> },
  { path: '/employee/payments', label: 'Payments', icon: <FiDollarSign /> },
  { path: '/employee/tasks', label: 'Tasks', icon: <FiClipboard /> },
  { path: '/employee/visit-notes', label: 'Visit Notes', icon: <FiMapPin /> },
  { path: '/employee/expenses', label: 'Expenses', icon: <FiTrendingUp /> },
  { path: '/employee/tickets', label: 'Support Tickets', icon: <FiHeadphones /> },
];

export const EmployeeLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar menuItems={menuItems} role="employee" />
      <main className="ml-64 mt-16 p-8">
        <Outlet />
      </main>
    </div>
  );
};
