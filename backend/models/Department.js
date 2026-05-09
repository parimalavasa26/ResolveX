import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  head: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  officers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  stats: {
    totalComplaints: { type: Number, default: 0 },
    resolvedComplaints: { type: Number, default: 0 },
    averageResolutionTime: { type: Number, default: 0 } // in hours
  }
});

export default mongoose.model('Department', departmentSchema);
