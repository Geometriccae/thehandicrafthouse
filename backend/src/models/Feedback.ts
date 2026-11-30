import mongoose, { Document, Schema } from "mongoose";

export interface IFeedback extends Document {
  message: string;
  testerName?: string;
  testerLocation?: string;
  testerEmail?: string;
  deviceInfo?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    message: {
      type: String,
      required: [true, "Feedback message is required"],
      trim: true,
      maxlength: [100, "Feedback cannot exceed 100 characters"],
    },
    testerName: {
      type: String,
      trim: true,
      default: "Anonymous Tester",
    },
    testerLocation: {
      type: String,
      trim: true,
      default: "",
    },
    testerEmail: {
      type: String,
      trim: true,
      default: "",
    },
    deviceInfo: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

FeedbackSchema.index({ createdAt: -1 });

export const Feedback = mongoose.model<IFeedback>("Feedback", FeedbackSchema);

