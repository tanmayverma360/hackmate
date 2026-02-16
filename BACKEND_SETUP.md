# 🚀 Complete Backend Setup & Execution Guide

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

This installs:
- **express** - Web framework
- **mongoose** - MongoDB driver & ODM
- **cors** - Cross-origin requests
- **dotenv** - Environment variables
- **nodemon** - Auto-restart on changes (dev only)

---

## Step 2: Set Up Environment

Copy the example environment file:
```bash
cp .env.example .env
```

Your `.env` should look like:
```
MONGO_URI=mongodb://localhost:27017/hackmate-db
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5173
```

**Important**: Make sure MongoDB is running locally on `mongodb://localhost:27017`

---

## Step 3: Start MongoDB (if not running)

### On Windows (PowerShell):
```powershell
# If MongoDB is installed as a service
net start MongoDB

# Or start mongod manually
mongod
```

### On macOS:
```bash
brew services start mongodb-community
# or
mongod --config /usr/local/etc/mongod.conf
```

### On Linux:
```bash
sudo systemctl start mongod
```

---

## Step 4: Seed the Database

Populate the database with sample profiles:
```bash
node utils/seedDatabase.js
```

Output:
```
✅ Seeded 8 profiles
```

---

## Step 5: Train the Matching Model

Calculate all match scores between profiles:
```bash
npm run train-model
```

Output:
```
🚀 Starting Match Model Training...

📊 Total profiles in database: 8

🔄 Calculating matches between all profiles...
✅ All matches calculated and stored

📈 Training Complete!

Total matches calculated: 28
Average match score: 62.43

🏆 Top 5 Matches:
1. Alex Chen (Developer) ↔ Priya Sharma (Designer)
   Score: 87/100 | Reasons: Developer complements Designer, Balanced experience levels
...
```

---

## Step 6: Start the Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`

```
╔══════════════════════════════════════╗
║    🎯 Hackmate Backend Server        ║
║         Running on port 5000          ║
╚══════════════════════════════════════╝
```

---

## Step 7: Test the API

### Health Check
```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "status": "ok",
  "message": "Hackmate backend is running 🚀",
  "timestamp": "2024-01-24T12:00:00.000Z"
}
```

### Get All Profiles
```bash
curl http://localhost:5000/api/profiles
```

### Get Recommendations for a Profile
First, get a profile ID from the previous request, then:
```bash
curl http://localhost:5000/api/matches/profile/{PROFILE_ID}/recommendations?limit=5
```

Example response:
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "teammate": {
        "_id": "...",
        "name": "Priya Sharma",
        "role": "Designer",
        "skills": ["Figma", "UI/UX", "Design Systems"],
        "experience": "Intermediate",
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
  ]
}
```

---

## Full Workflow (All Commands)

```bash
# 1. Terminal 1: Start MongoDB
mongod

# 2. Terminal 2: Go to backend folder
cd backend

# 3. Install dependencies (first time only)
npm install

# 4. Copy environment file (first time only)
cp .env.example .env

# 5. Seed database
node utils/seedDatabase.js

# 6. Train the model
npm run train-model

# 7. Start the server
npm run dev

# 8. Terminal 3: Test the API
curl http://localhost:5000/api/health
curl http://localhost:5000/api/profiles
```

---

## Frontend Integration

Update your React frontend to use the API:

```javascript
// services/api.js
const API_URL = "http://localhost:5000/api";

export const getProfiles = async () => {
  const response = await fetch(`${API_URL}/profiles`);
  return response.json();
};

export const getRecommendations = async (profileId, limit = 5) => {
  const response = await fetch(
    `${API_URL}/matches/profile/${profileId}/recommendations?limit=${limit}`
  );
  return response.json();
};

export const createProfile = async (profileData) => {
  const response = await fetch(`${API_URL}/profiles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profileData),
  });
  return response.json();
};
```

---

## Available Scripts

```bash
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server
npm run train-model  # Calculate all matches
```

---

## Database Schema

### Profiles
```
├─ name (string)
├─ location (string)
├─ role (enum)
├─ experience (enum: Beginner, Intermediate, Advanced, Expert)
├─ availability (enum)
├─ skills (array)
├─ bio (string)
├─ domains (array)
├─ avatar (URL)
└─ rating & reviewCount
```

### Matches
```
├─ profile1 (ref)
├─ profile2 (ref)
├─ matchScore (0-100)
├─ skillOverlap
├─ roleCompatibility
├─ experienceBalance
├─ domainMatch
└─ reasons (array)
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `MongooseError: Cannot connect to MongoDB` | Ensure MongoDB is running (`mongod`) |
| `EADDRINUSE: address already in use :::5000` | Change PORT in .env or kill process on port 5000 |
| `no matches between profiles` | Run `npm run train-model` after seeding |
| `CORS errors` | Verify `FRONTEND_URL` in .env matches React dev server |

---

## Next Steps

✅ **Complete**: Database, API, Matchmaking Algorithm
🚀 **Next**: Connect frontend to backend API

Once frontend is connected, you can:
1. Display profile recommendations
2. Create teams with members
3. View match scores with reasons
4. Persist all data to MongoDB

---

**Backend is ready! 🎉**
