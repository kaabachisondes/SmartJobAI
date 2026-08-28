import Job from "../models/Job.js";

export const getJobs = async (req, res) => {
  try {
    const {
      q,
      location,
      category,
      experience,
      remote,
      minSalary,
      sort = "match",
    } = req.query;

    const filter = { isActive: true };

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { company: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { skills: { $regex: q, $options: "i" } },
      ];
    }

    if (location) {
      filter.$or = [
        ...(filter.$or || []),
        { location: { $regex: location, $options: "i" } },
      ];
      if (location.toLowerCase().includes("remote")) {
        filter.remote = true;
      }
    }

    if (category) filter.category = category;
    if (experience) filter.experience = experience;
    if (remote === "true") filter.remote = true;
    if (minSalary) filter.salaryMax = { $gte: Number(minSalary) };

    let sortOption = { matchScore: -1 };
    if (sort === "recent") sortOption = { postedDaysAgo: 1 };
    if (sort === "salary") sortOption = { salaryMax: -1 };

    const jobs = await Job.find(filter).sort(sortOption);
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      $or: [{ _id: req.params.id }, { slug: req.params.id }],
      isActive: true,
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};