import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { expenses } from '../../data/tickets';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

export const Expenses = () => {
  const columns = [
    { key: 'id', label: 'Expense ID' },
    { key: 'category', label: 'Category' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date' },
    { key: 'description', label: 'Description' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEdit /></button>
      <button className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><FiTrash2 /></button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Expenses</h1>
          <p className="text-gray-600">Track and manage business expenses</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Add Expense
        </button>
      </div>
      <Card title={`All Expenses (${expenses.length})`}>
        <Table columns={columns} data={expenses} actions={actions} />
      </Card>
    </div>
  );
};
