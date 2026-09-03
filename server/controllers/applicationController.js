import Application from "../models/Application.js";
import Job from "../models/Job.js";

// Candidate applies
export const applyToJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const { coverLetter } = req.body;

    const job = await Job.findById(jobId);
    if (!job || !job.isActive) {
      return res.status(404).json({ message: "Job not found" });
    }

    const existing = await Application.findOne({
      job: jobId,
      candidate: req.user._id,
    });
    if (existing) {
      return res.status(400).json({ message: "You already applied to this job" });
    }

    const application = await Application.create({
      job: jobId,
      candidate: req.user._id,
      coverLetter: coverLetter || "",
      status: "pending",
    });

    // هنا تقدر تضيف notification لاحقاً (email / in-app)
    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Employer sees applications for his jobs
export const getMyJobApplications = async (req, res) => {
  try {
    // find all jobs posted by this employer
    const applications = await Application.find()
      .populate("job", "title company slug")
      .populate("candidate", "fullName email")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Employer updates status (accept / reject / review)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, employerNote } = req.body;
    const allowed = ["pending", "reviewed", "accepted", "rejected"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, employerNote: employerNote || "" },
      { new: true }
    )
      .populate("job", "title")
      .populate("candidate", "fullName email");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};