import mongoose from 'mongoose';
import slugify from 'slugify';

const caseStudySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    client: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      default: 'Growth Marketing',
    },
    coverImage: {
      type: String,
      default: '',
    },
    summary: {
      type: String,
      required: [true, 'A short summary is required'],
    },
    problem: {
      type: String,
      default: '',
    },
    strategy: {
      type: String,
      default: '',
    },
    results: {
      type: String,
      default: '',
    },
    metrics: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
      },
    ],
    tags: [{ type: String, trim: true }],
    published: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Auto-generate a unique slug from the title before saving
caseStudySchema.pre('validate', function (next) {
  if (this.title && (this.isModified('title') || !this.slug)) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now().toString().slice(-5);
  }
  next();
});

const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);

export default CaseStudy;
