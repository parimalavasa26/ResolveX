import Complaint from '../models/Complaint.js';
import Notification from '../models/Notification.js';

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private
export const createComplaint = async (req, res) => {
  try {
    const { title, description, category, location, anonymous, priority } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title, description, and category are required' 
      });
    }

    // AI Analysis placeholder — simulates what OpenAI/Gemini would return
    const aiAnalysis = {
      sentiment: 'frustrated',
      urgencyScore: priority === 'emergency' ? 10 : priority === 'high' ? 8 : priority === 'medium' ? 5 : 3,
      summary: `AI analysis: ${title}. ${description.substring(0, 100)}...`,
      detectedCategory: category,
      isSpam: false,
      verificationScore: 0.95
    };

    // Smart routing — map category to department
    const departmentMap = {
      pothole: 'Municipality',
      water_leakage: 'Water Board',
      electricity: 'Electricity Department',
      garbage: 'Sanitation Department',
      cybercrime: 'Cyber Police',
      public_safety: 'Police Department',
      traffic: 'Traffic Police',
      healthcare: 'Health Department',
      other: 'General Administration'
    };

    const complaint = await Complaint.create({
      citizen: req.user._id,
      title,
      description,
      category,
      location: location || { address: 'Auto-detected' },
      anonymous: anonymous || false,
      aiAnalysis,
      priority: priority || (aiAnalysis.urgencyScore > 7 ? 'high' : 'medium'),
      department: departmentMap[category] || 'General Administration',
      status: 'submitted',
      history: [{ status: 'submitted', comment: 'Complaint submitted successfully' }]
    });

    // Emit real-time event
    const io = req.app.get('io');
    if (io) {
      io.emit('new_complaint', {
        success: true,
        data: complaint
      });
    }

    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all complaints (filtered by role)
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res) => {
  try {
    const { status, category, priority, page = 1, limit = 20 } = req.query;
    let query = {};

    // Role-based filtering
    if (req.user && req.user.role === 'citizen') {
      query.citizen = req.user._id;
    } else if (req.user && req.user.role === 'officer') {
      query.department = req.user.department;
    }
    // admin and super_admin see everything

    // Optional filters
    if (status) query.status = status;
    if (category) query.category = category;
    if (priority) query.priority = priority;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Complaint.countDocuments(query);
    const complaints = await Complaint.find(query)
      .populate('citizen', 'name email avatar')
      .populate('assignedOfficer', 'name email department')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: complaints,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('citizen', 'name email avatar')
      .populate('assignedOfficer', 'name email department')
      .populate('history.updatedBy', 'name role');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    res.json({ success: true, data: complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id/status
// @access  Private (officer, admin, super_admin)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, comment } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    const oldStatus = complaint.status;
    complaint.status = status;
    complaint.history.push({
      status,
      updatedBy: req.user._id,
      comment: comment || `Status changed from ${oldStatus} to ${status}`
    });

    await complaint.save();

    // Create notification for the citizen
    await Notification.create({
      user: complaint.citizen,
      title: 'Complaint Status Updated',
      message: `Your complaint "${complaint.title}" is now ${status}.`,
      type: 'complaint_update',
      complaint: complaint._id
    });

    // Real-time update via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.emit('complaint_updated', { success: true, data: complaint });
      io.to(complaint._id.toString()).emit('status_updated', { status, comment });
    }

    res.json({ success: true, data: complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private (admin, super_admin)
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    await Complaint.findByIdAndDelete(req.params.id);

    // Real-time
    const io = req.app.get('io');
    if (io) {
      io.emit('complaint_deleted', { id: req.params.id });
    }

    res.json({ success: true, message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get analytics summary
// @route   GET /api/complaints/analytics/summary
// @access  Private (admin, super_admin)
export const getAnalytics = async (req, res) => {
  try {
    const total = await Complaint.countDocuments();
    const byStatus = await Complaint.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const byCategory = await Complaint.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    const byPriority = await Complaint.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);
    const byDepartment = await Complaint.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } }
    ]);

    // Calculate resolution rate
    const resolved = byStatus.find(s => s._id === 'resolved');
    const resolutionRate = total > 0 ? ((resolved?.count || 0) / total * 100).toFixed(1) : 0;

    res.json({
      success: true,
      data: {
        total,
        resolutionRate: parseFloat(resolutionRate),
        byStatus: Object.fromEntries(byStatus.map(s => [s._id, s.count])),
        byCategory: Object.fromEntries(byCategory.map(c => [c._id, c.count])),
        byPriority: Object.fromEntries(byPriority.map(p => [p._id, p.count])),
        byDepartment: Object.fromEntries(byDepartment.map(d => [d._id, d.count]))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
