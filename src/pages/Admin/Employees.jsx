import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { employees as initialEmployees } from '../../data/employees';
import { FiEdit, FiTrash2, FiMail, FiFileText } from 'react-icons/fi';

export const Employees = () => {
  const [employees, setEmployees] = useState(initialEmployees); // Employee list
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const [selectedEmployee, setSelectedEmployee] = useState(null); // Selected employee for details
  const [formData, setFormData] = useState({
    name: '',
    emp_no: '',
    exp_level: '',
    designation: '',
    gender: '',
    department: '',
    comments: '',
    mobile_no: '',
    email: '',
    role: '',
    rate: '',
    mobile_app: false,
    profile_image: null,
    supervisor_id: '',
    email_signature: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const newEmployee = {
      id: employees.length + 1, // Auto-generate ID in ascending order
      ...formData,
      join_date: new Date().toLocaleDateString(), // Dynamically set join date
      status: 'Active',
    };
    setEmployees((prev) => [...prev, newEmployee]); // Add new employee to the list
    setFormData({
      name: '',
      emp_no: '',
      exp_level: '',
      designation: '',
      gender: '',
      department: '',
      comments: '',
      mobile_no: '',
      email: '',
      role: '',
      rate: '',
      mobile_app: false,
      profile_image: null,
      supervisor_id: '',
      email_signature: '',
      address: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
    });
    setIsModalOpen(false); // Close the modal
  };

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'mobile_no', label: 'Phone' },
    { key: 'role', label: 'Role' },
    { key: 'department', label: 'Department' },
    { key: 'join_date', label: 'Join Date' },
    { key: 'status', label: 'Status', render: (value) => <Badge status={value} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (employee) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEdit(employee.id)}
            className="text-blue-500 hover:text-blue-700"
          >
            <FiEdit />
          </button>
          <button
            onClick={() => handleDelete(employee.id)}
            className="text-red-500 hover:text-red-700"
          >
            <FiTrash2 />
          </button>
          <button
            onClick={() => handleSendMail(employee.email)}
            className="text-green-500 hover:text-green-700"
          >
            <FiMail />
          </button>
          <button
            onClick={() => handleViewDetails(employee)}
            className="text-gray-500 hover:text-gray-700"
          >
            <FiFileText />
          </button>
        </div>
      ),
    },
  ];

  const handleEdit = (id) => {
    const employeeToEdit = employees.find((employee) => employee.id === id);
    if (employeeToEdit) {
      setFormData(employeeToEdit);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((employee) => employee.id !== id));
  };

  const handleSendMail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const handleViewDetails = (employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Manage Employees</h1>
          <p className="text-gray-600">View and manage all employees</p>
        </div>
        <button
          onClick={() => {
            setSelectedEmployee(null); // Ensure no employee is selected
            setIsModalOpen(true);
          }}
          className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          Add Employee
        </button>
      </div>

      <Card title={`All Employees (${employees.length})`}>
        <Table columns={columns} data={employees} />
      </Card>

      {/* Modal for Adding/Editing Employee */}
      {isModalOpen && !selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-6xl h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-center">Employee Registration</h2>
            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div className="grid grid-cols-4 gap-8">
                <div className="col-span-2">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="emp_no" className="block text-sm font-medium text-gray-700">
                    Employee Number
                  </label>
                  <input
                    id="emp_no"
                    name="emp_no"
                    type="text"
                    value={formData.emp_no}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="exp_level" className="block text-sm font-medium text-gray-700">
                    Experience Level
                  </label>
                  <input
                    id="exp_level"
                    name="exp_level"
                    type="text"
                    value={formData.exp_level}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="designation" className="block text-sm font-medium text-gray-700">
                    Designation
                  </label>
                  <input
                    id="designation"
                    name="designation"
                    type="text"
                    value={formData.designation}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                    Department
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label htmlFor="comments" className="block text-sm font-medium text-gray-700">
                    Comments
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    value={formData.comments}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    rows="2"
                  ></textarea>
                </div>

                <div>
                  <label htmlFor="mobile_no" className="block text-sm font-medium text-gray-700">
                    Mobile Number
                  </label>
                  <input
                    id="mobile_no"
                    name="mobile_no"
                    type="text"
                    value={formData.mobile_no}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                    Role
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="rate" className="block text-sm font-medium text-gray-700">
                    Rate
                  </label>
                  <input
                    id="rate"
                    name="rate"
                    type="number"
                    value={formData.rate}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label htmlFor="email_signature" className="block text-sm font-medium text-gray-700">
                    Email Signature
                  </label>
                  <textarea
                    id="email_signature"
                    name="email_signature"
                    value={formData.email_signature}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    rows="2"
                  ></textarea>
                </div>

                <div className="col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    rows="2"
                    required
                  ></textarea>
                </div>

                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                    Country
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="pincode" className="block text-sm font-medium text-gray-700">
                    Pincode
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                    required
                  />
                </div>

                <div className="col-span-4">
                  <label htmlFor="profile_image" className="block text-sm font-medium text-gray-700">
                    Profile Picture
                  </label>
                  <input
                    id="profile_image"
                    name="profile_image"
                    type="file"
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        profile_image: e.target.files[0],
                      }))
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm"
                  />
                </div>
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
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Employee Details */}
      {isModalOpen && selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-4xl">
            <div className="border border-gray-300 p-6 rounded-lg shadow-inner">
              <h2 className="text-3xl font-bold mb-6 text-center underline">Employee Details</h2>
              <div className="space-y-4 text-lg leading-relaxed">
                <p><strong>Name:</strong> {selectedEmployee.name}</p>
                <p><strong>Employee Number:</strong> {selectedEmployee.emp_no}</p>
                <p><strong>Experience Level:</strong> {selectedEmployee.exp_level}</p>
                <p><strong>Designation:</strong> {selectedEmployee.designation}</p>
                <p><strong>Gender:</strong> {selectedEmployee.gender}</p>
                <p><strong>Department:</strong> {selectedEmployee.department}</p>
                <p><strong>Comments:</strong> {selectedEmployee.comments}</p>
                <p><strong>Mobile Number:</strong> {selectedEmployee.mobile_no}</p>
                <p><strong>Email:</strong> {selectedEmployee.email}</p>
                <p><strong>Role:</strong> {selectedEmployee.role}</p>
                <p><strong>Rate:</strong> {selectedEmployee.rate}</p>
                <p><strong>Address:</strong> {selectedEmployee.address}, {selectedEmployee.city}, {selectedEmployee.state}, {selectedEmployee.country}, {selectedEmployee.pincode}</p>
                <p><strong>Join Date:</strong> {selectedEmployee.join_date}</p>
                <p><strong>Status:</strong> {selectedEmployee.status}</p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
