import express from "express";
import { register, login, getCurrentUser } from "../controllers/authController.js";

const router = express.Router();

// POST /auth/register - Register a new user
router.post("/register", register);

// POST /auth/login - Login user
router.post("/login", login);

// GET /auth/me - Get current logged-in user
router.get("/me", getCurrentUser);

export default router;
