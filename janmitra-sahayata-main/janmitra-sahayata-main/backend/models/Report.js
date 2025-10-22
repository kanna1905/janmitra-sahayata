const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isAnonymous: {
    type: Boolean,
    default: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'harassment', 'violence', 'corruption', 'consumer_rights',
      'property_dispute', 'cyber_crime', 'labor_rights', 'child_protection',
      'environmental', 'motor_vehicle', 'legal_assistance', 'human_rights',
      'municipal_services', 'government_services', 'welfare_schemes',
      'transparency_rights', 'other'
    ]
  },
  issueType: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  district: {
    type: String
  },
  description: {
    type: String,
    required: true
  },
  urgency: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high', 'critical']
  },
  status: {
    type: String,
    enum: ['pending', 'under_review', 'resolved', 'closed'],
    default: 'pending'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  attachments: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String
  }],
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  metadata: {
    ipAddress: String,
    userAgent: String,
    deviceInfo: Object
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: Date,
  resolution: String
});

// Update timestamp on save
reportSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Report', reportSchema);
