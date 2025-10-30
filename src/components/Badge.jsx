export const Badge = ({ status, children }) => {
  const getStatusColor = () => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'paid':
      case 'completed':
      case 'approved':
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
      case 'in progress':
      case 'under review':
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'overdue':
      case 'rejected':
      case 'inactive':
      case 'open':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'new':
      case 'contacted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor()}`}>
      {children || status}
    </span>
  );
};
