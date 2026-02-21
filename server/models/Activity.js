import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Call', 'Meeting', 'Email'],
      required: [true, 'Please specify activity type'],
    },
    subject: {
      type: String,
      required: [true, 'Please add a subject'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Please add a date'],
    },
    duration: {
      type: Number, // Duration in minutes
      min: 0,
    },
    // Relationships - at least one must be present
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
    },
    contact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contact',
    },
    deal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Deal',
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

// Validation: At least one relationship must be present
activitySchema.pre('validate', function (next) {
  if (!this.lead && !this.contact && !this.deal) {
    return next(new Error('Activity must be linked to a Lead, Contact, or Deal'));
  }
  next();
});

// Index for better query performance
activitySchema.index({ lead: 1 });
activitySchema.index({ contact: 1 });
activitySchema.index({ deal: 1 });
activitySchema.index({ date: -1 });

const Activity = mongoose.model('Activity', activitySchema);

export default Activity;


