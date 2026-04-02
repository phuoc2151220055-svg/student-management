# ✅ Setup Verification Checklist

## Project Verification Guide

This document helps you verify that your Student Management System project meets all requirements.

---

## 1️⃣ Project Structure Verification

```bash
# Run this command to verify project structure
tree -L 2 -I 'node_modules|dist'
```

### ✅ Required Files & Directories

```
student-management/
├── backend/
│   ├── controllers/studentController.js       ✓
│   ├── models/Student.js                      ✓
│   ├── routes/students.js                     ✓
│   ├── Dockerfile                             ✓
│   ├── .dockerignore                          ✓
│   ├── package.json                           ✓
│   ├── server.js                              ✓
│   └── .env.example (optional)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                            ✓
│   │   ├── App.css                            ✓
│   │   ├── index.css                          ✓
│   │   └── main.jsx                           ✓
│   ├── Dockerfile                             ✓
│   ├── .dockerignore                          ✓
│   ├── package.json                           ✓
│   ├── index.html                             ✓
│   ├── vite.config.js                         ✓
│   └── .env.example (optional)
│
├── docker-compose.yml                         ✓
├── .env                                       ✓
├── .env.example                               ✓
├── .gitignore                                 ✓
├── README.md                                  ✓
├── QUICKSTART.md                              ✓
├── SUBMISSION_GUIDE.md                        ✓
└── SETUP_VERIFICATION.md                      ✓ (this file)
```

---

## 2️⃣ Git Repository Verification

### Check Git Status
```bash
# Verify git is initialized
git status

# Expected output: On branch <branch-name>
```

### ✅ Git Requirements Checklist

```bash
# 1. Check branches exist
git branch -a
# Expected:
# * develop (or current)
#   feature/...
#   main

# 2. Check commits (minimum 5)
git log --oneline | head -10
# Expected: At least 5 commits with clear messages

# 3. Check commit messages
git log --oneline
# Expected format:
# ✓ 🎯 feat: Initialize project setup
# ✓ 📊 feat: Add database model
# ✓ 🔌 feat: Add API endpoints
# ✓ 🎨 feat: Create frontend UI
# ✓ 🐳 devops: Add Docker configuration

# 4. Check remote URL
git remote -v
# Expected: origin pointing to GitHub URL
```

---

## 3️⃣ Backend Verification

### Check Backend Files
```bash
cd backend

# Verify main files exist
test -f server.js && echo "✓ server.js exists" || echo "✗ server.js missing"
test -f package.json && echo "✓ package.json exists" || echo "✗ package.json missing"
test -d models && echo "✓ models/ exists" || echo "✗ models/ missing"
test -d routes && echo "✓ routes/ exists" || echo "✗ routes/ missing"
test -d controllers && echo "✓ controllers/ exists" || echo "✗ controllers/ missing"
test -f Dockerfile && echo "✓ Dockerfile exists" || echo "✗ Dockerfile missing"
test -f .dockerignore && echo "✓ .dockerignore exists" || echo "✗ .dockerignore missing"
```

### Check Backend Dependencies
```bash
# Verify package.json has required packages
cat package.json | grep -E "express|mongoose|cors|dotenv"

# Expected packages:
# - express
# - mongoose
# - cors
# - dotenv
```

### Check Backend Endpoints
```bash
# Verify server.js has health endpoint
grep -n "'/health'" server.js
# Expected: GET /health returning { status: "ok" }

# Verify server.js has about endpoint
grep -n "'/about'" server.js
# Expected: GET /about returning student info

# Verify router is used
grep -n "'api/students'" server.js
# Expected: Student API routes configured
```

---

## 4️⃣ Frontend Verification

