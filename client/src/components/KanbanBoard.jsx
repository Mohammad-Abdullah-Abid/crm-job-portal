import { useState } from 'react';
import dealService from '../services/dealService';

const KanbanBoard = ({ deals, onDealUpdate, onDealClick, onDealDelete }) => {
  const stages = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];

  const [draggedDeal, setDraggedDeal] = useState(null);
  const [draggedOverStage, setDraggedOverStage] = useState(null);

  // Group deals by stage
  const dealsByStage = stages.reduce((acc, stage) => {
    acc[stage] = deals.filter((deal) => deal.stage === stage);
    return acc;
  }, {});

  const handleDragStart = (e, deal) => {
    setDraggedDeal(deal);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, stage) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDraggedOverStage(stage);
  };

  const handleDragLeave = () => {
    setDraggedOverStage(null);
  };

  const handleDrop = async (e, targetStage) => {
    e.preventDefault();
    setDraggedOverStage(null);

    if (!draggedDeal || draggedDeal.stage === targetStage) {
      setDraggedDeal(null);
      return;
    }

    try {
      await dealService.updateDealStage(draggedDeal._id, targetStage);
      onDealUpdate();
    } catch (error) {
      console.error('Error updating deal stage:', error);
      alert('Failed to update deal stage');
    }

    setDraggedDeal(null);
  };

  const getStageColor = (stage) => {
    const colors = {
      'Prospecting': 'bg-blue-100 border-blue-300',
      'Qualification': 'bg-yellow-100 border-yellow-300',
      'Proposal': 'bg-purple-100 border-purple-300',
      'Negotiation': 'bg-orange-100 border-orange-300',
      'Closed Won': 'bg-green-100 border-green-300',
      'Closed Lost': 'bg-red-100 border-red-300',
    };
    return colors[stage] || 'bg-gray-100 border-gray-300';
  };

  const getStageTextColor = (stage) => {
    const colors = {
      'Prospecting': 'text-blue-800',
      'Qualification': 'text-yellow-800',
      'Proposal': 'text-purple-800',
      'Negotiation': 'text-orange-800',
      'Closed Won': 'text-green-800',
      'Closed Lost': 'text-red-800',
    };
    return colors[stage] || 'text-gray-800';
  };

  return (
    <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
      {stages.map((stage) => (
        <div
          key={stage}
          className={`flex-shrink-0 w-72 sm:w-80 ${getStageColor(stage)} rounded-lg border-2 ${
            draggedOverStage === stage ? 'border-blue-500 border-dashed' : ''
          }`}
          onDragOver={(e) => handleDragOver(e, stage)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, stage)}
        >
          {/* Stage Header */}
          <div className={`p-4 border-b-2 ${getStageColor(stage)}`}>
            <h3 className={`font-semibold ${getStageTextColor(stage)}`}>
              {stage}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {dealsByStage[stage]?.length || 0} deal(s)
            </p>
          </div>

          {/* Deal Cards */}
          <div className="p-2 min-h-[200px] max-h-[calc(100vh-250px)] sm:max-h-[calc(100vh-300px)] overflow-y-auto">
            {dealsByStage[stage]?.map((deal) => (
              <div
                key={deal._id}
                draggable
                onDragStart={(e) => handleDragStart(e, deal)}
                className="bg-white rounded-lg shadow-sm p-4 mb-2 cursor-move hover:shadow-md transition-shadow"
                onClick={() => onDealClick(deal)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900 text-sm flex-1">
                    {deal.name}
                  </h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm('Are you sure you want to delete this deal?')) {
                        onDealDelete(deal._id);
                      }
                    }}
                    className="text-red-500 hover:text-red-700 ml-2"
                    title="Delete"
                  >
                    <svg
                      className="w-4 h-4"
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

                {deal.amount > 0 && (
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    ${deal.amount.toLocaleString()}
                  </p>
                )}

                {deal.account && (
                  <p className="text-xs text-gray-500 mb-1">
                    Account: {deal.account.name}
                  </p>
                )}

                {deal.contact && (
                  <p className="text-xs text-gray-500 mb-1">
                    Contact: {deal.contact.firstName} {deal.contact.lastName}
                  </p>
                )}

                {deal.probability > 0 && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-500">Probability</span>
                      <span className="text-gray-700 font-medium">{deal.probability}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-blue-600 h-1.5 rounded-full"
                        style={{ width: `${deal.probability}%` }}
                      />
                    </div>
                  </div>
                )}

                {deal.assignedTo && (
                  <p className="text-xs text-gray-500 mt-2">
                    Assigned: {deal.assignedTo.name}
                  </p>
                )}
              </div>
            ))}

            {(!dealsByStage[stage] || dealsByStage[stage].length === 0) && (
              <div className="text-center text-gray-400 text-sm py-8">
                No deals in this stage
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;

