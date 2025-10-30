export const Card = ({ title, children, action }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-xl font-bold text-black">{title}</h2>
        {action && <div>{action}</div>}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};

export const StatCard = ({ title, value, icon, trend }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-gray-600 text-sm font-medium uppercase tracking-wide">{title}</span>
        <div className="text-2xl text-black">{icon}</div>
      </div>
      <div className="text-3xl font-bold text-black mb-2">{value}</div>
      {trend && (
        <div className={`text-sm font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
          {trend.value}
        </div>
      )}
    </div>
  );
};
