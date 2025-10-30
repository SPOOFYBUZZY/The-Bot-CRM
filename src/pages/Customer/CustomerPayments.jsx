import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { payments } from '../../data/invoices';
import { FiEye, FiDollarSign } from 'react-icons/fi';

export const CustomerPayments = () => {
  const columns = [
    { key: 'id', label: 'Payment ID' },
    { key: 'invoice', label: 'Invoice' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date' },
    { key: 'method', label: 'Method' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = () => (
    <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Payments</h1>
          <p className="text-gray-600">View payment history and make new payments</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center gap-2">
          <FiDollarSign />
          Make Payment
        </button>
      </div>
      <Card title={`Payment History (${payments.length})`}>
        <Table columns={columns} data={payments} actions={actions} />
      </Card>
    </div>
  );
};
