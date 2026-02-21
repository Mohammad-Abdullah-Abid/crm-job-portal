import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import dealService from '../services/dealService';
import activityService from '../services/activityService';
import accountService from '../services/accountService';
import contactService from '../services/contactService';
import userService from '../services/userService';
import KanbanBoard from '../components/KanbanBoard';
import DealModal from '../components/DealModal';
import ActivityTimeline from '../components/ActivityTimeline';
import ActivityForm from '../components/ActivityForm';
import ConfirmDialog from '../components/ConfirmDialog';
import Skeleton from '../components/Skeleton';

const Deals = () => {
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [dealActivities, setDealActivities] = useState([]);
  const [isActivityFormOpen, setIsActivityFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadDeals();
    loadAccounts();
    loadContacts();
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error loading users:', error);
      setUsers([user].filter(Boolean));
    }
  };

  const loadAccounts = async () => {
    try {
      const data = await accountService.getAccounts();
      setAccounts(data);
    } catch (error) {
      console.error('Error loading accounts:', error);
    }
  };

  const loadContacts = async () => {
    try {
      const data = await contactService.getContacts();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const loadDeals = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await dealService.getDeals();
      setDeals(data);
    } catch (error) {
      console.error('Error loading deals:', error);
      setError('Failed to load deals');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingDeal(null);
    setIsModalOpen(true);
  };

  const handleDealClick = async (deal) => {
    setEditingDeal(deal);
    setIsModalOpen(true);
    // Load activities for this deal
    try {
      const activities = await activityService.getActivities({ deal: deal._id });
      setDealActivities(activities);
    } catch (error) {
      console.error('Error loading deal activities:', error);
      setDealActivities([]);
    }
  };

  const handleDelete = (id) => {
    const deal = deals.find((d) => d._id === id);
    setDeleteConfirm({ id, name: deal?.name });
  };

  const confirmDelete = async () => {
    try {
      await dealService.deleteDeal(deleteConfirm.id);
      success('Deal deleted successfully');
      loadDeals();
      if (editingDeal?._id === deleteConfirm.id) {
        setEditingDeal(null);
        setDealActivities([]);
      }
    } catch (error) {
      console.error('Error deleting deal:', error);
      showError('Failed to delete deal');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const handleSave = async (formData) => {
    try {
      if (editingDeal) {
        await dealService.updateDeal(editingDeal._id, formData);
        success('Deal updated successfully');
      } else {
        await dealService.createDeal(formData);
        success('Deal created successfully');
      }
      setIsModalOpen(false);
      setEditingDeal(null);
      setDealActivities([]);
      loadDeals();
    } catch (error) {
      console.error('Error saving deal:', error);
      showError(error.response?.data?.message || 'Failed to save deal');
    }
  };

  const loadDealActivities = async (dealId) => {
    try {
      const activities = await activityService.getActivities({ deal: dealId });
      setDealActivities(activities);
    } catch (error) {
      console.error('Error loading deal activities:', error);
      setDealActivities([]);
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
      if (editingDeal) {
        loadDealActivities(editingDeal._id);
      }
    } catch (error) {
      console.error('Error saving activity:', error);
      showError(error.response?.data?.message || 'Failed to save activity');
    }
  };

  if (loading && deals.length === 0) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Deals</h1>
          <p className="mt-2 text-sm text-gray-600">
            Track and manage your sales deals and opportunities
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex-shrink-0 w-80">
                <Skeleton variant="card" className="h-64" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Deals</h1>
          <p className="mt-2 text-sm text-gray-600">
            Track and manage your sales deals and opportunities
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg
            className="w-5 h-5 mr-2"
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
          Create Deal
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Kanban Board */}
      <div className="bg-gray-50 rounded-lg p-4">
        <KanbanBoard
          deals={deals}
          onDealUpdate={loadDeals}
          onDealClick={handleDealClick}
          onDealDelete={handleDelete}
        />
      </div>

      {/* Deal Modal */}
      <DealModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingDeal(null);
          setDealActivities([]);
        }}
        deal={editingDeal}
        onSave={handleSave}
        accounts={accounts}
        contacts={contacts}
        users={users}
      />

      {/* Activities Section - shown when deal is selected */}
      {editingDeal && (
        <div className="mt-6 bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Activities for {editingDeal.name}</h2>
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
            activities={dealActivities}
            onActivityUpdate={() => loadDealActivities(editingDeal._id)}
            onActivityClick={(activity) => {
              setEditingActivity(activity);
              setIsActivityFormOpen(true);
            }}
            onActivityDelete={() => loadDealActivities(editingDeal._id)}
            deals={[editingDeal]}
            users={users}
          />
        </div>
      )}

      {/* Activity Form Modal */}
      <ActivityForm
        isOpen={isActivityFormOpen}
        onClose={() => {
          setIsActivityFormOpen(false);
          setEditingActivity(null);
        }}
        activity={editingActivity}
        onSave={handleActivitySave}
        deals={editingDeal ? [editingDeal] : []}
        contacts={contacts}
        users={users}
      />

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={confirmDelete}
        title="Delete Deal"
        message={`Are you sure you want to delete the deal "${deleteConfirm?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default Deals;
