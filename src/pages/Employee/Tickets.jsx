import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { tickets } from '../../data/tickets';
import { FiEye, FiEdit } from 'react-icons/fi';

export const Tickets = () => {
  const columns = [
    { key: 'id', label: 'Ticket ID' },
    { key: 'title', label: 'Title' },
    { key: 'client', label: 'Client' },
    { key: 'priority', label: 'Priority', render: (value) => <Badge status={value === 'High' ? 'open' : value === 'Medium' ? 'pending' : 'completed'}>{value}</Badge> },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
    { key: 'date', label: 'Created Date' },
    { key: 'assignedTo', label: 'Assigned To' },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEdit /></button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Support Tickets</h1>
          <p className="text-gray-600">Manage customer support requests</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Create Ticket
        </button>
      </div>
      <Card title={`All Tickets (${tickets.length})`}>
        <Table columns={columns} data={tickets} actions={actions} />
      </Card>
    </div>
  );
};
