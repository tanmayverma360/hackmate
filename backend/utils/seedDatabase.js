import Profile from "../models/Profile.js";
import connectDB from "../config/db.js";

const seedProfiles = async () => {
  try {
    await connectDB();
    
    // Clear existing profiles
    await Profile.deleteMany({});
    
    const mockProfiles = [
      {
        name: "Alex Chen",
        location: "San Francisco, USA",
        role: "Developer",
        experience: "Advanced",
        availability: "Full-time",
        skills: ["React", "Node.js", "Python", "AI/ML"],
        bio: "Full-stack developer passionate about AI-powered web apps",
        domains: ["Web", "AI"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      },
      {
        name: "Priya Sharma",
        location: "Bangalore, India",
        role: "Designer",
        experience: "Intermediate",
        availability: "Evenings",
        skills: ["Figma", "UI/UX", "Design Systems", "Web Design"],
        bio: "UX Designer with passion for clean interfaces",
        domains: ["Web"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
      },
      {
        name: "Marcus Williams",
        location: "Austin, USA",
        role: "Developer",
        experience: "Expert",
        availability: "Weekend",
        skills: ["Go", "Kubernetes", "DevOps", "Cloud"],
        bio: "DevOps engineer and backend specialist",
        domains: ["Cloud", "DevOps"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
      },
      {
        name: "Sofia Rodriguez",
        location: "Madrid, Spain",
        role: "AI Engineer",
        experience: "Advanced",
        availability: "Full-time",
        skills: ["TensorFlow", "Python", "Data Science", "ML Ops"],
        bio: "ML Engineer focused on production ML systems",
        domains: ["AI"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia",
      },
      {
        name: "James Park",
        location: "Seoul, South Korea",
        role: "Business Analyst",
        experience: "Intermediate",
        availability: "Evenings",
        skills: ["Product Strategy", "Analytics", "Excel", "Communication"],
        bio: "BA with tech background, love startups",
        domains: ["Web"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      },
      {
        name: "Emma Thompson",
        location: "London, UK",
        role: "Developer",
        experience: "Beginner",
        availability: "Weekend",
        skills: ["JavaScript", "React", "CSS", "HTML"],
        bio: "Learning full-stack development, eager to collaborate",
        domains: ["Web"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      },
      {
        name: "Raj Patel",
        location: "Toronto, Canada",
        role: "IoT Developer",
        experience: "Advanced",
        availability: "Full-time",
        skills: ["Arduino", "Python", "Embedded C", "IoT Protocols"],
        bio: "IoT specialist interested in hardware + software integration",
        domains: ["IoT", "Blockchain"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Raj",
      },
      {
        name: "Luna Wei",
        location: "Singapore",
        role: "Designer",
        experience: "Expert",
        availability: "Full-time",
        skills: ["Design Thinking", "Prototyping", "User Research", "Branding"],
        bio: "Design lead, 10+ years experience, mentoring others",
        domains: ["Web"],
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
      },
    ];
    
    const result = await Profile.insertMany(mockProfiles);
    console.log(`✅ Seeded ${result.length} profiles`);
    
    return result;
  } catch (error) {
    console.error("❌ Error seeding profiles:", error);
    throw error;
  } finally {
    process.exit();
  }
};

seedProfiles();
