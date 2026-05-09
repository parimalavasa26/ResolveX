import express from 'express';
import { 
  createComplaint, 
  getComplaints, 
  getComplaintById, 
  updateComplaintStatus,
  deleteComplaint,
  getAnalytics
} from '../controllers/complaintController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Analytics must come before /:id to avoid route conflicts
router.get('/analytics/summary', protect, authorize('admin', 'super_admin'), getAnalytics);

router.route('/')
  .post(protect, createComplaint)
  .get(protect, getComplaints);

router.route('/:id')
  .get(protect, getComplaintById)
  .delete(protect, authorize('admin', 'super_admin'), deleteComplaint);

router.put('/:id/status', protect, authorize('officer', 'admin', 'super_admin'), updateComplaintStatus);

export default router;
