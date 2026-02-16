import Profile from "../models/Profile.js";
import Match from "../models/Match.js";
import connectDB from "../config/db.js";
import { calculateAllMatches, createProfileVector } from "./matchingAlgorithm.js";

/**
 * Train the matching algorithm by calculating all profile pairs
 * and storing match data for future analysis
 */
const trainModel = async () => {
  try {
    console.log("🚀 Starting Match Model Training...\n");
    
    await connectDB();
    
    const profileCount = await Profile.countDocuments();
    console.log(`📊 Total profiles in database: ${profileCount}\n`);
    
    if (profileCount < 2) {
      console.log("⚠️  Need at least 2 profiles to calculate matches");
      console.log("Run: node utils/seedDatabase.js\n");
      process.exit();
    }
    
    // Calculate all matches
    console.log("🔄 Calculating matches between all profiles...");
    const matchCount = await calculateAllMatches();
    
    // Get statistics
    const avgScore = await Match.aggregate([
      { $group: { _id: null, avgScore: { $avg: "$matchScore" } } },
    ]);
    
    const topMatches = await Match.find()
      .sort({ matchScore: -1 })
      .limit(5)
      .populate("profile1", "name role")
      .populate("profile2", "name role");
    
    console.log("\n📈 Training Complete!\n");
    console.log(`Total matches calculated: ${matchCount}`);
    console.log(`Average match score: ${avgScore[0]?.avgScore?.toFixed(2) || "N/A"}\n`);
    
    console.log("🏆 Top 5 Matches:\n");
    topMatches.forEach((match, idx) => {
      console.log(
        `${idx + 1}. ${match.profile1.name} (${match.profile1.role}) ↔ ` +
        `${match.profile2.name} (${match.profile2.role})`
      );
      console.log(`   Score: ${match.matchScore}/100 | Reasons: ${match.reasons.join(", ")}\n`);
    });
    
    console.log("✅ Model trained and ready for recommendations!\n");
    
  } catch (error) {
    console.error("❌ Training error:", error);
    throw error;
  } finally {
    process.exit();
  }
};

trainModel();
