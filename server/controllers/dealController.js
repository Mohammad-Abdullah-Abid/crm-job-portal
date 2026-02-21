import Deal from '../models/Deal.js';

// @desc    Get all deals
// @route   GET /api/deals
// @access  Private
export const getDeals = async (req, res) => {
  try {
    const { stage, account, assignedTo } = req.query;
    const filter = {};

    if (stage) {
      filter.stage = stage;
    }

    if (account) {
      filter.account = account;
    }

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    const deals = await Deal.find(filter)
      .populate('account', 'name')
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(deals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single deal
// @route   GET /api/deals/:id
// @access  Private
export const getDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate('account', 'name website phone industry')
      .populate('contact', 'firstName lastName email phone')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }

    res.json(deal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new deal
// @route   POST /api/deals
// @access  Private
export const createDeal = async (req, res) => {
  try {
    const {
      name,
      amount,
      stage,
      closeDate,
      probability,
      account,
      contact,
      description,
      assignedTo,
    } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({ message: 'Please provide a deal name' });
    }

    const deal = await Deal.create({
      name,
      amount: amount || 0,
      stage: stage || 'Prospecting',
      closeDate: closeDate ? new Date(closeDate) : null,
      probability: probability || 0,
      account,
      contact,
      description,
      assignedTo: assignedTo || req.user._id,
      createdBy: req.user._id,
    });

    const populatedDeal = await Deal.findById(deal._id)
      .populate('account', 'name')
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json(populatedDeal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update deal
// @route   PUT /api/deals/:id
// @access  Private
export const updateDeal = async (req, res) => {
  try {
    const {
      name,
      amount,
      stage,
      closeDate,
      probability,
      account,
      contact,
      description,
      assignedTo,
    } = req.body;

    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }

    // Update fields
    if (name) deal.name = name;
    if (amount !== undefined) deal.amount = amount;
    if (stage) deal.stage = stage;
    if (closeDate !== undefined) deal.closeDate = closeDate ? new Date(closeDate) : null;
    if (probability !== undefined) deal.probability = probability;
    if (account !== undefined) deal.account = account;
    if (contact !== undefined) deal.contact = contact;
    if (description !== undefined) deal.description = description;
    if (assignedTo !== undefined) deal.assignedTo = assignedTo;

    const updatedDeal = await deal.save();

    const populatedDeal = await Deal.findById(updatedDeal._id)
      .populate('account', 'name')
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedDeal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update deal stage
// @route   PATCH /api/deals/:id/stage
// @access  Private
export const updateDealStage = async (req, res) => {
  try {
    const { stage } = req.body;

    if (!stage) {
      return res.status(400).json({ message: 'Please provide a stage' });
    }

    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }

    deal.stage = stage;
    const updatedDeal = await deal.save();

    const populatedDeal = await Deal.findById(updatedDeal._id)
      .populate('account', 'name')
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedDeal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete deal
// @route   DELETE /api/deals/:id
// @access  Private
export const deleteDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }

    await deal.deleteOne();

    res.json({ message: 'Deal removed', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


