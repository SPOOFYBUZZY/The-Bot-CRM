import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { proposals } from '../../data/proposals';
import { FiEye, FiDownload, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export const CustomerProposals = () => {
  const columns = [
    { key: 'id', label: 'Proposal ID' },
    { key: 'title', label: 'Title' },
    { key: 'value', label: 'Value' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = (row) => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiDownload /></button>
      {row.status === 'Under Review' && (
        <>
          <button className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"><FiCheckCircle /></button>
          <button className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"><FiXCircle /></button>
        </>
      )}
    </>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Proposals</h1>
        <p className="text-gray-600">View and manage proposals sent to you</p>
      </div>
      <Card title={`All Proposals (${proposals.length})`}>
        <Table columns={columns} data={proposals} actions={actions} />
      </Card>
    </div>
  );
};
