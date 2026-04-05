import mongoose from 'mongoose';

const caseSchema = new mongoose.Schema({
  caseNo: {
    type: String,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  parties: {
    type: [String],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'hearing', 'disposed', 'closed'],
    default: 'pending',
  },
  court: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  advocate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  nextHearingDate: {
    type: Date,
  },
  description: {
    type: String,
  },
}, {
  timestamps: true,
});

const Case = mongoose.model('Case', caseSchema);

export default Case;
