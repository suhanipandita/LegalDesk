import Case from '../models/Case.js';
import { syncCaseWithECourt } from '../utils/ecourtMock.js';

// @desc    Create a new case
// @route   POST /api/cases
// @access  Private/Lawyer
export const createCase = async (req, res) => {
  const { caseNo, title, parties, court, category, client, nextHearingDate, description } = req.body;

  const caseExists = await Case.findOne({ caseNo });

  if (caseExists) {
    res.status(400).json({ message: 'Case number already exists' });
    return;
  }

  const newCase = await Case.create({
    caseNo,
    title,
    parties,
    court,
    category,
    advocate: req.user._id,
    client,
    nextHearingDate,
    description,
  });

  if (newCase) {
    res.status(201).json(newCase);
  } else {
    res.status(400).json({ message: 'Invalid case data' });
  }
};

// @desc    Get all cases for the logged-in advocate or client
// @route   GET /api/cases
// @access  Private
export const getCases = async (req, res) => {
  let cases;
  if (req.user.role === 'admin') {
    cases = await Case.find({}).populate('advocate client', 'name email');
  } else if (req.user.role === 'lawyer') {
    cases = await Case.find({ advocate: req.user._id }).populate('client', 'name email');
  } else {
    cases = await Case.find({ client: req.user._id }).populate('advocate', 'name email');
  }
  res.json(cases);
};

// @desc    Get case by ID
// @route   GET /api/cases/:id
// @access  Private
export const getCaseById = async (req, res) => {
  const caseItem = await Case.findById(req.params.id).populate('advocate client', 'name email');

  if (caseItem) {
    // Check if user is authorized to view this case
    if (
      req.user.role === 'admin' ||
      caseItem.advocate._id.toString() === req.user._id.toString() ||
      (caseItem.client && caseItem.client._id.toString() === req.user._id.toString())
    ) {
      res.json(caseItem);
    } else {
      res.status(401).json({ message: 'Not authorized to view this case' });
    }
  } else {
    res.status(404).json({ message: 'Case not found' });
  }
};

// @desc    Update case
// @route   PUT /api/cases/:id
// @access  Private/Lawyer
export const updateCase = async (req, res) => {
  const caseItem = await Case.findById(req.params.id);

  if (caseItem) {
    if (caseItem.advocate.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(401).json({ message: 'Not authorized to update this case' });
      return;
    }

    caseItem.title = req.body.title || caseItem.title;
    caseItem.status = req.body.status || caseItem.status;
    caseItem.court = req.body.court || caseItem.court;
    caseItem.nextHearingDate = req.body.nextHearingDate || caseItem.nextHearingDate;
    caseItem.description = req.body.description || caseItem.description;

    const updatedCase = await caseItem.save();
    res.json(updatedCase);
  } else {
    res.status(404).json({ message: 'Case not found' });
  }
};

// @desc    Sync case with eCourt mock data
// @route   POST /api/cases/:id/sync
// @access  Private/Lawyer
export const syncCaseById = async (req, res) => {
  const caseItem = await Case.findById(req.params.id);

  if (caseItem) {
    if (caseItem.advocate.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(401).json({ message: 'Not authorized for this case' });
      return;
    }

    const updatedCase = await syncCaseWithECourt(caseItem);
    res.json(updatedCase);
  } else {
    res.status(404).json({ message: 'Case not found' });
  }
};
