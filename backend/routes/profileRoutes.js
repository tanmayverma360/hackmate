import express from "express";
import {
  getMyProfile,
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
  searchProfiles,
} from "../controllers/profileController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Profile routes
router.get("/me", protect, getMyProfile); // Must be before /:id to avoid conflict
router.get("/", getAllProfiles);
router.get("/search", searchProfiles);
router.get("/:id", getProfileById);
router.post("/", protect, createProfile);
router.put("/:id", protect, updateProfile);
router.delete("/:id", protect, deleteProfile);

export default router;
