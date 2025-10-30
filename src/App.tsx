import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { EmployeeRegister } from './pages/Admin/EmployeeRegister';
import { CustomerRegister } from './pages/Admin/CustomerRegister';
import { EmployeeLayout } from './pages/Employee/EmployeeLayout';
import { EmployeeDashboard } from './pages/Employee/Dashboard';
import { Leads } from './pages/Employee/Leads';
import { FollowUps } from './pages/Employee/FollowUps';
import { Proposals } from './pages/Employee/Proposals';
import { Estimates } from './pages/Employee/Estimates';
import { Contracts } from './pages/Employee/Contracts';
import { Invoices } from './pages/Employee/Invoices';
import { Payments } from './pages/Employee/Payments';
import { Tasks } from './pages/Employee/Tasks';
import { VisitNotes } from './pages/Employee/VisitNotes';
import { Expenses } from './pages/Employee/Expenses';
import { Tickets } from './pages/Employee/Tickets';

import { CustomerLayout } from './pages/Customer/CustomerLayout';
import { CustomerDashboard } from './pages/Customer/Dashboard';
import { CustomerProposals } from './pages/Customer/CustomerProposals';
import { CustomerContracts } from './pages/Customer/CustomerContracts';
import { CustomerInvoices } from './pages/Customer/CustomerInvoices';
import { CustomerPayments } from './pages/Customer/CustomerPayments';
import { CustomerTickets } from './pages/Customer/CustomerTickets';

import { AdminLayout } from './pages/Admin/AdminLayout';
import { AdminDashboard } from './pages/Admin/Dashboard';
import { Employees } from './pages/Admin/Employees';
import { Customers } from './pages/Admin/Customers';
import { Reports } from './pages/Admin/Reports';
import { Financial } from './pages/Admin/Financial';
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmployeeLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<EmployeeDashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="follow-ups" element={<FollowUps />} />
            <Route path="proposals" element={<Proposals />} />
            <Route path="estimates" element={<Estimates />} />
            <Route path="contracts" element={<Contracts />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="payments" element={<Payments />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="visit-notes" element={<VisitNotes />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="tickets" element={<Tickets />} />
          </Route>

          <Route
            path="/customer"
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="proposals" element={<CustomerProposals />} />
            <Route path="contracts" element={<CustomerContracts />} />
            <Route path="invoices" element={<CustomerInvoices />} />
            <Route path="payments" element={<CustomerPayments />} />
            <Route path="tickets" element={<CustomerTickets />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="customers" element={<Customers />} />
            <Route path="reports" element={<Reports />} />
            <Route path="financial" element={<Financial />} />
          </Route>

          <Route path="/employee-register" element={<EmployeeRegister />} />
          <Route path="/customer-register" element={<CustomerRegister />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
