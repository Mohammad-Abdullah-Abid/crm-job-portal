import { useState, useEffect } from 'react';

const ActivityForm = ({ isOpen, onClose, activity, onSave, leads = [], contacts = [], deals = [], users = [] }) => {
  const [formData, setFormData] = useState({
    type: 'Call',
    subject: '',
    description: '',
    date: '',
    duration: '',
    lead: '',
    contact: '',
    deal: '',
    assignedTo: '',
  });

  const [errors, setErrors] = useState({});

  const activityTypes = ['Call', 'Meeting', 'Email'];

  useEffect(() => {
    if (activity && isOpen) {
      setFormData({
        type: activity.type || 'Call',
        subject: activity.subject || '',
        description: activity.description || '',
        date: activity.date ? new Date(activity.date).toISOString().slice(0, 16) : '',
        duration: activity.duration || '',
        lead: activity.lead?._id || activity.lead || '',
        contact: activity.contact?._id || activity.contact || '',
        deal: activity.deal?._id || activity.deal || '',
        assignedTo: activity.assignedTo?._id || activity.assignedTo || '',
      });
    } else if (isOpen) {
      // Pre-fill based on context
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      setFormData({
        type: 'Call',
        subject: '',
        description: '',
        date: now.toISOString().slice(0, 16),
        duration: '',
        lead: leads.length === 1 ? leads[0]._id : '',
        contact: contacts.length === 1 ? contacts[0]._id : '',
        deal: deals.length === 1 ? deals[0]._id : '',
        assignedTo: '',
      });
    }
    setErrors({});
  }, [activity, isOpen, leads, contacts, deals]);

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

  const validate = () => {
    const newErrors = {};

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (formData.duration && (isNaN(formData.duration) || formData.duration < 0)) {
      newErrors.duration = 'Duration must be a positive number';
    }

    if (!formData.lead && !formData.contact && !formData.deal) {
      newErrors.relationship = 'Please link to a Lead, Contact, or Deal';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSave({
      ...formData,
      duration: formData.duration ? parseInt(formData.duration) : 0,
      // Only include the relationship that was selected
      lead: formData.lead || undefined,
      contact: formData.contact || undefined,
      deal: formData.deal || undefined,
    });
  };

  if (!isOpen) return null;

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
                  {activity ? 'Edit Activity' : 'Create Activity'}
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

              <div className="space-y-4">
                {/* Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    {activityTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                      errors.subject ? 'border-red-500' : ''
                    }`}
                    placeholder="Enter activity subject"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                  )}
                </div>

                {/* Date & Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Date & Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                      errors.date ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.date && (
                    <p className="mt-1 text-sm text-red-600">{errors.date}</p>
                  )}
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    min="0"
                    className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm ${
                      errors.duration ? 'border-red-500' : ''
                    }`}
                    placeholder="e.g., 30"
                  />
                  {errors.duration && (
                    <p className="mt-1 text-sm text-red-600">{errors.duration}</p>
                  )}
                </div>

                {/* Relationships - at least one required */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Link To <span className="text-red-500">*</span> (select at least one)
                  </label>
                  
                  {leads.length > 0 && (
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Lead</label>
                      <select
                        name="lead"
                        value={formData.lead}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="">Select Lead</option>
                        {leads.map((lead) => (
                          <option key={lead._id} value={lead._id}>
                            {lead.firstName} {lead.lastName} - {lead.email}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {contacts.length > 0 && (
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Contact</label>
                      <select
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="">Select Contact</option>
                        {contacts.map((contact) => (
                          <option key={contact._id} value={contact._id}>
                            {contact.firstName} {contact.lastName} - {contact.email}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {deals.length > 0 && (
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Deal</label>
                      <select
                        name="deal"
                        value={formData.deal}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      >
                        <option value="">Select Deal</option>
                        {deals.map((deal) => (
                          <option key={deal._id} value={deal._id}>
                            {deal.name} - ${deal.amount?.toLocaleString() || '0'}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {errors.relationship && (
                    <p className="mt-1 text-sm text-red-600">{errors.relationship}</p>
                  )}
                </div>

                {/* Assigned To */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Assign To
                  </label>
                  <select
                    name="assignedTo"
                    value={formData.assignedTo}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  >
                    <option value="">Unassigned</option>
                    {users.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.name} ({user.email})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    placeholder="Enter activity description or notes"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="submit"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                {activity ? 'Update Activity' : 'Create Activity'}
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

export default ActivityForm;

