import Account from '../models/Account.js';
import Contact from '../models/Contact.js';
import Deal from '../models/Deal.js';

// @desc    Get all accounts
// @route   GET /api/accounts
// @access  Private
export const getAccounts = async (req, res) => {
  try {
    const { assignedTo } = req.query;
    const filter = {};

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    const accounts = await Account.find(filter)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(accounts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single account with related contacts and deals
// @route   GET /api/accounts/:id
// @access  Private
export const getAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    // Get related contacts
    const contacts = await Contact.find({ account: account._id })
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    // Get related deals
    const deals = await Deal.find({ account: account._id })
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      ...account.toObject(),
      contacts,
      deals,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new account
// @route   POST /api/accounts
// @access  Private
export const createAccount = async (req, res) => {
  try {
    const {
      name,
      website,
      phone,
      industry,
      employees,
      address,
      description,
      assignedTo,
    } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({ message: 'Please provide an account name' });
    }

    const account = await Account.create({
      name,
      website,
      phone,
      industry,
      employees,
      address,
      description,
      assignedTo: assignedTo || req.user._id,
      createdBy: req.user._id,
    });

    const populatedAccount = await Account.findById(account._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json(populatedAccount);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update account
// @route   PUT /api/accounts/:id
// @access  Private
export const updateAccount = async (req, res) => {
  try {
    const {
      name,
      website,
      phone,
      industry,
      employees,
      address,
      description,
      assignedTo,
    } = req.body;

    const account = await Account.findById(req.params.id);

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    // Update fields
    if (name) account.name = name;
    if (website !== undefined) account.website = website;
    if (phone !== undefined) account.phone = phone;
    if (industry !== undefined) account.industry = industry;
    if (employees !== undefined) account.employees = employees;
    if (address !== undefined) account.address = address;
    if (description !== undefined) account.description = description;
    if (assignedTo !== undefined) account.assignedTo = assignedTo;

    const updatedAccount = await account.save();

    const populatedAccount = await Account.findById(updatedAccount._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedAccount);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete account
// @route   DELETE /api/accounts/:id
// @access  Private
export const deleteAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    // Check if account has related contacts or deals
    const contactsCount = await Contact.countDocuments({ account: account._id });
    const dealsCount = await Deal.countDocuments({ account: account._id });

    if (contactsCount > 0 || dealsCount > 0) {
      return res.status(400).json({
        message: `Cannot delete account. It has ${contactsCount} contact(s) and ${dealsCount} deal(s) associated with it.`,
      });
    }

    await account.deleteOne();

    res.json({ message: 'Account removed', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


