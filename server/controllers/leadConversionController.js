import mongoose from 'mongoose';
import Lead from '../models/Lead.js';
import Account from '../models/Account.js';
import Contact from '../models/Contact.js';
import Deal from '../models/Deal.js';

// @desc    Convert lead to Account, Contact, and Deal
// @route   POST /api/leads/:id/convert
// @access  Private
export const convertLead = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;
    const { dealAmount, dealName, closeDate } = req.body;

    // Get the lead
    const lead = await Lead.findById(id).session(session);

    if (!lead) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ message: 'Lead not found' });
    }

    // Check if lead is already converted (optional: add a converted flag)
    if (lead.status === 'Qualified' && lead.notes?.includes('[CONVERTED]')) {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ message: 'Lead has already been converted' });
    }

    // 1. Create Account
    const accountData = {
      name: lead.company || `${lead.firstName} ${lead.lastName} Company`,
      phone: lead.phone,
      website: '',
      industry: '',
      assignedTo: lead.assignedTo || req.user._id,
      createdBy: req.user._id,
    };

    const account = await Account.create([accountData], { session });

    // 2. Create Contact
    const contactData = {
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      jobTitle: lead.jobTitle,
      account: account[0]._id,
      assignedTo: lead.assignedTo || req.user._id,
      createdBy: req.user._id,
    };

    const contact = await Contact.create([contactData], { session });

    // 3. Create Deal
    const dealData = {
      name: dealName || `Deal for ${lead.firstName} ${lead.lastName}`,
      amount: dealAmount || 0,
      stage: 'Prospecting',
      closeDate: closeDate ? new Date(closeDate) : null,
      probability: 10, // Default probability for Prospecting stage
      account: account[0]._id,
      contact: contact[0]._id,
      assignedTo: lead.assignedTo || req.user._id,
      createdBy: req.user._id,
    };

    const deal = await Deal.create([dealData], { session });

    // 4. Delete the lead
    await Lead.findByIdAndDelete(id).session(session);

    // Commit transaction
    await session.commitTransaction();
    session.endSession();

    // Populate the created records
    const populatedAccount = await Account.findById(account[0]._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    const populatedContact = await Contact.findById(contact[0]._id)
      .populate('account', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    const populatedDeal = await Deal.findById(deal[0]._id)
      .populate('account', 'name')
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json({
      message: 'Lead converted successfully',
      account: populatedAccount,
      contact: populatedContact,
      deal: populatedDeal,
    });
  } catch (error) {
    // Abort transaction on error
    await session.abortTransaction();
    session.endSession();

    console.error('Lead conversion error:', error);
    res.status(500).json({
      message: 'Error converting lead',
      error: error.message,
    });
  }
};


