import Profile from "../models/Profile.js";

// Get current user's profile
export const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });

    res.json({
      success: true,
      data: profile, // null if not found
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all profiles
export const getAllProfiles = async (req, res) => {
  try {
    const { domain, role, experience } = req.query;
    
    const filter = {};
    if (domain) filter.domains = domain;
    if (role) filter.role = role;
    if (experience) filter.experience = experience;
    
    const profiles = await Profile.find(filter).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get profile by ID
export const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }
    
    res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create a new profile
export const createProfile = async (req, res) => {
  try {
    const { name, location, role, experience, availability, skills, avatar, bio, domains } = req.body;
    
    // Validation
    if (!name || !location || !role || !experience || !availability || !skills || skills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }
    
    const newProfile = new Profile({
      user: req.user._id,
      name,
      location,
      role,
      experience,
      availability,
      skills: Array.isArray(skills) ? skills : [skills],
      avatar,
      bio,
      domains: domains || [],
    });
    
    await newProfile.save();
    
    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: newProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const { name, location, role, experience, availability, skills, avatar, bio, domains } = req.body;
    
    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      {
        name,
        location,
        role,
        experience,
        availability,
        skills: Array.isArray(skills) ? skills : [skills],
        avatar,
        bio,
        domains,
      },
      { new: true, runValidators: true }
    );
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }
    
    res.json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete profile
export const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndDelete(req.params.id);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }
    
    res.json({
      success: true,
      message: "Profile deleted successfully",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search profiles by name or skill
export const searchProfiles = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search query required",
      });
    }
    
    const profiles = await Profile.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { skills: { $regex: q, $options: "i" } },
        { bio: { $regex: q, $options: "i" } },
      ],
    });
    
    res.json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
