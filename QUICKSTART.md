# ⚡ Quick Start Guide - Student Management System

## 30-Minute Setup Guide

### 🎯 Prerequisites (5 minutes)
```bash
# Verify installations
docker --version          # Should show Docker version
docker-compose --version  # Should show Docker Compose version
git --version             # Should show Git version
node --version            # Should show Node.js version
```

---

## 🚀 Option 1: Docker Compose (Easiest - 5 minutes)

### Step 1: Clone Project
```bash
git clone <your-repo-url>
cd student-management
```

### Step 2: Update .env File
```bash
# Edit .env and replace with your information
STUDENT_NAME=Your Full Name
STUDENT_ID=20210001
STUDENT_CLASS=CNTT-K65
```

### Step 3: Start Services
```bash
# Build and start all services
docker-compose up -d

# Wait 10 seconds for services to start
sleep 10

# Check status
docker-compose ps
```

### Step 4: Access Application
```bash
# Frontend
open http://localhost:3000

# Backend Health Check
open http://localhost:5000/health

# Backend Student Info
open http://localhost:5000/about
```

### ✅ Done!
All services running: Frontend ✓ Backend ✓ Database ✓

---

## 🚀 Option 2: Local Development (10 minutes)

### Step 1: Setup Backend
```bash
cd backend
npm install

# Create .env in backend/
echo "PORT=5000" > .env
echo "NODE_ENV=development" >> .env
echo "DB_HOST=mongodb://localhost:27017" >> .env
echo "DB_NAME=studentdb" >> .env
echo "STUDENT_NAME=Your Name" >> .env
echo "STUDENT_ID=20210001" >> .env
echo "STUDENT_CLASS=CNTT-K65" >> .env

# Start backend
npm run dev
# Backend running at http://localhost:5000
```

### Step 2: Setup Frontend (New Terminal)
```bash
cd frontend
npm install

# Create .env in frontend/
echo "VITE_API_URL=http://localhost:5000" > .env

# Start frontend
npm run dev
# Frontend running at http://localhost:3000
```

### Step 3: Setup MongoDB (New Terminal)
```bash
# Option A: Using Docker container only
docker run -d \
  --name studentdb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:latest

# Option B: Using MongoDB Atlas (Cloud)
# Get connection string from https://www.mongodb.com/cloud/atlas
# Update DB_HOST in backend .env
```

### ✅ Application Ready
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: mongodb://localhost:27017

---

## 🐳 Docker Hub Deployment (10 minutes)

### Step 1: Build Images
```bash
# From root directory
docker-compose build
```

### Step 2: Login to Docker Hub
```bash
docker login
# Enter your Docker Hub username and password
```

### Step 3: Tag Images
```bash
# Get your Docker Hub username
HUB_USER="your-username"

# Tag backend
docker tag backend:latest $HUB_USER/student-management-backend:1.0
docker tag backend:latest $HUB_USER/student-management-backend:latest

# Tag frontend
docker tag frontend:latest $HUB_USER/student-management-frontend:1.0
docker tag frontend:latest $HUB_USER/student-management-frontend:latest
```

### Step 4: Push to Docker Hub
```bash
# Push backend images
docker push $HUB_USER/student-management-backend:1.0
docker push $HUB_USER/student-management-backend:latest

# Push frontend images
docker push $HUB_USER/student-management-frontend:1.0
docker push $HUB_USER/student-management-frontend:latest
```

### ✅ Images Published
- Backend: https://hub.docker.com/r/$HUB_USER/student-management-backend
- Frontend: https://hub.docker.com/r/$HUB_USER/student-management-frontend

---

## 📝 Git Setup (5 minutes)

### Step 1: Initialize Git (if not done)
```bash
git init
git add .
git commit -m "🎯 Initial project setup"
```

### Step 2: Create Branches
```bash
# Main branch
git branch main

# Develop branch
git branch develop

# Feature branch
git branch feature/student-management

# List all branches
git branch -a
```

### Step 3: Add Remote & Push
```bash
# Add GitHub remote
git remote add origin https://github.com/<username>/student-management.git

# Push all branches
git push -u origin main
git push -u origin develop
git push -u origin feature/student-management
```

### ✅ Git Ready
Branches created: main ✓ develop ✓ feature ✓

---

## ✅ Verification Checklist

### Backend & Frontend
```bash
# Terminal 1: Check backend
curl http://localhost:5000/health
# Expected: { "status": "ok" }

curl http://localhost:5000/about
# Expected: { "name": "...", "studentId": "...", ... }
```

### Database
```bash
# Check MongoDB connection
docker-compose exec mongo mongosh -u admin -p password

# In MongoDB shell:
> show databases
> use studentdb
> db.students.find()
> exit
```

### Frontend
```bash
# Open in browser
http://localhost:3000
# Should display Student Management form and list
```

### Docker Compose
```bash
# Check all services
docker-compose ps
# All should show "Up"

docker-compose logs
# Should show no errors
```

---

## 🆘 Quick Troubleshooting

### Issue: Port Already in Use
```bash
# Windows: Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux: Find and kill process
lsof -i :5000
kill -9 <PID>

# Or change port in .env
PORT=5001
```

### Issue: MongoDB Connection Failed
```bash
# Check MongoDB running
docker ps | grep mongo

# Check logs
docker-compose logs mongo

# Restart MongoDB
docker-compose restart mongo
```

### Issue: Frontend Can't Connect Backend
```bash
# Check VITE_API_URL in .env
# Local dev: http://localhost:5000
# Docker: http://backend:5000

# Test backend
curl http://localhost:5000/health
```

### Issue: Docker Build Failed
```bash
# Clean and rebuild
docker system prune -a
docker-compose build --no-cache
```

---

## 📊 Project Structure Summary

```
student-management/
├── backend/          # Node.js + Express
├── frontend/         # React + Vite
├── docker-compose.yml
├── .env
├── README.md
└── SUBMISSION_GUIDE.md
```

---

## 🎬 Common Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart service
docker-compose restart backend

# Execute command in container
docker-compose exec backend npm start

# Remove everything (careful!)
docker-compose down -v
```

---

## 📚 Next Steps

1. ✅ Start application (see instructions above)
2. ✅ Test API endpoints
3. ✅ Push to Docker Hub
4. ✅ Create GitHub repository
5. ✅ Prepare screenshots
6. ✅ Follow SUBMISSION_GUIDE.md

---

## 💡 Tips

- **Development**: Use local setup for faster iteration
- **Deployment**: Use Docker Compose for consistent environment
- **Testing**: Always check `/health` endpoint first
- **Database**: Use MongoDB Compass for GUI (optional)
- **Debugging**: Check `docker-compose logs -f service-name`

---

## ⏱️ Timeline Estimate

| Task | Time |
|------|------|
| Prerequisites Check | 5 min |
| Docker Compose Setup | 5 min |
| Git Setup | 5 min |
| Testing & Verification | 5 min |
| Docker Hub Push | 5 min |
| Screenshots | 10 min |
| **Total** | **35 min** |

---

**Status**: ✅ Ready to Start  
**Last Updated**: April 2, 2026

---

## 🆘 Need Help?

1. Check **README.md** for detailed documentation
2. Check **SUBMISSION_GUIDE.md** for submission requirements
3. Run `docker-compose logs -f` to see error messages
4. Verify all prerequisites are installed
5. Check if ports 3000, 5000, 27017 are available
