import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { visitNotes } from '../../data/tickets';
import { FiEye, FiEdit } from 'react-icons/fi';

export const VisitNotes = () => {
  const columns = [
    { key: 'id', label: 'Note ID' },
    { key: 'client', label: 'Client' },
    { key: 'date', label: 'Visit Date' },
    { key: 'visitedBy', label: 'Visited By' },
    { key: 'notes', label: 'Notes' },
    { key: 'outcome', label: 'Outcome', render: (value) => <Badge status={value === 'Positive' || value === 'Very Positive' ? 'completed' : 'pending'}>{value}</Badge> },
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
          <h1 className="text-3xl font-bold text-black mb-2">Visit Notes</h1>
          <p className="text-gray-600">Record and manage client visit notes</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Add Visit Note
        </button>
      </div>
      <Card title={`All Visit Notes (${visitNotes.length})`}>
        <Table columns={columns} data={visitNotes} actions={actions} />
      </Card>
    </div>
  );
};
