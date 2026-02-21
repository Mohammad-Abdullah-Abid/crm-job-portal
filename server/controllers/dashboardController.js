import Lead from '../models/Lead.js';
import Deal from '../models/Deal.js';
import Contact from '../models/Contact.js';
import Account from '../models/Account.js';

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    // Total Leads
    const totalLeads = await Lead.countDocuments();

    // Total Deals
    const totalDeals = await Deal.countDocuments();

    // Won Revenue (sum of Closed Won deals)
    const wonDeals = await Deal.find({ stage: 'Closed Won' });
    const wonRevenue = wonDeals.reduce((sum, deal) => sum + (deal.amount || 0), 0);

    // Total Contacts
    const totalContacts = await Contact.countDocuments();

    // Total Accounts
    const totalAccounts = await Account.countDocuments();

    // Deals by Stage
    const dealsByStage = await Deal.aggregate([
      {
        $group: {
          _id: '$stage',
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Leads by Status
    const leadsByStatus = await Lead.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Recent activities count (optional - if you want to add this)
    // const recentActivities = await Activity.countDocuments({
    //   date: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    // });

    res.json({
      totals: {
        leads: totalLeads,
        deals: totalDeals,
        contacts: totalContacts,
        accounts: totalAccounts,
        wonRevenue,
      },
      dealsByStage: dealsByStage.map((item) => ({
        stage: item._id,
        count: item.count,
        totalAmount: item.totalAmount || 0,
      })),
      leadsByStatus: leadsByStatus.map((item) => ({
        status: item._id,
        count: item.count,
      })),
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


