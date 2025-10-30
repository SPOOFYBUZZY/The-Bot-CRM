import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Register = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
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
    userType: '', // Added userType to formData
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [userType, setUserType] = useState(''); // Track user type selection
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleUserTypeSelection = (type) => {
    if (type === 'Employee') {
      navigate('/employee-register'); // Navigate to employee registration page
    } else if (type === 'Customer') {
      navigate('/customer-register'); // Navigate to customer registration page
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.userType) {
      setError('Please select whether you are an Employee or a Customer.');
      return;
    }

    if (formData.userType === 'Customer') {
      const confirmCustomer = window.confirm('Are you sure you want to register as a Customer?');
      if (confirmCustomer) {
        navigate('/customer-register'); // Navigate to customer registration page
      }
    } else if (formData.userType === 'Employee') {
      const confirmEmployee = window.confirm('Are you sure you want to register as an Employee?');
      if (confirmEmployee) {
        navigate('/employee-register'); // Navigate to employee registration page
      }
    } else {
      setError('Invalid user type selected.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="bg-black text-white p-8 text-center">
            <h1 className="text-3xl font-bold mb-2">CRM System</h1>
            <p className="text-gray-400">Register a new account</p>
          </div>

          <div className="p-8 space-y-6">
            <h2 className="text-lg font-bold mb-4">Are you an Employee or a Customer?</h2>
            <div className="flex justify-around">
              <button
                onClick={() => handleUserTypeSelection('Employee')}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Employee
              </button>
              <button
                onClick={() => handleUserTypeSelection('Customer')}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
              >
                Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};