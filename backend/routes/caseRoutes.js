import express from 'express';
import { createCase, getCases, getCaseById, updateCase, syncCaseById } from '../controllers/caseController.js';
import { protect, lawyer } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, lawyer, createCase)
  .get(protect, getCases);

router.post('/:id/sync', protect, lawyer, syncCaseById);

router.route('/:id')
  .get(protect, getCaseById)
  .put(protect, lawyer, updateCase);

export default router;
