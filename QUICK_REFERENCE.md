# ⚡ QUICK REFERENCE - HACKMATE BACKEND

## 🚀 START HERE (Copy & Paste)

### Terminal 1 - MongoDB
```bash
mongod
# Wait for "waiting for connections on port 27017"
```

### Terminal 2 - Backend
```bash
cd backend
npm install  # First time only
npm run seed
npm run train-model
npm run dev
# Server running on http://localhost:5000
```

### Terminal 3 - Frontend
```bash
npm run dev
# App running on http://localhost:5173
```

### Terminal 4 - Test (Optional)
```bash
cd backend
npm run test
```

---

## 📍 KEY URLS

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | React app |
| Backend API | http://localhost:5000 | Express server |
| Health Check | http://localhost:5000/api/health | Server status |
| MongoDB | mongodb://localhost:27017 | Database |

---

## 🔥 MOST USED ENDPOINTS

```bash
# Get all profiles
curl http://localhost:5000/api/profiles

# Create profile
curl -X POST http://localhost:5000/api/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Your Name",
    "location": "Your City",
    "role": "Developer",
    "experience": "Intermediate",
    "availability": "Full-time",
    "skills": ["React", "Node.js"],
    "domains": ["Web"]
  }'

# Get recommendations (replace PROFILE_ID)
curl http://localhost:5000/api/matches/profile/PROFILE_ID/recommendations?limit=5

# Get all teams
curl http://localhost:5000/api/teams

# Create team (replace PROFILE_ID with leader)
curl -X POST http://localhost:5000/api/teams \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Team Name",
    "leader": "PROFILE_ID",
    "domains": ["Web"]
  }'

# Recalculate matches
curl -X POST http://localhost:5000/api/matches/recalculate
```

---

## 📦 NPM SCRIPTS

```bash
npm install       # Install dependencies
npm run dev       # Start with hot reload
npm start         # Start production server
npm run seed      # Populate with sample data
npm run train-model # Calculate all matches
npm run test      # Run API test suite
```

---

## 🧠 MATCHING SCORE LEGEND

| Score | Status | Emoji |
|-------|--------|-------|
| 0-30 | Poor Match | ❌ |
| 30-60 | Moderate Match | ⚠️ |
| 60-80 | Good Match | ✅ |
| 80-100 | Excellent Match | 🔥 |

---

## 📊 SAMPLE MATCH BREAKDOWN

```
Score: 87/100 🔥 EXCELLENT

Skill Overlap:        45% (different skills)
Role Compatibility:   90% (Developer + Designer)
Experience Balance:   85% (both intermediate)
Domain Match:         80% (both web-focused)
Availability Match:   75% (full-time compatible)

WHY THEY MATCH:
✓ Developer complements Designer perfectly
✓ Balanced experience creates good team
✓ Both interested in web development
```

---

## 🐛 QUICK TROUBLESHOOTING

| Error | Fix |
|-------|-----|
| `Cannot connect to MongoDB` | Run `mongod` in another terminal |
| `EADDRINUSE: port 5000 in use` | Kill: `lsof -i :5000 \| grep node \| awk '{print $2}' \| xargs kill` |
| `CORS error` | Check backend/.env FRONTEND_URL |
| `No recommendations` | Run `npm run train-model` |
| `Module not found` | Run `npm install` in backend |

---

## 🗂️ FILE LOCATIONS

```
Important Files:

Backend Server:
  backend/server.js

Routes:
  backend/routes/profileRoutes.js
  backend/routes/teamRoutes.js
  backend/routes/matchRoutes.js

Matching Algorithm:
  backend/utils/matchingAlgorithm.js

Database Config:
  backend/config/db.js

Environment:
  backend/.env

Documentation:
  COMPLETE_SETUP.md
  BACKEND_SETUP.md
  ARCHITECTURE.md
```

---

## 💡 EXAMPLE WORKFLOW

1. **Seed Data**
   ```bash
   npm run seed
   ```
   Creates 8 sample profiles

2. **Train Model**
   ```bash
   npm run train-model
   ```
   Calculates 28 match pairs (8 choose 2)

3. **Get Profile IDs**
   ```bash
   curl http://localhost:5000/api/profiles | jq '.data[0]._id'
   ```

4. **Get Recommendations**
   ```bash
   curl http://localhost:5000/api/matches/profile/{ID}/recommendations
   ```

5. **Create Team**
   ```bash
   curl -X POST http://localhost:5000/api/teams -H "Content-Type: application/json" -d '{"name":"Team","leader":"{ID}"}'
   ```

---

## 🎯 ROLES & EXPERIENCE LEVELS

**Roles:**
- Developer
- Designer
- Business Analyst
- AI Engineer
- IoT Developer

**Experience:**
- Beginner
- Intermediate
- Advanced
- Expert

**Availability:**
- Weekend
- Evenings
- Full-time
- Nights

**Domains:**
- Web
- AI
- IoT
- Blockchain
- Mobile
- Cloud
- DevOps

---

## 🔗 API RESPONSE FORMAT

All endpoints return:
```json
{
  "success": true/false,
  "message": "Description",
  "data": { /* response data */ },
  "count": 10,              // For lists
  "total": 100,             // For paginated
  "pages": 10,              // For paginated
  "currentPage": 1          // For paginated
}
```

---

## 🚨 COMMON ISSUES & SOLUTIONS

**Issue: "MongoDB connection refused"**
```bash
# Solution
mongod  # Start MongoDB service
```

**Issue: "Cannot find module 'express'"**
```bash
# Solution
cd backend && npm install
```

**Issue: "CORS error in browser"**
```bash
# Solution: Update backend/.env
FRONTEND_URL=http://localhost:5173
```

**Issue: "No matches found"**
```bash
# Solution: Train the model
npm run train-model
```

---

## 📱 FRONTEND INTEGRATION EXAMPLE

```javascript
// React example
import { useEffect, useState } from 'react';

export default function Recommendations({ profileId }) {
  const [recs, setRecs] = useState([]);
  
  useEffect(() => {
    fetch(`http://localhost:5000/api/matches/profile/${profileId}/recommendations?limit=5`)
      .then(r => r.json())
      .then(data => setRecs(data.data))
      .catch(err => console.error(err));
  }, [profileId]);
  
  return (
    <div>
      {recs.map(rec => (
        <div key={rec.teammate._id}>
          <h3>{rec.teammate.name}</h3>
          <p>Match Score: {rec.compatibility.score}/100</p>
          <p>{rec.compatibility.reasons.join(', ')}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## 🎓 MATCHING ALGORITHM WEIGHTS

```
Skill Overlap:       30% (most important)
Role Compatibility:  20%
Experience Balance:  20%
Domain Match:        20%
Availability Match:  10% (least important)
                    ──────
                    100%
```

---

## 📈 PERFORMANCE TIPS

- Use pagination for large datasets: `?page=1&limit=20`
- Filter by domain/role to narrow results: `?domain=Web&role=Developer`
- Matches are pre-calculated (fast!)
- Search is case-insensitive

---

## 🔐 SECURITY CHECKLIST

✅ Validate all inputs (server-side)
✅ CORS properly configured
✅ Use environment variables for secrets
✅ Hash passwords (when added)
✅ SQL/NoSQL injection protection (Mongoose)
✅ HTTPS in production

---

## 📞 NEED HELP?

1. Check error message in terminal
2. Read `backend/README.md`
3. Review `COMPLETE_SETUP.md`
4. Check `ARCHITECTURE.md` for system overview
5. Run test suite: `npm run test`

---

**Last Updated**: January 24, 2026
**Status**: ✅ Production Ready