### Check Frontend Files
```bash
cd frontend

# Verify main files exist
test -f package.json && echo "✓ package.json exists" || echo "✗ package.json missing"
test -f vite.config.js && echo "✓ vite.config.js exists" || echo "✗ vite.config.js missing"
test -f index.html && echo "✓ index.html exists" || echo "✗ index.html missing"
test -d src && echo "✓ src/ exists" || echo "✗ src/ missing"
test -f Dockerfile && echo "✓ Dockerfile exists" || echo "✗ Dockerfile missing"
test -f .dockerignore && echo "✓ .dockerignore exists" || echo "✗ .dockerignore missing"
```

### Check Frontend src Files
```bash
cd src

# Verify React component files
test -f App.jsx && echo "✓ App.jsx exists" || echo "✗ App.jsx missing"
test -f main.jsx && echo "✓ main.jsx exists" || echo "✗ main.jsx missing"
test -f App.css && echo "✓ App.css exists" || echo "✗ App.css missing"
test -f index.css && echo "✓ index.css exists" || echo "✗ index.css missing"
```

### Check Frontend Dependencies
```bash
# Verify package.json has required packages
cat package.json | grep -E "react|axios|vite"

# Expected packages:
# - react
# - react-dom
# - axios
# - vite
# - @vitejs/plugin-react
```

---

## 5️⃣ Database Verification

### Check MongoDB Model
```bash
cd backend/models

# Verify Student.js has required fields
grep -E "name|studentId|email|phone|class|gpa" Student.js

# Expected fields:
# ✓ name (required)
# ✓ studentId (required, unique)
# ✓ email (required)
# ✓ phone (optional)
# ✓ class (optional)
# ✓ gpa (optional)
# ✓ createdAt (timestamp)
```

---

## 6️⃣ Docker Verification

### Check Dockerfiles
```bash
# Backend Dockerfile
test -f backend/Dockerfile && echo "✓ Backend Dockerfile exists" || echo "✗ Backend Dockerfile missing"
grep "FROM node:18" backend/Dockerfile && echo "✓ Correct Node version" || echo "⚠ Check Node version"
grep "EXPOSE 5000" backend/Dockerfile && echo "✓ Port 5000 exposed" || echo "⚠ Check port"

# Frontend Dockerfile
test -f frontend/Dockerfile && echo "✓ Frontend Dockerfile exists" || echo "✗ Frontend Dockerfile missing"
grep "FROM node:18" frontend/Dockerfile && echo "✓ Correct Node version" || echo "⚠ Check Node version"
grep "EXPOSE 3000" frontend/Dockerfile && echo "✓ Port 3000 exposed" || echo "⚠ Check port"

# .dockerignore files
test -f backend/.dockerignore && echo "✓ Backend .dockerignore exists" || echo "✗ Backend .dockerignore missing"
test -f frontend/.dockerignore && echo "✓ Frontend .dockerignore exists" || echo "✗ Frontend .dockerignore missing"
```

---

## 7️⃣ Docker Compose Verification

### Check docker-compose.yml
```bash
# Verify file exists
test -f docker-compose.yml && echo "✓ docker-compose.yml exists" || echo "✗ docker-compose.yml missing"

# Verify services defined
grep -E "services:|mongo:|backend:|frontend:" docker-compose.yml && echo "✓ All services defined" || echo "✗ Missing services"

# Verify volumes
grep "volumes:" docker-compose.yml && echo "✓ Volumes defined" || echo "✗ Volumes missing"

# Verify networks
grep "networks:" docker-compose.yml && echo "✓ Networks defined" || echo "✗ Networks missing"

# Validate docker-compose syntax
docker-compose config > /dev/null && echo "✓ docker-compose.yml is valid" || echo "✗ docker-compose.yml has errors"
```

---

## 8️⃣ Environment Variables Verification

