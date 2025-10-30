import { StatCard } from '../../components/Card';
import { FiFileText, FiFile, FiCreditCard, FiCheckCircle } from 'react-icons/fi';

export const CustomerDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Customer Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your account overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Proposals" value="3" icon={<FiFileText />} />
        <StatCard title="Active Contracts" value="2" icon={<FiFile />} />
        <StatCard title="Pending Invoices" value="1" icon={<FiCreditCard />} />
        <StatCard title="Support Tickets" value="2" icon={<FiCheckCircle />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {[
              { action: 'Invoice Received', details: 'INV-002 - $37,500', time: '2 hours ago', type: 'invoice' },
              { action: 'Proposal Approved', details: 'PROP-001 - CRM Implementation', time: '1 day ago', type: 'proposal' },
              { action: 'Payment Processed', details: 'INV-001 - $25,000', time: '3 days ago', type: 'payment' },
              { action: 'Contract Signed', details: 'CONT-001 - Annual Support', time: '5 days ago', type: 'contract' },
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

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-black mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              View Pending Invoices
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Make a Payment
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Submit Support Ticket
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              View Contracts
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-bold text-black mb-4">Account Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-sm text-gray-600 mb-1">Total Spent</div>
            <div className="text-2xl font-bold text-black">$245,000</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Outstanding Balance</div>
            <div className="text-2xl font-bold text-black">$37,500</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Customer Since</div>
            <div className="text-2xl font-bold text-black">June 2023</div>
          </div>
        </div>
      </div>
    </div>
  );
};
