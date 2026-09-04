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
      filter.location = { $regex: location, $options: "i" };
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

export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      companyInitials,
      location,
      remote,
      category,
      experience,
      salaryMin,
      salaryMax,
      type,
      summary,
      description,
      requirements,
      benefits,
      skills,
    } = req.body;

    if (!title || !company || !location || !category || !experience || !salaryMin || !salaryMax || !summary) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString(36);

    const job = await Job.create({
      slug,
      title,
      company,
      companyInitials: companyInitials || company.slice(0, 2).toUpperCase(),
      location,
      remote: remote || false,
      category,
      experience,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      type: type || "Full-time",
      postedDaysAgo: 0,
      matchScore: 70,
      summary,
      description: Array.isArray(description)
        ? description
        : description
        ? [description]
        : [],
      requirements: Array.isArray(requirements)
        ? requirements
        : requirements
        ? [requirements]
        : [],
      benefits: Array.isArray(benefits)
        ? benefits
        : benefits
        ? [benefits]
        : [],
      skills: Array.isArray(skills)
        ? skills
        : skills
        ? String(skills)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      isActive: true,
      createdBy: req.user._id,
      
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};