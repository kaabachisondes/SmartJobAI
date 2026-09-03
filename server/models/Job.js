import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    companyInitials: { type: String, required: true },
    location: { type: String, required: true },
    remote: { type: Boolean, default: false },
    category: { type: String, required: true },
    experience: {
      type: String,
      enum: ["Internship", "Junior", "Mid", "Senior", "Lead"],
      required: true,
    },
    salaryMin: { type: Number, required: true },
    salaryMax: { type: Number, required: true },
    type: { type: String, default: "Full-time" },
    postedDaysAgo: { type: Number, default: 0 },
    matchScore: { type: Number, default: 70 },
    summary: { type: String, required: true },
    description: [String],
    requirements: [String],
    benefits: [String],
    skills: [String],
    isActive: { type: Boolean, default: true },
  
  createdBy:  {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);