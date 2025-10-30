import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const CustomerRegister = () => {
  const navigate = useNavigate();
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

  const handleCustomerRegister = (e) => {
    e.preventDefault();
    console.log('Customer registered successfully:', formData);
    alert('Customer registration successful!');
    navigate('/customer/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="bg-blue-600 text-white p-8 text-center">
            <h1 className="text-3xl font-bold mb-2">CRM System</h1>
            <p className="text-gray-200">Customer Registration</p>
          </div>

          <form onSubmit={handleCustomerRegister} className="p-8 space-y-6">
            {Object.keys(formData).map((field) => (
              <div key={field}>
                <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-2">
                  {field.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())}
                </label>
                <input
                  id={field}
                  name={field}
                  type={field === 'email_id' ? 'email' : field === 'credit_days' || field === 'latitude' || field === 'longitude' ? 'number' : 'text'}
                  value={formData[field]}
                  onChange={handleInputChange}
                  placeholder={`Enter ${field.replace(/_/g, ' ')}`}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  required
                />
              </div>
            ))}

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomerRegister;