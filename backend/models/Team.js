import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profile",
      },
    ],
    domains: {
      type: [String],
      enum: ["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud", "DevOps", "Other"],
      default: [],
    },
    requiredRoles: {
      type: [String],
      default: [],
    },
    missingSkills: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["forming", "active", "completed"],
      default: "forming",
    },
    createdFor: {
      type: String,
      default: "Hackathon Event",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Team", teamSchema);
