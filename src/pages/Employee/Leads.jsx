import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { leads } from '../../data/leads';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

export const Leads = () => {
  const columns = [
    { key: 'name', label: 'Company Name' },
    { key: 'contact', label: 'Contact Person' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <Badge status={value} />,
    },
    { key: 'value', label: 'Est. Value' },
    { key: 'date', label: 'Date Added' },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors">
        <FiEdit />
      </button>
      <button className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors">
        <FiTrash2 />
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Leads</h1>
          <p className="text-gray-600">Manage and track your sales leads</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Add New Lead
        </button>
      </div>

      <Card title={`All Leads (${leads.length})`}>
        <Table columns={columns} data={leads} actions={actions} />
      </Card>
    </div>
  );
};
