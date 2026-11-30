import { Router } from "express";
import {
  submitFeedback,
  getAllFeedback,
  deleteFeedback,
  getFeedbackConfig,
} from "../controllers/feedbackController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

const router = Router();

// Public endpoints
router.post("/", submitFeedback);
router.get("/config", getFeedbackConfig);

// Admin-protected endpoints
router.get("/", authenticate, requireAdmin, getAllFeedback);
router.delete("/:id", authenticate, requireAdmin, deleteFeedback);

export default router;

