import Profile from "../models/Profile.js";
import Match from "../models/Match.js";

/**
 * Calculate skill overlap between two profiles
 * Returns a score from 0-100
 */
export const calculateSkillOverlap = (skills1, skills2) => {
  if (skills1.length === 0 || skills2.length === 0) return 0;
  
  const lowerSkills1 = skills1.map((s) => s.toLowerCase());
  const lowerSkills2 = skills2.map((s) => s.toLowerCase());
  
  const overlap = lowerSkills1.filter((s) => lowerSkills2.includes(s));
  const union = new Set([...lowerSkills1, ...lowerSkills2]);
  
  // Jaccard similarity
  const similarity = overlap.length / union.size;
  return Math.round(similarity * 100);
};

/**
 * Calculate experience level balance
 * Penalizes extreme gaps, rewards diversity
 * Returns 0-100
 */
export const calculateExperienceBalance = (exp1, exp2) => {
  const experienceMap = {
    Beginner: 1,
    Intermediate: 2,
    Advanced: 3,
    Expert: 4,
  };
  
  const level1 = experienceMap[exp1] || 2;
  const level2 = experienceMap[exp2] || 2;
  
  const diff = Math.abs(level1 - level2);
  
  // Ideal: mix of levels (score increases with reasonable gaps)
  // Max gap (3) = 0 points
  // Gap of 1-2 = good (70-100 points)
  // No gap = medium (50 points)
  
  if (diff === 0) return 50;
  if (diff === 1) return 85;
  if (diff === 2) return 70;
  return 20;
};

/**
 * Calculate role compatibility
 * Complementary roles get higher scores
 */
export const calculateRoleCompatibility = (role1, role2) => {
  const complementary = {
    Developer: ["Designer", "Business Analyst", "AI Engineer", "IoT Developer"],
    Designer: ["Developer", "Business Analyst"],
    "Business Analyst": ["Developer", "Designer"],
    "AI Engineer": ["Developer", "IoT Developer"],
    "IoT Developer": ["Developer", "AI Engineer"],
  };
  
  // Same role = 40 (okay, but not ideal)
  if (role1 === role2) return 40;
  
  // Check if roles are complementary
  if (complementary[role1]?.includes(role2)) {
    return 90;
  }
  
  return 60; // Default for different non-complementary roles
};

/**
 * Calculate domain match
 * Two profiles in same domain = high score
 */
export const calculateDomainMatch = (domains1, domains2) => {
  if (domains1.length === 0 || domains2.length === 0) return 50; // Default neutral
  
  const overlap = domains1.filter((d) => domains2.includes(d));
  
  if (overlap.length === 0) return 30; // Different domains = lower score
  
  // Any overlap = good
  return Math.min(100, 70 + overlap.length * 10);
};

/**
 * Calculate availability compatibility
 * Matching availability = high score
 */
export const calculateAvailabilityMatch = (avail1, avail2) => {
  if (avail1 === avail2) return 100;
  
  // Full-time is compatible with everything
  if (avail1 === "Full-time" || avail2 === "Full-time") return 75;
  
  return 50; // Different non-full-time = moderate
};

/**
 * Main match score calculator
 * Combines all factors with weighted scoring
 */
export const calculateMatchScore = (profile1, profile2) => {
  const weights = {
    skillOverlap: 0.3,
    roleCompatibility: 0.2,
    experienceBalance: 0.2,
    domainMatch: 0.2,
    availabilityMatch: 0.1,
  };
  
  const scores = {
    skillOverlap: calculateSkillOverlap(profile1.skills, profile2.skills),
    roleCompatibility: calculateRoleCompatibility(profile1.role, profile2.role),
    experienceBalance: calculateExperienceBalance(profile1.experience, profile2.experience),
    domainMatch: calculateDomainMatch(profile1.domains, profile2.domains),
    availabilityMatch: calculateAvailabilityMatch(profile1.availability, profile2.availability),
  };
  
  const finalScore = Object.keys(weights).reduce((sum, key) => {
    return sum + scores[key] * weights[key];
  }, 0);
  
  return {
    matchScore: Math.round(finalScore),
    ...scores,
    reasons: generateReasons(scores, profile1, profile2),
  };
};

