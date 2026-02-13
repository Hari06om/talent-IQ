import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId, // ✅ MongoDB User _id
    ref: "User",
    required: true,
  },

  problemId: {
    type: String,
    required: true,
  },

  title: String,
  difficulty: String,
  category: String,
  language: String,

  status: {
    type: String,
    default: "Accepted",
  },

  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
