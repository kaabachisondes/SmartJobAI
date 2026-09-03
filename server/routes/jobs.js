import express from "express";
import { getJobs, getJobById, createJob } from "../controllers/jobsController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJobById);
router.post("/", protect, authorize("employer", "admin"), createJob);

export default router;