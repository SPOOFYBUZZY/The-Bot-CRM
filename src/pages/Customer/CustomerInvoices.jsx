import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { invoices } from '../../data/invoices';
import { FiEye, FiDownload, FiDollarSign } from 'react-icons/fi';

export const CustomerInvoices = () => {
  const columns = [
    { key: 'id', label: 'Invoice ID' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Issue Date' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = (row) => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiDownload /></button>
      {row.status === 'Pending' && (
        <button className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"><FiDollarSign /></button>
      )}
    </>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Invoices</h1>
        <p className="text-gray-600">View and manage your invoices</p>
      </div>
      <Card title={`All Invoices (${invoices.length})`}>
        <Table columns={columns} data={invoices} actions={actions} />
      </Card>
    </div>
  );
};
