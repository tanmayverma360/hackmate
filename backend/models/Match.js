import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    profile1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    profile2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    skillOverlap: {
      type: Number,
      min: 0,
      max: 100,
    },
    roleCompatibility: {
      type: Number,
      min: 0,
      max: 100,
    },
    experienceBalance: {
      type: Number,
      min: 0,
      max: 100,
    },
    domainMatch: {
      type: Number,
      min: 0,
      max: 100,
    },
    reasons: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Match", matchSchema);
