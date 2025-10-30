import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { tasks } from '../../data/tickets';
import { FiCheckCircle, FiEdit } from 'react-icons/fi';

export const Tasks = () => {
  const columns = [
    { key: 'id', label: 'Task ID' },
    { key: 'title', label: 'Task Title' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'priority', label: 'Priority', render: (value) => <Badge status={value === 'High' ? 'open' : value === 'Medium' ? 'pending' : 'completed'}>{value}</Badge> },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
    { key: 'assignedTo', label: 'Assigned To' },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"><FiCheckCircle /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEdit /></button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Tasks</h1>
          <p className="text-gray-600">Manage your daily tasks and activities</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Create Task
        </button>
      </div>
      <Card title={`All Tasks (${tasks.length})`}>
        <Table columns={columns} data={tasks} actions={actions} />
      </Card>
    </div>
  );
};
