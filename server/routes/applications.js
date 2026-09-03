import express from "express";
import {
  applyToJob,
  getMyJobApplications,
  updateApplicationStatus,
} from "../controllers/applicationController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/jobs/:jobId/apply", protect, authorize("candidate", "admin"), applyToJob);
router.get("/employer", protect, authorize("employer", "admin"), getMyJobApplications);
router.patch("/:id/status", protect, authorize("employer", "admin"), updateApplicationStatus);

export default router;