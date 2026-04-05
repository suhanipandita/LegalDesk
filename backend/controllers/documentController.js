import Document from '../models/Document.js';
import Case from '../models/Case.js';

// @desc    Upload a document to a case
// @route   POST /api/documents/upload/:caseId
// @access  Private/Lawyer
export const uploadDocument = async (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: 'No file uploaded' });
    return;
  }

  const { caseId } = req.params;
  const { title, type } = req.body;

  const caseItem = await Case.findById(caseId);

  if (!caseItem) {
    res.status(404).json({ message: 'Case not found' });
    return;
  }

  // Check if authorized
  if (caseItem.advocate.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(401).json({ message: 'Not authorized for this case' });
    return;
  }

  const document = await Document.create({
    title: title || req.file.originalname,
    url: req.file.path,
    publicId: req.file.filename,
    caseId,
    uploadedBy: req.user._id,
    type: type || 'other',
  });

  if (document) {
    res.status(201).json(document);
  } else {
    res.status(400).json({ message: 'Invalid document data' });
  }
};

// @desc    Get all documents for a case
// @route   GET /api/documents/case/:caseId
// @access  Private
export const getDocumentsByCase = async (req, res) => {
  const { caseId } = req.params;

  const caseItem = await Case.findById(caseId);

  if (!caseItem) {
    res.status(404).json({ message: 'Case not found' });
    return;
  }

  // Check if authorized
  if (
    req.user.role !== 'admin' &&
    caseItem.advocate.toString() !== req.user._id.toString() &&
    (caseItem.client && caseItem.client.toString() !== req.user._id.toString())
  ) {
    res.status(401).json({ message: 'Not authorized for this case' });
    return;
  }

  const documents = await Document.find({ caseId }).populate('uploadedBy', 'name');
  res.json(documents);
};
