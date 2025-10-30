import { StatCard } from '../../components/Card';
import { FiUsers, FiUserCheck, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 125000 },
  { month: 'Feb', revenue: 142000 },
  { month: 'Mar', revenue: 138000 },
  { month: 'Apr', revenue: 165000 },
  { month: 'May', revenue: 158000 },
  { month: 'Jun', revenue: 182000 },
];

const departmentData = [
  { name: 'Sales', value: 45 },
  { name: 'Support', value: 25 },
  { name: 'Marketing', value: 20 },
  { name: 'Development', value: 10 },
];

const COLORS = ['#000000', '#4B5563', '#9CA3AF', '#D1D5DB'];

export const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Complete overview of your CRM system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Employees"
          value="48"
          icon={<FiUsers />}
          trend={{ value: '+6 this month', positive: true }}
        />
        <StatCard
          title="Total Customers"
          value="235"
          icon={<FiUserCheck />}
          trend={{ value: '+18 this month', positive: true }}
        />
        <StatCard
          title="Monthly Revenue"
          value="$182K"
          icon={<FiDollarSign />}
          trend={{ value: '+15% from last month', positive: true }}
        />
        <StatCard
          title="Growth Rate"
          value="24%"
          icon={<FiTrendingUp />}
          trend={{ value: '+3% from last month', positive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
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
              <Line type="monotone" dataKey="revenue" stroke="#000000" strokeWidth={2} dot={{ fill: '#000000', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Employee Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Recent System Activities</h3>
          <div className="space-y-4">
            {[
              { action: 'New employee added', details: 'Carol Davis - Marketing', time: '1 hour ago' },
              { action: 'Contract signed', details: 'Global Solutions - $120K', time: '3 hours ago' },
              { action: 'Customer registered', details: 'Tech Innovations Inc.', time: '5 hours ago' },
              { action: 'Report generated', details: 'Q1 Sales Report', time: '1 day ago' },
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
