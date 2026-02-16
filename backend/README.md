# 🚀 Hackmate Backend - Setup Guide

## Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance)
- npm or yarn

### Installation Steps

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
```

4. **Configure MongoDB:**
   - Make sure MongoDB is running locally on `mongodb://localhost:27017`
   - Or update `MONGO_URI` in `.env` with your connection string

5. **Start the server:**
```bash
npm run dev
```

Server will run on `http://localhost:5000`

---

## 📁 Project Structure

```
backend/
  ├── config/          → Database and app configuration
  ├── controllers/     → Business logic (profiles, teams, matches)
  ├── models/          → MongoDB schemas (Profile, Team, Match)
  ├── routes/          → API endpoint definitions
  ├── utils/           → Helper functions (matchmaking algorithm)
  ├── server.js        → Express app entry point
  ├── package.json     → Dependencies
  └── .env             → Environment variables
```

---

## 🔌 API Endpoints

### Profiles
- `GET /api/profiles` - Get all profiles (with filters: domain, role, experience)
- `GET /api/profiles/:id` - Get profile by ID
- `POST /api/profiles` - Create new profile
- `PUT /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile
- `GET /api/profiles/search?q=keyword` - Search profiles

### Teams
- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID
- `POST /api/teams` - Create new team
- `POST /api/teams/:id/add-member` - Add member to team
- `POST /api/teams/:id/remove-member` - Remove member from team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Matches & Recommendations
- `GET /api/matches` - Get all matches (paginated)
- `GET /api/matches/profile/:profileId/recommendations?limit=5` - Get recommendations for a profile
- `GET /api/matches/between/:id1/:id2` - Get match details between two profiles
- `POST /api/matches/recalculate` - Recalculate all matches in database

---

## 🧠 Matchmaking Algorithm

The intelligent matching system evaluates compatibility based on:

### Scoring Components (Weighted)
1. **Skill Overlap (30%)** - Jaccard similarity of skills
2. **Role Compatibility (20%)** - Complementary role matching
3. **Experience Balance (20%)** - Ideal mix of experience levels
4. **Domain Match (20%)** - Interest in same technical domains
5. **Availability Match (10%)** - Schedule alignment

### Match Score
- **0-30**: Low compatibility
- **30-60**: Moderate compatibility
- **60-80**: Good match
- **80-100**: Excellent match

### Example Response
```json
{
  "teammate": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Jane Developer",
    "role": "Designer",
    "skills": ["React", "Figma", "UX"],
    "experience": "Advanced",
    "avatar": "https://..."
  },
  "compatibility": {
    "score": 87,
    "skillOverlap": 45,
    "roleCompatibility": 90,
    "experienceBalance": 85,
    "domainMatch": 80,
    "reasons": [
      "Developer complements Designer",
      "Balanced experience levels",
      "Same technical domain interest"
    ]
  }
}
```

---

## 📊 Data Models

### Profile Schema
```javascript
{
  name: string (required),
  location: string (required),
  role: enum["Developer", "Designer", "Business Analyst", "AI Engineer", "IoT Developer"],
  experience: enum["Beginner", "Intermediate", "Advanced", "Expert"],
  availability: enum["Weekend", "Evenings", "Full-time", "Nights"],
  skills: [string],
  avatar: string (URL),
  bio: string,
  domains: [enum["Web", "AI", "IoT", "Blockchain", "Mobile", "Cloud", "DevOps"]],
  matchVector: [number] (for ML training),
  rating: number (0-5),
  reviewCount: number
}
```

### Team Schema
```javascript
{
  name: string (required),
  description: string,
  leader: ObjectId (ref: Profile),
  members: [ObjectId] (ref: Profile),
  domains: [string],
  requiredRoles: [string],
  missingSkills: [string],
  status: enum["forming", "active", "completed"]
}
```

### Match Schema
```javascript
{
  profile1: ObjectId,
  profile2: ObjectId,
  matchScore: number (0-100),
  skillOverlap: number,
  roleCompatibility: number,
  experienceBalance: number,
  domainMatch: number,
  reasons: [string]
}
```

---

## 🤖 Training & ML Integration

### Future AI Enhancements

1. **Clustering** - Group similar profiles using k-means
2. **Collaborative Filtering** - Learn from team feedback
3. **Neural Networks** - Deep learning for match prediction
4. **NLP** - Skill extraction from descriptions

### Scripts
```bash
npm run train-model
```

---

## 🔄 Frontend Integration

### Example Frontend Call (React)
```javascript
// Get recommendations for a profile
const response = await fetch(
  'http://localhost:5000/api/matches/profile/507f1f77bcf86cd799439011/recommendations?limit=5'
);
const { data } = await response.json();
```

---

## 🧪 Testing the API

### Using curl or Postman

**Create a Profile:**
```bash
curl -X POST http://localhost:5000/api/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Developer",
    "location": "San Francisco, USA",
    "role": "Developer",
    "experience": "Intermediate",
    "availability": "Weekend",
    "skills": ["React", "Node.js", "MongoDB"],
    "domains": ["Web", "Cloud"],
    "avatar": "https://..."
  }'
```

**Get Recommendations:**
```bash
curl http://localhost:5000/api/matches/profile/{profileId}/recommendations?limit=5
```

---

## 🐛 Troubleshooting

**MongoDB connection error:**
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`

**Port already in use:**
- Change `PORT` in `.env`
- Or kill process: `lsof -i :5000`

**CORS errors:**
- Update `FRONTEND_URL` in `.env`

---

## 📈 Performance Notes

- Matches are pre-calculated and cached
- Pagination available for large datasets
- Indexes on frequently queried fields recommended
- Consider caching match results for users with 100+ profiles

---

## 🚀 Deployment

Ready for production with:
- Environment-based configuration
- Error handling and logging
- Input validation
- CORS security
- MongoDB Atlas integration

Update `.env` for production URLs and secrets.

---

**Built with ❤️ for Hackathon Teammates**