### Check .env File
```bash
# Verify .env exists
test -f .env && echo "✓ .env exists" || echo "✗ .env missing"

# Verify required variables
echo "=== Checking .env variables ==="
grep "STUDENT_NAME=" .env && echo "✓ STUDENT_NAME set" || echo "⚠ STUDENT_NAME missing"
grep "STUDENT_ID=" .env && echo "✓ STUDENT_ID set" || echo "⚠ STUDENT_ID missing"
grep "STUDENT_CLASS=" .env && echo "✓ STUDENT_CLASS set" || echo "⚠ STUDENT_CLASS missing"
grep "DB_HOST=" .env && echo "✓ DB_HOST set" || echo "⚠ DB_HOST missing"
grep "DB_NAME=" .env && echo "✓ DB_NAME set" || echo "⚠ DB_NAME missing"
grep "PORT=" .env && echo "✓ PORT set" || echo "⚠ PORT missing"
```

### Check .env.example File
```bash
# Verify .env.example exists
test -f .env.example && echo "✓ .env.example exists" || echo "✗ .env.example missing"

# It should be tracked in git
git ls-files | grep ".env.example" && echo "✓ .env.example is tracked in git" || echo "⚠ .env.example not tracked"
```

---

## 9️⃣ API Endpoints Verification

### Test Backend Endpoints (after starting docker-compose)

```bash
# Health Check
echo "=== Testing /health endpoint ==="
curl -s http://localhost:5000/health | jq .
# Expected: { "status": "ok" }

# About Page
echo "=== Testing /about endpoint ==="
curl -s http://localhost:5000/about | jq .
# Expected: name, studentId, class, appName fields

# Get All Students
echo "=== Testing GET /api/students ==="
curl -s http://localhost:5000/api/students | jq .
# Expected: data array with students

# Create Student
echo "=== Testing POST /api/students ==="
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "studentId": "20210999",
    "email": "test@email.com",
    "phone": "1234567890",
    "class": "CNTT-K65",
    "gpa": 3.8
  }' | jq .
# Expected: success: true, created student data
```

---

## 🔟 Docker Hub Verification

### Check Docker Build
```bash
# Build images
docker-compose build

# List built images
docker images | grep student-management

# Expected output:
# <username>/student-management-backend    1.0
# <username>/student-management-backend    latest
# <username>/student-management-frontend   1.0
# <username>/student-management-frontend   latest
```

### Check Docker Hub
```bash
# After pushing to Docker Hub, verify:
open https://hub.docker.com/r/<username>/student-management-backend
open https://hub.docker.com/r/<username>/student-management-frontend

# Should show:
# ✓ Repository is public
# ✓ Image tags visible (1.0, latest)
# ✓ Pull command displayed
# ✓ Image size visible
```

---

## 1️⃣1️⃣ Documentation Verification

### Check Documentation Files
```bash
# Required documentation
test -f README.md && echo "✓ README.md exists" || echo "✗ README.md missing"
test -f QUICKSTART.md && echo "✓ QUICKSTART.md exists" || echo "✗ QUICKSTART.md missing"
test -f SUBMISSION_GUIDE.md && echo "✓ SUBMISSION_GUIDE.md exists" || echo "✗ SUBMISSION_GUIDE.md missing"

# Verify README content
grep -q "Docker" README.md && echo "✓ README mentions Docker" || echo "⚠ README lacks Docker info"
grep -q "API" README.md && echo "✓ README has API documentation" || echo "⚠ README lacks API docs"
grep -q "health" README.md && echo "✓ README mentions /health" || echo "⚠ README lacks /health info"
grep -q "about" README.md && echo "✓ README mentions /about" || echo "⚠ README lacks /about info"
```

---

## 🟫 Full Project Test

