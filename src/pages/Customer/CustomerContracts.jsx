import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { contracts } from '../../data/proposals';
import { FiEye, FiDownload } from 'react-icons/fi';

export const CustomerContracts = () => {
  const columns = [
    { key: 'id', label: 'Contract ID' },
    { key: 'title', label: 'Title' },
    { key: 'value', label: 'Value' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiEye /></button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors"><FiDownload /></button>
    </>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Contracts</h1>
        <p className="text-gray-600">View your active and past contracts</p>
      </div>
      <Card title={`All Contracts (${contracts.length})`}>
        <Table columns={columns} data={contracts} actions={actions} />
      </Card>
    </div>
  );
};