/**
 * Generate human-readable reasons for match
 */
const generateReasons = (scores, profile1, profile2) => {
  const reasons = [];
  
  if (scores.skillOverlap > 60) {
    reasons.push("Strong skill overlap");
  }
  
  if (scores.roleCompatibility > 80) {
    reasons.push(`${profile1.role} complements ${profile2.role}`);
  }
  
  if (scores.experienceBalance > 70) {
    reasons.push("Balanced experience levels");
  }
  
  if (scores.domainMatch > 70) {
    reasons.push("Same technical domain interest");
  }
  
  if (scores.availabilityMatch === 100) {
    reasons.push("Perfect availability match");
  }
  
  if (reasons.length === 0) {
    reasons.push("Potential complementary skills");
  }
  
  return reasons;
};

/**
 * Create feature vector for profile (for clustering/ML)
 * Converts profile features into numeric vector
 */
export const createProfileVector = (profile) => {
  const vector = [];
  
  // Experience (0-4)
  const expMap = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };
  vector.push(expMap[profile.experience] || 2);
  
  // Skills count
  vector.push(Math.min(profile.skills.length / 10, 1));
  
  // Number of domains
  vector.push(Math.min(profile.domains.length / 8, 1));
  
  // Role encoded (one-hot like approximation)
  const roleMap = {
    Developer: 1,
    Designer: 2,
    "Business Analyst": 3,
    "AI Engineer": 4,
    "IoT Developer": 5,
    Other: 6,
  };
  vector.push((roleMap[profile.role] || 1) / 6);
  
  // Availability encoded
  const availMap = { Weekend: 0.25, Evenings: 0.5, "Full-time": 1, Nights: 0.75 };
  vector.push(availMap[profile.availability] || 0.5);
  
  return vector;
};

/**
 * Find recommended teammates for a profile
 * Returns top N matches
 */
export const findRecommendedTeammates = async (profileId, limit = 5) => {
  try {
    const profile = await Profile.findById(profileId);
    
    if (!profile) {
      throw new Error("Profile not found");
    }
    
    // Get all other profiles
    const allProfiles = await Profile.find({
      _id: { $ne: profileId },
    });
    
    if (allProfiles.length === 0) {
      return [];
    }
    
    // Calculate match scores
    const matches = allProfiles.map((otherProfile) => ({
      profile: otherProfile,
      ...calculateMatchScore(profile, otherProfile),
    }));
    
    // Sort by match score (descending)
    matches.sort((a, b) => b.matchScore - a.matchScore);
    
    // Return top N
    return matches.slice(0, limit);
  } catch (error) {
    console.error("Error finding recommended teammates:", error);
    throw error;
  }
};

/**
 * Calculate all matches in database
 * Useful for batch processing and training
 */
export const calculateAllMatches = async () => {
  try {
    const profiles = await Profile.find();
    const matches = [];
    
    console.log(`Processing ${profiles.length} profiles...`);
    
    for (let i = 0; i < profiles.length; i++) {
      for (let j = i + 1; j < profiles.length; j++) {
        const matchData = {
          profile1: profiles[i]._id,
          profile2: profiles[j]._id,
          ...calculateMatchScore(profiles[i], profiles[j]),
        };
        
        matches.push(matchData);
      }
    }
    
    console.log(`Calculated ${matches.length} matches`);
    
    // Clear existing matches
    await Match.deleteMany({});
    
    // Insert all matches
    if (matches.length > 0) {
      await Match.insertMany(matches);
    }
    
    console.log("✅ All matches calculated and stored");
    return matches.length;
  } catch (error) {
    console.error("Error calculating matches:", error);
    throw error;
  }
};

export default {
  calculateMatchScore,
  findRecommendedTeammates,
  calculateAllMatches,
  createProfileVector,
};
