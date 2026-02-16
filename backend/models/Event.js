import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    date: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    location: {
      type: String,
      default: "Online",
    },
    organizer: {
      type: String,
      default: "",
    },
    domains: {
      type: [String],
      enum: ["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud", "DevOps", "Other"],
      default: [],
    },
    maxTeamSize: {
      type: Number,
      default: 4,
    },
    registrationLink: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed"],
      default: "upcoming",
    },
    image: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Event", eventSchema);
