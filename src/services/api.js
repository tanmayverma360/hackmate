import { API_BASE_URL } from "../config/env";

/**
 * API Service Layer
 * Handles all communication with Node.js/Express backend
 */

// ====================
// AUTH ENDPOINTS
// ====================

/**
 * Register a new user
 * @param {Object} data - { email, password, name }
 */
export const registerUser = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Registration failed");
    }

    // Store token in localStorage
    if (result.token) {
      localStorage.setItem("token", result.token);
    }

    return result.user;
  } catch (error) {
    console.error("Error registering:", error);
    throw error;
  }
};

/**
 * Login user
 * @param {Object} data - { email, password }
 */
export const loginUser = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Login failed");
    }

    // Store token in localStorage
    if (result.token) {
      localStorage.setItem("token", result.token);
    }

    return result.user;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

/**
 * Get current logged-in user
 * @param {string} token - JWT token from localStorage
 */
export const getCurrentUser = async (token) => {
  try {
    if (!token) {
      throw new Error("No token provided");
    }

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!result.success) {
      // Token is invalid/expired - clear it
      localStorage.removeItem("token");
      throw new Error(result.message || "Failed to fetch user");
    }

    return result.user;
  } catch (error) {
    console.error("Error fetching current user:", error);
    // Clear invalid token
    localStorage.removeItem("token");
    throw error;
  }
};

// ====================
// PROFILE ENDPOINTS
// ====================

/**
 * Get current user's profile
 */
export const getMyProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/profiles/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch profile");
    }

    return data.data; // profile or null
  } catch (error) {
    console.error("Error fetching my profile:", error);
    throw error;
  }
};

/**
 * Get all profiles with optional filters
 * @param {Object} filters - { domain, role, experience }
 */
export const getProfiles = async (filters = {}) => {
  try {
    const query = new URLSearchParams(filters).toString();
    const url = query ? `${API_BASE_URL}/profiles?${query}` : `${API_BASE_URL}/profiles`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch profiles");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching profiles:", error);
    throw error;
  }
};

/**
 * Get single profile by ID
 */
export const getProfileById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch profile");
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};

/**
 * Create a new profile
 * @param {Object} profileData - Profile form data
 */
export const createProfile = async (profileData) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/profiles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to create profile");
    }

    return data.data;
  } catch (error) {
    console.error("Error creating profile:", error);
    throw error;
  }
};

/**
 * Update profile
 */
export const updateProfile = async (id, profileData) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to update profile");
    }

    return data.data;
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
};

/**
 * Delete profile
 */
export const deleteProfile = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/profiles/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to delete profile");
    }

    return data.data;
  } catch (error) {
    console.error("Error deleting profile:", error);
    throw error;
  }
};

/**
 * Search profiles
 */
export const searchProfiles = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/profiles/search?q=${encodeURIComponent(query)}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to search profiles");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error searching profiles:", error);
    throw error;
  }
};

// ====================
// TEAM ENDPOINTS
// ====================

/**
 * Get all teams
 */
export const getTeams = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/teams`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch teams");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching teams:", error);
    throw error;
  }
};

/**
 * Get team by ID
 */
export const getTeamById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/teams/${id}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch team");
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching team:", error);
    throw error;
  }
};

/**
 * Create team
 */
export const createTeam = async (teamData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/teams`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(teamData),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to create team");
    }

    return data.data;
  } catch (error) {
    console.error("Error creating team:", error);
    throw error;
  }
};

/**
 * Add member to team
 */
export const addMemberToTeam = async (teamId, memberId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/teams/${teamId}/add-member`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ memberId }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to add member");
    }

    return data.data;
  } catch (error) {
    console.error("Error adding member:", error);
    throw error;
  }
};

/**
 * Invite profile to team
 * @param {string} teamId - Team ID
 * @param {string} profileId - Profile ID to invite
 */
export const inviteToTeam = async (teamId, profileId) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/teams/${teamId}/add-member`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ memberId: profileId }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to invite member");
    }

    return data;
  } catch (error) {
    console.error("Error inviting to team:", error);
    throw error;
  }
};

/**
 * Remove member from team
 */
export const removeMemberFromTeam = async (teamId, memberId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/teams/${teamId}/remove-member`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ memberId }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to remove member");
    }

    return data.data;
  } catch (error) {
    console.error("Error removing member:", error);
    throw error;
  }
};

// ====================
// MATCH & RECOMMENDATION ENDPOINTS
// ====================

/**
 * Get recommended teammates for a profile
 * @param {string} profileId - The profile ID to get recommendations for
 * @param {number} limit - Max number of recommendations (default: 5)
 */
export const getRecommendations = async (profileId, limit = 5) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/matches/profile/${profileId}/recommendations?limit=${limit}`
    );
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch recommendations");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};

/**
 * Get match details between two profiles
 */
export const getMatchBetween = async (profileId1, profileId2) => {
  try {
    const response = await fetch(`${API_BASE_URL}/matches/between/${profileId1}/${profileId2}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch match");
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching match:", error);
    throw error;
  }
};

/**
 * Get all matches (paginated)
 */
export const getAllMatches = async (page = 1, limit = 20, minScore = 0) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/matches?page=${page}&limit=${limit}&minScore=${minScore}`
    );
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch matches");
    }

    return data;
  } catch (error) {
    console.error("Error fetching matches:", error);
    throw error;
  }
};

// ====================
// NOTIFICATION ENDPOINTS
// ====================

/**
 * Get all notifications for current user
 */
export const getNotifications = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/notifications`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch notifications");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

/**
 * Mark notification as read
 * @param {string} id - Notification ID
 */
export const markNotificationRead = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to mark notification as read");
    }

    return data.data;
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

// ====================
// EVENT ENDPOINTS
// ====================

/**
 * Get all hackathon events
 */
export const getEvents = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/events`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch events");
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching events:", error);
    throw error;
  }
};

/**
 * Get single event by ID
 * @param {string} id - Event ID
 */
export const getEventById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/events/${id}`);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || "Failed to fetch event");
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching event:", error);
    throw error;
  }
};

export default {
  // Profiles
  getMyProfile,
  getProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
  searchProfiles,
  // Teams
  getTeams,
  getTeamById,
  createTeam,
  addMemberToTeam,
  inviteToTeam,
  removeMemberFromTeam,
  // Matches
  getRecommendations,
  getMatchBetween,
  getAllMatches,
  // Notifications
  getNotifications,
  markNotificationRead,
  // Events
  getEvents,
  getEventById,
};
