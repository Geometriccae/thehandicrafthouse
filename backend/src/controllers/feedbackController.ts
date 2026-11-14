import type { Request, Response } from "express";
import { Feedback } from "../models/Feedback.js";
import { BETA_FEEDBACK_CONFIG } from "../config/betaFeedback.js";

/**
 * Public endpoint: Submit feedback for website experience (Beta Testing)
 * Validates length <= 100 characters and non-empty.
 */
export async function submitFeedback(req: Request, res: Response): Promise<void> {
  try {
    if (!BETA_FEEDBACK_CONFIG.enabled) {
      res.status(403).json({
        success: false,
        message: "Website experience beta feedback is currently disabled.",
      });
      return;
    }

    const { message, name, location, email } = req.body || {};

    if (!message || typeof message !== "string" || message.trim() === "") {
      res.status(400).json({
        success: false,
        message: "Please enter your feedback before submitting.",
      });
      return;
    }

    const trimmed = message.trim();

    if (trimmed.length > BETA_FEEDBACK_CONFIG.maxMessageLength) {
      res.status(400).json({
        success: false,
        message: `Feedback message cannot exceed ${BETA_FEEDBACK_CONFIG.maxMessageLength} characters.`,
      });
      return;
    }

    const deviceInfo = req.headers["user-agent"]
      ? String(req.headers["user-agent"]).slice(0, 200)
      : "";

    const feedback = await Feedback.create({
      message: trimmed,
      testerName: name && typeof name === "string" && name.trim() ? name.trim().slice(0, 80) : "Anonymous Tester",
      testerLocation: location && typeof location === "string" ? location.trim().slice(0, 80) : "",
      testerEmail: email && typeof email === "string" ? email.trim().slice(0, 120) : "",
      deviceInfo,
    });

    res.status(201).json({
      success: true,
      message: "Thank you for your feedback! It helps us improve during beta testing.",
      data: {
        id: feedback._id,
        createdAt: feedback.createdAt,
      },
    });
  } catch (error: any) {
    console.error("[Feedback] Error submitting feedback:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to submit feedback. Please try again.",
    });
  }
}

/**
 * Admin-only: Retrieve all feedback records, latest first.
 */
export async function getAllFeedback(req: Request, res: Response): Promise<void> {
  try {
    const feedbackList = await Feedback.find().sort({ createdAt: -1 }).lean();

    res.json({
      success: true,
      count: feedbackList.length,
      data: feedbackList,
    });
  } catch (error: any) {
    console.error("[Feedback] Error fetching feedback:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch feedback records.",
    });
  }
}

/**
 * Admin-only: Delete individual feedback record by ID.
 */
export async function deleteFeedback(req: Request, res: Response): Promise<void> {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      res.status(400).json({ success: false, message: "Feedback ID is required." });
      return;
    }

    const deleted = await Feedback.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({ success: false, message: "Feedback record not found." });
      return;
    }

    res.json({
      success: true,
      message: "Feedback record deleted successfully.",
    });
  } catch (error: any) {
    console.error("[Feedback] Error deleting feedback:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete feedback record.",
    });
  }
}

/**
 * Public endpoint: Check if beta feedback feature is currently active.
 */
export function getFeedbackConfig(req: Request, res: Response): void {
  res.json({
    success: true,
    enabled: BETA_FEEDBACK_CONFIG.enabled,
    maxLength: BETA_FEEDBACK_CONFIG.maxMessageLength,
  });
}

