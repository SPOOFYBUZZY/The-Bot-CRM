import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { Sidebar } from '../../components/Sidebar';
import { FiHome, FiFileText, FiFile, FiCreditCard, FiDollarSign, FiHeadphones } from 'react-icons/fi';

const menuItems = [
  { path: '/customer/dashboard', label: 'Dashboard', icon: <FiHome /> },
  { path: '/customer/proposals', label: 'Proposals', icon: <FiFileText /> },
  { path: '/customer/contracts', label: 'Contracts', icon: <FiFile /> },
  { path: '/customer/invoices', label: 'Invoices', icon: <FiCreditCard /> },
  { path: '/customer/payments', label: 'Payments', icon: <FiDollarSign /> },
  { path: '/customer/tickets', label: 'Support Tickets', icon: <FiHeadphones /> },
];

export const CustomerLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar menuItems={menuItems} role="customer" />
      <main className="ml-64 mt-16 p-8">
        <Outlet />
      </main>
    </div>
  );
};
