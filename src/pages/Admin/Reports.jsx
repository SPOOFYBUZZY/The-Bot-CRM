import { Card } from '../../components/Card';
import { FiDownload, FiFileText } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { employee: 'John', deals: 28 },
  { employee: 'Alice', deals: 24 },
  { employee: 'Bob', deals: 21 },
  { employee: 'Carol', deals: 19 },
];

const reports = [
  { id: 1, name: 'Q1 Sales Report', date: '2024-01-31', type: 'Sales', size: '2.4 MB' },
  { id: 2, name: 'Monthly Performance Report', date: '2024-01-28', type: 'Performance', size: '1.8 MB' },
  { id: 3, name: 'Customer Acquisition Report', date: '2024-01-25', type: 'Marketing', size: '3.1 MB' },
  { id: 4, name: 'Financial Summary', date: '2024-01-20', type: 'Finance', size: '2.2 MB' },
];

export const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Reports</h1>
          <p className="text-gray-600">Generate and view system reports</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
          Generate Report
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold text-black mb-4">Employee Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="employee" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="deals" fill="#000000" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <Card title="Available Reports">
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-black text-white rounded-lg">
                  <FiFileText className="text-xl" />
                </div>
                <div>
                  <div className="font-semibold text-black">{report.name}</div>
                  <div className="text-sm text-gray-600">
                    {report.type} • {report.date} • {report.size}
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                <FiDownload />
                Download
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
