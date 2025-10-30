import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { proposals } from '../../data/proposals';
import { FiEye, FiEdit, FiDownload } from 'react-icons/fi';

export const Proposals = () => {
  const columns = [
    { key: 'id', label: 'Proposal ID' },
    { key: 'client', label: 'Client' },
    { key: 'title', label: 'Title' },
    { key: 'value', label: 'Value' },
    { key: 'date', label: 'Date' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />,
    },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="View">
        <FiEye />
      </button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="Edit">
        <FiEdit />
      </button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="Download">
        <FiDownload />
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Proposals</h1>
          <p className="text-gray-600">Create and manage client proposals</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Create Proposal
        </button>
      </div>

      <Card title={`All Proposals (${proposals.length})`}>
        <Table columns={columns} data={proposals} actions={actions} />
      </Card>
    </div>
  );
};
