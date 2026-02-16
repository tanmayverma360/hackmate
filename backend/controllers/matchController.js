import Profile from "../models/Profile.js";
import Match from "../models/Match.js";
import { findRecommendedTeammates, calculateAllMatches } from "../utils/matchingAlgorithm.js";

// Get recommended teammates for a profile
export const getRecommendedTeammates = async (req, res) => {
  try {
    const { profileId } = req.params;
    const { limit = 5 } = req.query;
    
    const recommendations = await findRecommendedTeammates(
      profileId,
      parseInt(limit)
    );
    
    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations.map((rec) => ({
        teammate: rec.profile,
        compatibility: {
          score: rec.matchScore,
          skillOverlap: rec.skillOverlap,
          roleCompatibility: rec.roleCompatibility,
          experienceBalance: rec.experienceBalance,
          domainMatch: rec.domainMatch,
          reasons: rec.reasons,
        },
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get stored match between two profiles
export const getMatchBetween = async (req, res) => {
  try {
    const { id1, id2 } = req.params;
    
    const match = await Match.findOne({
      $or: [
        { profile1: id1, profile2: id2 },
        { profile1: id2, profile2: id1 },
      ],
    })
      .populate("profile1", "name avatar role skills")
      .populate("profile2", "name avatar role skills");
    
    if (!match) {
      return res.status(404).json({
        success: false,
        message: "Match not found",
      });
    }
    
    res.json({
      success: true,
      data: match,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Recalculate all matches (for training purposes)
export const recalculateMatches = async (req, res) => {
  try {
    const totalMatches = await calculateAllMatches();
    
    res.json({
      success: true,
      message: "All matches recalculated successfully",
      totalMatches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all matches (paginated)
export const getAllMatches = async (req, res) => {
  try {
    const { page = 1, limit = 20, minScore = 0 } = req.query;
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const matches = await Match.find({ matchScore: { $gte: parseInt(minScore) } })
      .populate("profile1", "name avatar role")
      .populate("profile2", "name avatar role")
      .sort({ matchScore: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Match.countDocuments({
      matchScore: { $gte: parseInt(minScore) },
    });
    
    res.json({
      success: true,
      count: matches.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default {
  getRecommendedTeammates,
  getMatchBetween,
  recalculateMatches,
  getAllMatches,
};
