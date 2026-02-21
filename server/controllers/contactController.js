import Contact from '../models/Contact.js';

// @desc    Get all contacts
// @route   GET /api/contacts
// @access  Private
export const getContacts = async (req, res) => {
  try {
    const { account, assignedTo } = req.query;
    const filter = {};

    if (account) {
      filter.account = account;
    }

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    const contacts = await Contact.find(filter)
      .populate('account', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single contact
// @route   GET /api/contacts/:id
// @access  Private
export const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate('account', 'name website phone industry')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new contact
// @route   POST /api/contacts
// @access  Private
export const createContact = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      mobile,
      jobTitle,
      account,
      address,
      assignedTo,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email) {
      return res
        .status(400)
        .json({ message: 'Please provide firstName, lastName, and email' });
    }

    const contact = await Contact.create({
      firstName,
      lastName,
      email,
      phone,
      mobile,
      jobTitle,
      account,
      address,
      assignedTo: assignedTo || req.user._id,
      createdBy: req.user._id,
    });

    const populatedContact = await Contact.findById(contact._id)
      .populate('account', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.status(201).json(populatedContact);
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Contact with this email already exists' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update contact
// @route   PUT /api/contacts/:id
// @access  Private
export const updateContact = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      mobile,
      jobTitle,
      account,
      address,
      assignedTo,
    } = req.body;

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    // Update fields
    if (firstName) contact.firstName = firstName;
    if (lastName) contact.lastName = lastName;
    if (email) contact.email = email;
    if (phone !== undefined) contact.phone = phone;
    if (mobile !== undefined) contact.mobile = mobile;
    if (jobTitle !== undefined) contact.jobTitle = jobTitle;
    if (account !== undefined) contact.account = account;
    if (address !== undefined) contact.address = address;
    if (assignedTo !== undefined) contact.assignedTo = assignedTo;

    const updatedContact = await contact.save();

    const populatedContact = await Contact.findById(updatedContact._id)
      .populate('account', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');

    res.json(populatedContact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete contact
// @route   DELETE /api/contacts/:id
// @access  Private
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await contact.deleteOne();

    res.json({ message: 'Contact removed', id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


