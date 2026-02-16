import express from "express";
import {
  getRecommendedTeammates,
  getMatchBetween,
  recalculateMatches,
  getAllMatches,
} from "../controllers/matchController.js";

const router = express.Router();

// Match routes
router.get("/", getAllMatches);
router.get("/profile/:profileId/recommendations", getRecommendedTeammates);
router.get("/between/:id1/:id2", getMatchBetween);
router.post("/recalculate", recalculateMatches);

export default router;
