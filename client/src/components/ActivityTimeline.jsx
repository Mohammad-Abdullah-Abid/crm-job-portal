import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import activityService from '../services/activityService';
import ConfirmDialog from './ConfirmDialog';

const ActivityTimeline = ({ activities, onActivityUpdate, onActivityClick, onActivityDelete, leads = [], contacts = [], deals = [], users = [] }) => {
  const { success, error: showError } = useToast();
  const [expandedId, setExpandedId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'Call':
        return '📞';
      case 'Meeting':
        return '🤝';
      case 'Email':
        return '📧';
      default:
        return '📅';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'Call':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Meeting':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Email':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
  };

  const getLinkedEntity = (activity) => {
    if (activity.lead) {
      return {
        type: 'Lead',
        name: `${activity.lead.firstName} ${activity.lead.lastName}`,
        email: activity.lead.email,
      };
    }
    if (activity.contact) {
      return {
        type: 'Contact',
        name: `${activity.contact.firstName} ${activity.contact.lastName}`,
        email: activity.contact.email,
      };
    }
    if (activity.deal) {
      return {
        type: 'Deal',
        name: activity.deal.name,
        amount: activity.deal.amount,
      };
    }
    return null;
  };

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">📅</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
        <p className="text-gray-500">Start tracking interactions by creating your first activity.</p>
      </div>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.map((activity, activityIdx) => {
          const linkedEntity = getLinkedEntity(activity);
          const isExpanded = expandedId === activity._id;

          return (
            <li key={activity._id}>
              <div className="relative pb-8">
                {activityIdx !== activities.length - 1 && (
                  <span
                    className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                    aria-hidden="true"
                  />
                )}
                <div className="relative flex space-x-3">
                  <div>
                    <span
                      className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white border-2 ${getActivityColor(activity.type)}`}
                    >
                      <span className="text-sm">{getActivityIcon(activity.type)}</span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {activity.subject}
                          </p>
                          <p className="mt-0.5 text-sm text-gray-500">
                            {formatDate(activity.date)}
                            {activity.duration > 0 && ` • ${activity.duration} min`}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : activity._id)}
                            className="text-gray-400 hover:text-gray-600"
                            title={isExpanded ? 'Collapse' : 'Expand'}
                          >
                            <svg
                              className={`w-5 h-5 transition-transform ${isExpanded ? 'transform rotate-180' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </button>
                          {onActivityClick && (
                            <button
                              onClick={() => onActivityClick(activity)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Edit"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                              </svg>
                            </button>
                          )}
                          {onActivityDelete && (
                            <button
                              onClick={() => setDeleteConfirm(activity)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete"
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                      
                      {isExpanded && (
                        <div className="mt-2 space-y-2 text-sm">
                          {activity.description && (
                            <p className="text-gray-700">{activity.description}</p>
                          )}
                          {linkedEntity && (
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">Linked to:</span>
                              <span className="font-medium text-gray-900">
                                {linkedEntity.type}: {linkedEntity.name}
                              </span>
                            </div>
                          )}
                          {activity.assignedTo && (
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">Assigned to:</span>
                              <span className="font-medium text-gray-900">
                                {activity.assignedTo.name}
                              </span>
                            </div>
                          )}
                          {activity.createdBy && (
                            <div className="flex items-center space-x-2">
                              <span className="text-gray-500">Created by:</span>
                              <span className="font-medium text-gray-900">
                                {activity.createdBy.name}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={async () => {
          try {
            await activityService.deleteActivity(deleteConfirm._id);
            success('Activity deleted successfully');
            if (onActivityUpdate) onActivityUpdate();
          } catch (error) {
            console.error('Error deleting activity:', error);
            showError('Failed to delete activity');
          } finally {
            setDeleteConfirm(null);
          }
        }}
        title="Delete Activity"
        message={`Are you sure you want to delete the activity "${deleteConfirm?.subject}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default ActivityTimeline;

