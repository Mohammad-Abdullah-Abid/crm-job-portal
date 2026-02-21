import Lead from '../models/Lead.js';

// @desc    Get all leads
// @route   GET /api/leads
// @access  Private
export const getLeads = async (req, res) => {
  try {
    const { status, assignedTo } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    const leads = await Lead.find(filter)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(leads);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Private
export const getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    res.json(lead);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new lead
// @route   POST /api/leads
// @access  Private
export const createLead = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      jobTitle,
      status,
      source,
      assignedTo,
      notes,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email) {
      return res
        .status(400)
        .json({ message: 'Please provide firstName, lastName, and email' });
    }

    const lead = await Lead.create({
      firstName,
      lastName,
      email,
      phone,
      company,
      jobTitle,
      status: status || 'New',
      source,
      assignedTo: assignedTo || req.user._id,
      notes,
      createdBy: req.user._id,
    });

    const populatedLead = await Lead.findById(lead._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json(populatedLead);
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Lead with this email already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Private
export const updateLead = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      jobTitle,
      status,
      source,
      assignedTo,
      notes,
    } = req.body;

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    // Update fields
    if (firstName) lead.firstName = firstName;
    if (lastName) lead.lastName = lastName;
    if (email) lead.email = email;
    if (phone !== undefined) lead.phone = phone;
    if (company !== undefined) lead.company = company;
    if (jobTitle !== undefined) lead.jobTitle = jobTitle;
    if (status) lead.status = status;
    if (source !== undefined) lead.source = source;
    if (assignedTo !== undefined) lead.assignedTo = assignedTo;
    if (notes !== undefined) lead.notes = notes;

    const updatedLead = await lead.save();

    const populatedLead = await Lead.findById(updatedLead._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedLead);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Private
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    await lead.deleteOne();

    res.json({ message: 'Lead removed', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get leads statistics
// @route   GET /api/leads/stats
// @access  Private
export const getLeadStats = async (req, res) => {
  try {
    const stats = await Lead.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statsObject = {
      New: 0,
      Contacted: 0,
      Qualified: 0,
      Lost: 0,
      Total: 0,
    };

    stats.forEach((stat) => {
      statsObject[stat._id] = stat.count;
      statsObject.Total += stat.count;
    });

    res.json(statsObject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


