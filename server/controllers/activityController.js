import Activity from '../models/Activity.js';

// @desc    Get all activities
// @route   GET /api/activities
// @access  Private
export const getActivities = async (req, res) => {
  try {
    const { lead, contact, deal, type, assignedTo } = req.query;
    const filter = {};

    if (lead) filter.lead = lead;
    if (contact) filter.contact = contact;
    if (deal) filter.deal = deal;
    if (type) filter.type = type;
    if (assignedTo) filter.assignedTo = assignedTo;

    const activities = await Activity.find(filter)
      .populate('lead', 'firstName lastName email')
      .populate('contact', 'firstName lastName email')
      .populate('deal', 'name amount stage')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ date: -1, createdAt: -1 });

    res.json(activities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single activity
// @route   GET /api/activities/:id
// @access  Private
export const getActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate('lead', 'firstName lastName email')
      .populate('contact', 'firstName lastName email')
      .populate('deal', 'name amount stage')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.json(activity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new activity
// @route   POST /api/activities
// @access  Private
export const createActivity = async (req, res) => {
  try {
    const {
      type,
      subject,
      description,
      date,
      duration,
      lead,
      contact,
      deal,
      assignedTo,
    } = req.body;

    // Validation
    if (!type || !subject || !date) {
      return res
        .status(400)
        .json({ message: 'Please provide type, subject, and date' });
    }

    if (!lead && !contact && !deal) {
      return res
        .status(400)
        .json({ message: 'Activity must be linked to a Lead, Contact, or Deal' });
    }

    const activity = await Activity.create({
      type,
      subject,
      description,
      date: new Date(date),
      duration: duration || 0,
      lead,
      contact,
      deal,
      assignedTo: assignedTo || req.user._id,
      createdBy: req.user._id,
    });

    const populatedActivity = await Activity.findById(activity._id)
      .populate('lead', 'firstName lastName email')
      .populate('contact', 'firstName lastName email')
      .populate('deal', 'name amount stage')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json(populatedActivity);
  } catch (error) {
    console.error(error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update activity
// @route   PUT /api/activities/:id
// @access  Private
export const updateActivity = async (req, res) => {
  try {
    const {
      type,
      subject,
      description,
      date,
      duration,
      lead,
      contact,
      deal,
      assignedTo,
    } = req.body;

    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    // Update fields
    if (type) activity.type = type;
    if (subject) activity.subject = subject;
    if (description !== undefined) activity.description = description;
    if (date) activity.date = new Date(date);
    if (duration !== undefined) activity.duration = duration;
    if (lead !== undefined) activity.lead = lead;
    if (contact !== undefined) activity.contact = contact;
    if (deal !== undefined) activity.deal = deal;
    if (assignedTo !== undefined) activity.assignedTo = assignedTo;

    const updatedActivity = await activity.save();

    const populatedActivity = await Activity.findById(updatedActivity._id)
      .populate('lead', 'firstName lastName email')
      .populate('contact', 'firstName lastName email')
      .populate('deal', 'name amount stage')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedActivity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete activity
// @route   DELETE /api/activities/:id
// @access  Private
export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    await activity.deleteOne();

    res.json({ message: 'Activity removed', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