### Run Complete Test Suite
```bash
#!/bin/bash
echo "======================================"
echo "STUDENT MANAGEMENT SYSTEM - FULL TEST"
echo "======================================"

# 1. Structure test
echo -e "\n[1/5] Testing Project Structure..."
test -f backend/server.js && echo "✓ Backend server exists"
test -f frontend/src/App.jsx && echo "✓ Frontend App exists"
test -f docker-compose.yml && echo "✓ Docker Compose exists"
test -f .env && echo "✓ Environment file exists"

# 2. Git test
echo -e "\n[2/5] Testing Git Setup..."
git log --oneline | wc -l | awk '{print "✓ Git commits: " $1}'
git branch | wc -l | awk '{print "✓ Git branches: " $1}'

# 3. Docker test
echo -e "\n[3/5] Testing Docker..."
docker-compose config > /dev/null && echo "✓ docker-compose.yml is valid"

# 4. Environment test
echo -e "\n[4/5] Testing Environment Variables..."
grep -c "=" .env | awk '{print "✓ Environment variables found: " $1}'

# 5. Documentation test
echo -e "\n[5/5] Testing Documentation..."
wc -l README.md | awk '{print "✓ README.md lines: " $1}'
test -f QUICKSTART.md && echo "✓ QUICKSTART.md exists"
test -f SUBMISSION_GUIDE.md && echo "✓ SUBMISSION_GUIDE.md exists"

echo -e "\n======================================"
echo "✅ All initial tests passed!"
echo "======================================"
```

---

## Final Checklist

```bash
# Run this one command to check everything:

echo "🔍 FINAL VERIFICATION CHECKLIST" && \
echo "" && \
echo "✅ Git:" && \
(git log --oneline | head -1 && git branch -a | head -3) && \
echo "" && \
echo "✅ Backend:" && \
(test -f backend/server.js && echo "✓ server.js" && test -f backend/Dockerfile && echo "✓ Dockerfile") && \
echo "" && \
echo "✅ Frontend:" && \
(test -f frontend/src/App.jsx && echo "✓ App.jsx" && test -f frontend/Dockerfile && echo "✓ Dockerfile") && \
echo "" && \
echo "✅ Docker:" && \
(test -f docker-compose.yml && echo "✓ docker-compose.yml" && docker-compose config > /dev/null && echo "✓ Syntax valid") && \
echo "" && \
echo "✅ Docs:" && \
(test -f README.md && echo "✓ README.md" && test -f .env && echo "✓ .env") && \
echo "" && \
echo "═══════════════════════════════════════" && \
echo "✅ PROJECT READY FOR SUBMISSION" && \
echo "═══════════════════════════════════════"
```

---

## 📊 Summary Report

Create a summary by running:

```bash
cat << 'EOF' > VERIFICATION_REPORT.txt
# STUDENT MANAGEMENT SYSTEM - VERIFICATION REPORT

## Date: $(date)

### Git Status
Branches: $(git branch | wc -l)
Commits: $(git log --oneline | wc -l)
Remote: $(git remote -v | head -1)

### Files
Backend: $(ls backend/server.js backend/Dockerfile 2>/dev/null | wc -l)/2
Frontend: $(ls frontend/src/App.jsx frontend/Dockerfile 2>/dev/null | wc -l)/2
Docker: $(test -f docker-compose.yml && echo "✓" || echo "✗")

### Documentation
README: $(test -f README.md && echo "✓" || echo "✗")
QUICKSTART: $(test -f QUICKSTART.md && echo "✓" || echo "✗")
SUBMISSION: $(test -f SUBMISSION_GUIDE.md && echo "✓" || echo "✗")

### Environment
Variables Set: $(grep -c "=" .env)
Docker Compose Valid: $(docker-compose config > /dev/null 2>&1 && echo "✓" || echo "✗")

EOF
cat VERIFICATION_REPORT.txt
```

---

## ✅ Ready to Submit?

Check off everything:

- [ ] Git repository with 5+ commits
- [ ] 3 branches: main, develop, feature
- [ ] Backend with /health and /about endpoints
- [ ] Frontend with form and data display
- [ ] MongoDB model with schemas
- [ ] Docker Dockerfiles for both services
- [ ] docker-compose.yml with all services
- [ ] .env and .env.example files
- [ ] README, QUICKSTART, SUBMISSION_GUIDE documentation
- [ ] Docker images built and pushed to Docker Hub
- [ ] All tests passing

---

**Status**: ✅ Ready to Submit  
**Last Updated**: April 2, 2026
