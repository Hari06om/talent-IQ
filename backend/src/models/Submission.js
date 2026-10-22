import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    problemId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      default: "",
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard", "easy", "medium", "hard"],
      default: "Easy",
    },
    category: {
      type: String,
      default: "",
    },
    language: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Accepted", "Wrong Answer", "Runtime Error", "Time Limit Exceeded", "Compilation Error"],
      default: "Accepted",
    },
    executionTime: {
      type: Number,
      default: null,
    },
    memory: {
      type: Number,
      default: null,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

/* ✅ Compound indexes for high-speed dashboard aggregation and query filtering */
submissionSchema.index({ userId: 1, submittedAt: -1 });
submissionSchema.index({ userId: 1, status: 1, difficulty: 1 });
submissionSchema.index({ userId: 1, problemId: 1, status: 1 });

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
