import CaseStudy from '../models/CaseStudy.js';

// @desc    Get all published case studies (public)
// @route   GET /api/case-studies
// @access  Public
export const getCaseStudies = async (req, res, next) => {
  try {
    const filter = req.query.all === 'true' ? {} : { published: true };
    const caseStudies = await CaseStudy.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: caseStudies.length, data: caseStudies });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single case study by slug
// @route   GET /api/case-studies/:slug
// @access  Public
export const getCaseStudyBySlug = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findOne({ slug: req.params.slug });

    if (!caseStudy) {
      res.status(404);
      throw new Error('Case study not found');
    }

    res.json({ success: true, data: caseStudy });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single case study by ID (used for admin edit form)
// @route   GET /api/case-studies/id/:id
// @access  Private
export const getCaseStudyById = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findById(req.params.id);

    if (!caseStudy) {
      res.status(404);
      throw new Error('Case study not found');
    }

    res.json({ success: true, data: caseStudy });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new case study
// @route   POST /api/case-studies
// @access  Private
export const createCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.create(req.body);
    res.status(201).json({ success: true, data: caseStudy });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a case study
// @route   PUT /api/case-studies/:id
// @access  Private
export const updateCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findById(req.params.id);

    if (!caseStudy) {
      res.status(404);
      throw new Error('Case study not found');
    }

    Object.assign(caseStudy, req.body);
    const updated = await caseStudy.save();

    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a case study
// @route   DELETE /api/case-studies/:id
// @access  Private
export const deleteCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findById(req.params.id);

    if (!caseStudy) {
      res.status(404);
      throw new Error('Case study not found');
    }

    await caseStudy.deleteOne();

    res.json({ success: true, message: 'Case study deleted successfully' });
  } catch (error) {
    next(error);
  }
};
