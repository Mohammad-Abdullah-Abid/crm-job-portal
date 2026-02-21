import { useState, useEffect } from 'react';

const ConvertLeadModal = ({ isOpen, onClose, lead, onConvert }) => {
  const [formData, setFormData] = useState({
    dealName: '',
    dealAmount: '',
    closeDate: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (lead && isOpen) {
      setFormData({
        dealName: `Deal for ${lead.firstName} ${lead.lastName}`,
        dealAmount: '',
        closeDate: '',
      });
      setErrors({});
    }
  }, [lead, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.dealName.trim()) {
      newErrors.dealName = 'Deal name is required';
    }

    if (formData.dealAmount && isNaN(formData.dealAmount)) {
      newErrors.dealAmount = 'Amount must be a number';
    }

    if (formData.closeDate && new Date(formData.closeDate) < new Date()) {
      newErrors.closeDate = 'Close date cannot be in the past';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onConvert({
        dealName: formData.dealName,
        dealAmount: formData.dealAmount ? parseFloat(formData.dealAmount) : 0,
        closeDate: formData.closeDate || null,
      });
    }
  };

  if (!isOpen || !lead) return null;

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full mx-4">
          <form onSubmit={handleSubmit}>
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 max-h-[calc(100vh-200px)] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Convert Lead
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Warning/Info */}
              <div className="mb-4 bg-blue-50 border border-blue-200 rounded-md p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-blue-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-blue-700">
                      This will create an Account, Contact, and Deal from this
                      lead, then remove the lead.
                    </p>
                  </div>
                </div>
              </div>

              {/* Lead Info */}
              <div className="mb-4 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Lead:</span> {lead.firstName}{' '}
                  {lead.lastName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Email:</span> {lead.email}
                </p>
                {lead.company && (
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Company:</span> {lead.company}
                  </p>
                )}
              </div>

              {/* Deal Name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Deal Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="dealName"
                  value={formData.dealName}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                    errors.dealName ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter deal name"
                />
                {errors.dealName && (
                  <p className="mt-1 text-sm text-red-600">{errors.dealName}</p>
                )}
              </div>

              {/* Deal Amount */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Deal Amount
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">$</span>
                  </div>
                  <input
                    type="number"
                    name="dealAmount"
                    value={formData.dealAmount}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className={`block w-full pl-7 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                      errors.dealAmount ? 'border-red-500' : ''
                    }`}
                    placeholder="0.00"
                  />
                </div>
                {errors.dealAmount && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.dealAmount}
                  </p>
                )}
              </div>

              {/* Close Date */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Expected Close Date
                </label>
                <input
                  type="date"
                  name="closeDate"
                  value={formData.closeDate}
                  onChange={handleChange}
                  min={today}
                  className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                    errors.closeDate ? 'border-red-500' : ''
                  }`}
                />
                {errors.closeDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.closeDate}</p>
                )}
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="submit"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Convert Lead
              </button>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConvertLeadModal;

