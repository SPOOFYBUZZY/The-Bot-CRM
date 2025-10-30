import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { invoices } from '../../data/invoices';
import { FiEye, FiEdit, FiDownload, FiSend } from 'react-icons/fi';

export const Invoices = () => {
  const columns = [
    { key: 'id', label: 'Invoice ID' },
    { key: 'client', label: 'Client' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Issue Date' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEdit /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiSend /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiDownload /></button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Invoices</h1>
          <p className="text-gray-600">Create and manage client invoices</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Create Invoice
        </button>
      </div>
      <Card title={`All Invoices (${invoices.length})`}>
        <Table columns={columns} data={invoices} actions={actions} />
      </Card>
    </div>
  );
};
