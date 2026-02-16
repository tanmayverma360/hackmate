import express from "express";
import {
  getAllTeams,
  getTeamById,
  createTeam,
  addMemberToTeam,
  removeMemberFromTeam,
  updateTeam,
  deleteTeam,
} from "../controllers/teamController.js";

const router = express.Router();

// Team routes
router.get("/", getAllTeams);
router.get("/:id", getTeamById);
router.post("/", createTeam);
router.post("/:id/add-member", addMemberToTeam);
router.post("/:id/remove-member", removeMemberFromTeam);
router.put("/:id", updateTeam);
router.delete("/:id", deleteTeam);

export default router;
