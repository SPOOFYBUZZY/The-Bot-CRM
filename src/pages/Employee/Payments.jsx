import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { payments } from '../../data/invoices';
import { FiEye } from 'react-icons/fi';

export const Payments = () => {
  const columns = [
    { key: 'id', label: 'Payment ID' },
    { key: 'invoice', label: 'Invoice' },
    { key: 'client', label: 'Client' },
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
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Payments</h1>
        <p className="text-gray-600">Track payment transactions</p>
      </div>
      <Card title={`Payment History (${payments.length})`}>
        <Table columns={columns} data={payments} actions={actions} />
      </Card>
    </div>
  );
};
