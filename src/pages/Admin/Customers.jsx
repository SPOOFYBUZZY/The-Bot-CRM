import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { customers as initialCustomers } from '../../data/employees';
import { FiEye, FiEdit, FiTrash2, FiMail } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export const Customers = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customers, setCustomers] = useState(initialCustomers);
  const [formData, setFormData] = useState({
    company_name: '',
    mobile_no: '',
    website: '',
    email_id: '',
    group: '',
    assign: '',
    gst_number: '',
    pan_number: '',
    currency: '',
    credit_days: '',
    billing_address: '',
    billing_city: '',
    billing_state: '',
    billing_country: '',
    billing_pincode: '',
    shipping_address: '',
    shipping_city: '',
    shipping_state: '',
    shipping_country: '',
    shipping_pincode: '',
    latitude: '',
    longitude: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCustomer = (e) => {
    e.preventDefault();
    const newCustomer = {
      id: customers.length + 1,
      name: formData.company_name,
      company: formData.company_name,
      email: formData.email_id,
      phone: formData.mobile_no,
      status: 'Active',
      since: new Date().toLocaleDateString(),
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setIsModalOpen(false);
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'since', label: 'Customer Since' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
  ];

  const actions = () => (
    <>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="View Details">
        <FiEye />
      </button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="Send Email">
        <FiMail />
      </button>
      <button className="p-2 text-black hover:bg-gray-100 rounded transition-colors" title="Edit">
        <FiEdit />
      </button>
      <button className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors" title="Delete">
        <FiTrash2 />
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Manage Customers</h1>
          <p className="text-gray-600">View and manage all customers</p>
        </div>
        <button
          className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          Add Customer
        </button>
      </div>

      <Card title={`All Customers (${customers.length})`}>
        <Table columns={columns} data={customers} actions={actions} />
      </Card>

      {/* Modal for Adding Customer */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-6xl h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-center">Customer Registration</h2>
            <form onSubmit={handleAddCustomer} className="space-y-4">
              <div className="grid grid-cols-4 gap-8">
                {Object.keys(formData).map((field) => (
                  <div key={field} className="col-span-2">
                    <label htmlFor={field} className="block text-sm font-medium text-gray-700">
                      {field.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())}
                    </label>
                    <input
                      id={field}
                      name={field}
                      type={field === 'email_id' ? 'email' : field === 'credit_days' || field === 'latitude' || field === 'longitude' ? 'number' : 'text'}
                      value={formData[field]}
                      onChange={handleInputChange}
                      placeholder={`Enter ${field.replace(/_/g, ' ')}`}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-4 py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors"
                >
                  Add Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
