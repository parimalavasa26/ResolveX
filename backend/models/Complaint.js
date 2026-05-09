import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ['pothole', 'water_leakage', 'electricity', 'garbage', 'cybercrime', 'public_safety', 'traffic', 'healthcare', 'other'],
    required: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'emergency'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['submitted', 'verified', 'assigned', 'in_progress', 'escalated', 'resolved'],
    default: 'submitted'
  },
  location: {
    address: { type: String },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number }
    }
  },
  media: [{
    type: { type: String, enum: ['image', 'video', 'voice', 'document'] },
    url: { type: String },
    publicId: { type: String }
  }],
  aiAnalysis: {
    sentiment: { type: String },
    urgencyScore: { type: Number },
    summary: { type: String },
    detectedCategory: { type: String },
    isSpam: { type: Boolean, default: false },
    verificationScore: { type: Number }
  },
  assignedOfficer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  department: { type: String },
  resolutionNotes: { type: String },
  resolutionMedia: [{ type: String }],
  history: [{
    status: { type: String },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comment: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],
  anonymous: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

complaintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Complaint', complaintSchema);
