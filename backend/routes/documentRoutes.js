import express from 'express';
import { uploadDocument, getDocumentsByCase } from '../controllers/documentController.js';
import { protect, lawyer } from '../middleware/authMiddleware.js';
import { upload } from '../config/cloudinaryConfig.js';

const router = express.Router();

router.post('/upload/:caseId', protect, lawyer, upload.single('file'), uploadDocument);
router.get('/case/:caseId', protect, getDocumentsByCase);

export default router;
