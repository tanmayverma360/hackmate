import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Developer", "Designer", "Business Analyst", "AI Engineer", "IoT Developer", "Other"],
      required: true,
    },
    experience: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
      required: true,
    },
    availability: {
      type: String,
      enum: ["Weekend", "Evenings", "Full-time", "Nights"],
      required: true,
    },
    skills: {
      type: [String],
      required: true,
    },
    avatar: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      default: "",
    },
    domains: {
      type: [String],
      enum: ["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud", "DevOps", "Other"],
      default: [],
    },
    // Matching metadata (populated during training)
    matchVector: {
      type: [Number],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Profile", profileSchema);
