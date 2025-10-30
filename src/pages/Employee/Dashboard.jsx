import { StatCard } from '../../components/Card';
import { FiUsers, FiFileText, FiDollarSign, FiCheckCircle } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const salesData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 52000 },
  { month: 'Mar', value: 48000 },
  { month: 'Apr', value: 61000 },
  { month: 'May', value: 55000 },
  { month: 'Jun', value: 67000 },
];

const leadsData = [
  { month: 'Jan', leads: 12 },
  { month: 'Feb', leads: 15 },
  { month: 'Mar', leads: 10 },
  { month: 'Apr', leads: 18 },
  { month: 'May', leads: 14 },
  { month: 'Jun', leads: 20 },
];

export const EmployeeDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your performance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value="89"
          icon={<FiUsers />}
          trend={{ value: '+12% from last month', positive: true }}
        />
        <StatCard
          title="Active Proposals"
          value="24"
          icon={<FiFileText />}
          trend={{ value: '+8% from last month', positive: true }}
        />
        <StatCard
          title="Revenue Generated"
          value="$328K"
          icon={<FiDollarSign />}
          trend={{ value: '+23% from last month', positive: true }}
        />
        <StatCard
          title="Tasks Completed"
          value="156"
          icon={<FiCheckCircle />}
          trend={{ value: '+5% from last month', positive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Monthly Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill="#000000" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Lead Generation Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={leadsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line type="monotone" dataKey="leads" stroke="#000000" strokeWidth={2} dot={{ fill: '#000000', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold text-black mb-4">Recent Activities</h3>
        <div className="space-y-4">
          {[
            { action: 'New lead added', details: 'Acme Corp - John Doe', time: '2 hours ago' },
            { action: 'Proposal sent', details: 'TechStart Inc - Cloud Migration', time: '5 hours ago' },
            { action: 'Invoice paid', details: 'Global Solutions - $60,000', time: '1 day ago' },
            { action: 'Meeting scheduled', details: 'Innovation Labs - Product Demo', time: '2 days ago' },
          ].map((activity, index) => (
            <div key={index} className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <div className="font-semibold text-black">{activity.action}</div>
                <div className="text-sm text-gray-600">{activity.details}</div>
              </div>
              <div className="text-sm text-gray-500">{activity.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
