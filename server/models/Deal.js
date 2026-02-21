import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a deal name'],
      trim: true,
    },
    amount: {
      type: Number,
      default: 0,
    },
    stage: {
      type: String,
      enum: [
        'Prospecting',
        'Qualification',
        'Proposal',
        'Negotiation',
        'Closed Won',
        'Closed Lost',
      ],
      default: 'Prospecting',
    },
    closeDate: {
      type: Date,
    },
    probability: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account',
    },
    contact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contact',
    },
    description: {
      type: String,
      trim: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Deal = mongoose.model('Deal', dealSchema);

export default Deal;

