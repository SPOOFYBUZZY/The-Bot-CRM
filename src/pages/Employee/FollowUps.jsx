import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { followUps } from '../../data/leads';
import { FiCheckCircle, FiEdit } from 'react-icons/fi';

export const FollowUps = () => {
  const columns = [
    { key: 'leadName', label: 'Lead Name' },
    { key: 'task', label: 'Task' },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'priority',
      label: 'Priority',
      render: (value) => <Badge status={value === 'High' ? 'open' : value === 'Medium' ? 'pending' : 'completed'}>{value}</Badge>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />,
    },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors" title="Mark Complete">
        <FiCheckCircle />
      </button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="Edit">
        <FiEdit />
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Follow-ups</h1>
          <p className="text-gray-600">Track and manage follow-up tasks</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Add Follow-up
        </button>
      </div>

      <Card title={`Upcoming Follow-ups (${followUps.length})`}>
        <Table columns={columns} data={followUps} actions={actions} />
      </Card>
    </div>
  );
};
