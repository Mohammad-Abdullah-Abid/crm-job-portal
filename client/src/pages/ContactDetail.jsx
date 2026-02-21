import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import contactService from '../services/contactService';
import activityService from '../services/activityService';
import userService from '../services/userService';
import accountService from '../services/accountService';
import ActivityTimeline from '../components/ActivityTimeline';
import ActivityForm from '../components/ActivityForm';
import ConfirmDialog from '../components/ConfirmDialog';
import Skeleton from '../components/Skeleton';

const ContactDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activities, setActivities] = useState([]);
  const [isActivityFormOpen, setIsActivityFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadContact();
    loadActivities();
    loadUsers();
  }, [id]);

  const loadContact = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await contactService.getContact(id);
      setContact(data);
    } catch (error) {
      console.error('Error loading contact:', error);
      setError('Failed to load contact');
    } finally {
      setLoading(false);
    }
  };

  const loadActivities = async () => {
    try {
      const data = await activityService.getActivities({ contact: id });
      setActivities(data);
    } catch (error) {
      console.error('Error loading activities:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const handleActivitySave = async (formData) => {
    try {
      if (editingActivity) {
        await activityService.updateActivity(editingActivity._id, formData);
        success('Activity updated successfully');
      } else {
        await activityService.createActivity(formData);
        success('Activity created successfully');
      }
      setIsActivityFormOpen(false);
      setEditingActivity(null);
      loadActivities();
    } catch (error) {
      console.error('Error saving activity:', error);
      showError(error.response?.data?.message || 'Failed to save activity');
    }
  };

  const handleDelete = () => {
    setDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await contactService.deleteContact(id);
      success('Contact deleted successfully');
      navigate('/contacts');
    } catch (error) {
      console.error('Error deleting contact:', error);
      showError('Failed to delete contact');
    } finally {
      setDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton variant="title" className="h-8 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Skeleton variant="card" className="h-48" />
            <Skeleton variant="card" className="h-48" />
          </div>
          <div className="space-y-4">
            <Skeleton variant="card" className="h-32" />
            <Skeleton variant="card" className="h-32" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !contact) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error || 'Contact not found'}
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/contacts"
            className="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block"
          >
            ← Back to Contacts
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            {contact.firstName} {contact.lastName}
          </h1>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <Link
            to={`/contacts/${id}/edit`}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-sm text-gray-900">{contact.email}</dd>
              </div>
              {contact.phone && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Phone</dt>
                  <dd className="mt-1 text-sm text-gray-900">{contact.phone}</dd>
                </div>
              )}
              {contact.mobile && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Mobile</dt>
                  <dd className="mt-1 text-sm text-gray-900">{contact.mobile}</dd>
                </div>
              )}
              {contact.jobTitle && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Job Title</dt>
                  <dd className="mt-1 text-sm text-gray-900">{contact.jobTitle}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Address */}
          {contact.address && (
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Address</h2>
              <div className="text-sm text-gray-900">
                {contact.address.street && <div>{contact.address.street}</div>}
                {(contact.address.city || contact.address.state || contact.address.zipCode) && (
                  <div>
                    {contact.address.city}
                    {contact.address.city && contact.address.state && ', '}
                    {contact.address.state} {contact.address.zipCode}
                  </div>
                )}
                {contact.address.country && <div>{contact.address.country}</div>}
              </div>
            </div>
          )}

          {/* Activities */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Activities</h2>
              <button
                onClick={() => {
                  setEditingActivity(null);
                  setIsActivityFormOpen(true);
                }}
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Activity
              </button>
            </div>
            <ActivityTimeline
              activities={activities}
              onActivityUpdate={loadActivities}
              onActivityClick={(activity) => {
                setEditingActivity(activity);
                setIsActivityFormOpen(true);
              }}
              onActivityDelete={loadActivities}
              contacts={[contact]}
              users={users}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account */}
          {contact.account && (
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Account</h3>
              <Link
                to={`/accounts/${contact.account._id}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                {contact.account.name}
              </Link>
              {contact.account.industry && (
                <p className="text-sm text-gray-500 mt-1">{contact.account.industry}</p>
              )}
            </div>
          )}

          {/* Assigned To */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Assigned To</h3>
            <p className="text-sm text-gray-900">
              {contact.assignedTo?.name || 'Unassigned'}
            </p>
            {contact.assignedTo?.email && (
              <p className="text-sm text-gray-500">{contact.assignedTo.email}</p>
            )}
          </div>

          {/* Created Info */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Details</h3>
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Created By</dt>
                <dd className="text-sm text-gray-900">
                  {contact.createdBy?.name || 'Unknown'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Created</dt>
                <dd className="text-sm text-gray-900">
                  {new Date(contact.createdAt).toLocaleDateString()}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Activity Form Modal */}
      <ActivityForm
        isOpen={isActivityFormOpen}
        onClose={() => {
          setIsActivityFormOpen(false);
          setEditingActivity(null);
        }}
        activity={editingActivity}
        onSave={handleActivitySave}
        contacts={[contact]}
        users={users}
      />

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm}
        onClose={() => setDeleteConfirm(false)}
        onConfirm={confirmDelete}
        title="Delete Contact"
        message={`Are you sure you want to delete "${contact?.firstName} ${contact?.lastName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default ContactDetail;

