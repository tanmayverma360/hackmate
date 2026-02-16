import Team from "../models/Team.js";
import Profile from "../models/Profile.js";

// Get all teams
export const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find()
      .populate("leader", "name avatar role")
      .populate("members", "name avatar role skills")
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: teams.length,
      data: teams,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get team by ID
export const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("leader", "name avatar role")
      .populate("members", "name avatar role skills");
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }
    
    res.json({
      success: true,
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create a new team
export const createTeam = async (req, res) => {
  try {
    const { name, description, leader, domains, requiredRoles, createdFor } = req.body;
    
    if (!name || !leader) {
      return res.status(400).json({
        success: false,
        message: "Name and leader are required",
      });
    }
    
    // Verify leader exists
    const leaderProfile = await Profile.findById(leader);
    if (!leaderProfile) {
      return res.status(404).json({
        success: false,
        message: "Leader profile not found",
      });
    }
    
    const newTeam = new Team({
      name,
      description,
      leader,
      domains: domains || [],
      requiredRoles: requiredRoles || [],
      createdFor: createdFor || "Hackathon Event",
    });
    
    await newTeam.save();
    await newTeam.populate("leader", "name avatar role");
    
    res.status(201).json({
      success: true,
      message: "Team created successfully",
      data: newTeam,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add member to team
export const addMemberToTeam = async (req, res) => {
  try {
    const { memberId } = req.body;
    const { id } = req.params;
    
    if (!memberId) {
      return res.status(400).json({
        success: false,
        message: "memberId is required",
      });
    }
    
    // Verify member exists
    const member = await Profile.findById(memberId);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member profile not found",
      });
    }
    
    const team = await Team.findByIdAndUpdate(
      id,
      { $addToSet: { members: memberId } },
      { new: true }
    )
      .populate("leader", "name avatar role")
      .populate("members", "name avatar role skills");
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }
    
    res.json({
      success: true,
      message: "Member added to team",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove member from team
export const removeMemberFromTeam = async (req, res) => {
  try {
    const { memberId } = req.body;
    const { id } = req.params;
    
    const team = await Team.findByIdAndUpdate(
      id,
      { $pull: { members: memberId } },
      { new: true }
    )
      .populate("leader", "name avatar role")
      .populate("members", "name avatar role skills");
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }
    
    res.json({
      success: true,
      message: "Member removed from team",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update team
export const updateTeam = async (req, res) => {
  try {
    const { name, description, domains, requiredRoles, missingSkills, status } = req.body;
    
    const team = await Team.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        domains,
        requiredRoles,
        missingSkills,
        status,
      },
      { new: true, runValidators: true }
    )
      .populate("leader", "name avatar role")
      .populate("members", "name avatar role skills");
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }
    
    res.json({
      success: true,
      message: "Team updated successfully",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete team
export const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    
    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }
    
    res.json({
      success: true,
      message: "Team deleted successfully",
      data: team,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
