import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import dashboardService from '../services/dashboardService';
import StatWidget from '../components/StatWidget';
import DealsByStageChart from '../components/DealsByStageChart';
import LeadsByStatusChart from '../components/LeadsByStatusChart';
import { DashboardSkeleton } from '../components/SkeletonLoader';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-600">
          Welcome back, {user?.name}! Here's an overview of your CRM.
        </p>
      </div>

      {/* Stat Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatWidget
          title="Total Leads"
          value={stats?.totals?.leads || 0}
          subtitle="All leads in system"
          icon="🎯"
          color="blue"
        />
        <StatWidget
          title="Total Deals"
          value={stats?.totals?.deals || 0}
          subtitle="All active deals"
          icon="🤝"
          color="purple"
        />
        <StatWidget
          title="Won Revenue"
          value={stats?.totals?.wonRevenue || 0}
          subtitle="From closed won deals"
          icon="💰"
          color="green"
        />
        <StatWidget
          title="Total Contacts"
          value={stats?.totals?.contacts || 0}
          subtitle="All contacts"
          icon="👥"
          color="orange"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Deals by Stage Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Deals by Stage</h2>
            <Link
              to="/deals"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              View All →
            </Link>
          </div>
          <DealsByStageChart data={stats?.dealsByStage || []} />
        </div>

        {/* Leads by Status Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Leads by Status</h2>
            <Link
              to="/leads"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              View All →
            </Link>
          </div>
          <LeadsByStatusChart data={stats?.leadsByStatus || []} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/leads"
            className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <span className="text-3xl mb-2">🎯</span>
            <span className="text-sm font-medium text-gray-700">Create Lead</span>
          </Link>
          <Link
            to="/contacts"
            className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <span className="text-3xl mb-2">👥</span>
            <span className="text-sm font-medium text-gray-700">Add Contact</span>
          </Link>
          <Link
            to="/accounts"
            className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <span className="text-3xl mb-2">🏢</span>
            <span className="text-sm font-medium text-gray-700">New Account</span>
          </Link>
          <Link
            to="/deals"
            className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <span className="text-3xl mb-2">🤝</span>
            <span className="text-sm font-medium text-gray-700">Create Deal</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
