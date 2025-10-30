import { Card, StatCard } from '../../components/Card';
import { FiDollarSign, FiTrendingUp, FiTrendingDown, FiCreditCard } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

const monthlyData = [
  { month: 'Jan', revenue: 125000, expenses: 85000, profit: 40000 },
  { month: 'Feb', revenue: 142000, expenses: 92000, profit: 50000 },
  { month: 'Mar', revenue: 138000, expenses: 88000, profit: 50000 },
  { month: 'Apr', revenue: 165000, expenses: 95000, profit: 70000 },
  { month: 'May', revenue: 158000, expenses: 90000, profit: 68000 },
  { month: 'Jun', revenue: 182000, expenses: 98000, profit: 84000 },
];

const categoryExpenses = [
  { category: 'Salaries', amount: 45000 },
  { category: 'Operations', amount: 25000 },
  { category: 'Marketing', amount: 15000 },
  { category: 'Technology', amount: 13000 },
];

export const Financial = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Financial Overview</h1>
        <p className="text-gray-600">Monitor financial performance and metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value="$910K"
          icon={<FiDollarSign />}
          trend={{ value: '+18% from last period', positive: true }}
        />
        <StatCard
          title="Total Expenses"
          value="$548K"
          icon={<FiTrendingDown />}
          trend={{ value: '+5% from last period', positive: false }}
        />
        <StatCard
          title="Net Profit"
          value="$362K"
          icon={<FiTrendingUp />}
          trend={{ value: '+32% from last period', positive: true }}
        />
        <StatCard
          title="Outstanding"
          value="$127K"
          icon={<FiCreditCard />}
          trend={{ value: '-8% from last period', positive: true }}
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold text-black mb-4">Revenue, Expenses & Profit</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={monthlyData}>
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
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#000000" strokeWidth={2} name="Revenue" />
            <Line type="monotone" dataKey="expenses" stroke="#DC2626" strokeWidth={2} name="Expenses" />
            <Line type="monotone" dataKey="profit" stroke="#059669" strokeWidth={2} name="Profit" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Expense Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryExpenses} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="category" type="category" stroke="#6b7280" width={100} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="amount" fill="#000000" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <Card title="Financial Summary">
          <div className="space-y-4">
            {[
              { label: 'Average Monthly Revenue', value: '$151,667', trend: 'up' },
              { label: 'Average Monthly Expenses', value: '$91,333', trend: 'up' },
              { label: 'Average Monthly Profit', value: '$60,333', trend: 'up' },
              { label: 'Profit Margin', value: '39.8%', trend: 'up' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <span className="font-medium text-gray-700">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-black text-lg">{item.value}</span>
                  {item.trend === 'up' ? (
                    <FiTrendingUp className="text-green-600" />
                  ) : (
                    <FiTrendingDown className="text-red-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
