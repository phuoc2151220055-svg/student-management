# 📚 Student Management System

A full-stack web application for managing student information with **Node.js, React, MongoDB**, and containerized deployment using **Docker & Docker Compose**.

---

## 👨‍🎓 Student Information

| Field | Value |
|-------|-------|
| **Tên sinh viên** (Name) | Lê Duy Phước |
| **Mã số sinh viên** (Student ID) | 2151220055 |
| **Lớp** (Class) | 22CT4 |
| **Email** | student@example.com |

---

## 🎯 Project Overview

### Purpose
This project demonstrates practical application of DevOps concepts including:
- **Version Control (Git)**: Multi-branch workflow (main, develop, feature)
- **Environment Variables**: Secure configuration management
- **Docker**: Containerization of services
- **Docker Compose**: Multi-container orchestration
- **REST API**: Backend API development
- **Full-Stack Development**: React frontend + Node.js backend

### Key Features
✅ **Health Check** - `/health` endpoint returning `{ "status": "ok" }`  
✅ **About Page** - `/about` endpoint with student information  
✅ **Student Management** - CRUD operations (Create, Read, Update, Delete)  
✅ **Real-time Database** - MongoDB for persistent data storage  
✅ **React Frontend** - Interactive UI with forms and data display  
✅ **REST API** - Complete API with error handling  
✅ **Docker Support** - Dockerfiles for backend and frontend  
✅ **Docker Compose** - Multi-service orchestration (Backend + Frontend + Database)  

---

## 🏗️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Backend** | Node.js + Express.js | 18 |
| **Frontend** | React + Vite | 18.2 + 4.2 |
| **Database** | MongoDB | Latest |
| **Container** | Docker | Latest |
| **Orchestration** | Docker Compose | 3.8 |
| **Package Manager** | npm | Latest |

---

## 📁 Project Structure

```
student-management/
├── backend/
│   ├── controllers/
│   │   └── studentController.js      # API logic
│   ├── models/
│   │   └── Student.js                # MongoDB schema
│   ├── routes/
│   │   └── students.js               # Route definitions
│   ├── Dockerfile                    # Backend container config
│   ├── package.json                  # Backend dependencies
│   ├── server.js                     # Express server
│   └── .dockerignore                 # Docker ignore rules
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                   # React component
│   │   ├── App.css                   # Styling
│   │   ├── index.css                 # Global styles
│   │   └── main.jsx                  # React entry point
│   ├── Dockerfile                    # Frontend container config
│   ├── index.html                    # HTML entry point
│   ├── package.json                  # Frontend dependencies
│   ├── vite.config.js                # Vite configuration
│   └── .dockerignore                 # Docker ignore rules
│
├── .env                              # Environment variables
├── .env.example                      # Example environment file
├── .gitignore                        # Git ignore rules
├── docker-compose.yml                # Docker Compose config
└── README.md                         # This file
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- Docker & Docker Compose ([Download](https://www.docker.com/products/docker-desktop))
- Git ([Download](https://git-scm.com))

### Installation

#### Option 1: Local Development (No Docker)

**1. Clone the repository**
```bash
git clone <your-repository-url>
cd student-management
```

**2. Setup Backend**
```bash
cd backend
npm install
```

**3. Setup Frontend**
```bash
cd ../frontend
npm install
cd ..
```

**4. Configure Environment**
```bash
# Edit .env with your information
# Update STUDENT_NAME, STUDENT_ID, STUDENT_CLASS
```

**5. Start MongoDB** (separately or use MongoDB Atlas)

**6. Run Development Servers**
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

**7. Access the Application**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Health: http://localhost:5000/health
- Student Info: http://localhost:5000/about

---

#### Option 2: Docker Compose (Recommended)

**1. Clone the repository**
```bash
git clone <your-repository-url>
cd student-management
```

**2. Configure Environment**
```bash
# Update .env with your student information
nano .env
# or
code .env
```

**3. Build and Start Services**
```bash
# Build images and start all services
docker-compose up -d

# Or rebuild if you made changes
docker-compose up -d --build
```

**4. Verify Services**
```bash
# Check running containers
docker ps

# View logs
docker-compose logs -f

# Service status
docker-compose ps
```

**5. Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

---

## 📡 API Endpoints

### Health Check
```bash
GET /health
Response: { "status": "ok" }
```

### Student Information
```bash
GET /about
Response: {
  "name": "Phạm Đức Phúc",
  "studentId": "20210001",
  "class": "CNTT-K65",
  "appName": "Student Management System"
}
```

### Student CRUD Operations

**Get All Students**
```bash
GET /api/students
Response: {
  "success": true,
  "data": [...]
}
```

**Get Student by ID**
```bash
GET /api/students/:id
Response: {
  "success": true,
  "data": {...}
}
```

**Create Student**
```bash
POST /api/students
Content-Type: application/json

{
  "name": "Student Name",
  "studentId": "20210002",
  "email": "student@email.com",
  "phone": "0123456789",
  "class": "CNTT-K65",
  "gpa": 3.8
}
```

**Update Student**
```bash
PUT /api/students/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "new@email.com",
  "phone": "0987654321",
  "class": "CNTT-K65",
  "gpa": 3.9
}
```

**Delete Student**
```bash
DELETE /api/students/:id
Response: {
  "success": true,
  "message": "Student deleted successfully"
}
```

---

## 🐳 Docker Commands

### Build Images
```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend
docker-compose build mongo
```

### Run Services
```bash
# Start in background
docker-compose up -d

# Start with logs visible
docker-compose up

# Start specific service
docker-compose up -d backend frontend
```

### View Logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Real-time logs
docker-compose logs -f
```

### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Stop specific service
docker-compose stop backend
```

### Database Management
```bash
# Access MongoDB shell
docker exec -it student-management-mongo mongosh -u admin -p password

# View databases
> show databases

# Select database
> use studentdb

# View collections
> show collections

# Query students
> db.students.find()
```

---

## 🔧 Environment Variables

Create or update `.env` file with your values:

```bash
# ============================================
# STUDENT PERSONAL INFORMATION
# ============================================
STUDENT_NAME=Your Full Name
STUDENT_ID=20210001
STUDENT_CLASS=CNTT-K65

# ============================================
# BACKEND CONFIGURATION
# ============================================
PORT=5000
NODE_ENV=development
APP_NAME=Student Management System

# ============================================
# DATABASE (MONGODB)
# ============================================
DB_HOST=mongodb://mongo:27017
DB_NAME=studentdb
MONGO_USERNAME=admin
MONGO_PASSWORD=password

# ============================================
# FRONTEND CONFIGURATION
# ============================================
FRONTEND_PORT=3000
VITE_API_URL=http://localhost:5000

# ============================================
# DOCKER PORTS
# ============================================
BACKEND_PORT=5000
FRONTEND_PORT=3000
MONGODB_PORT=27017
```

---

## 📝 Git Workflow

### Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial project setup"
```

### Create Branches
```bash
# Create main branch
git checkout -b main

# Create develop branch
git checkout -b develop

# Create feature branch
git checkout -b feature/student-management
```

### Commit Guidelines
- At least 5 commits required
- Commit messages should be clear and descriptive

### Example Commits
```bash
# 1. Initial project structure
git commit -m "🎯 feat: Initialize project structure with backend and frontend"

# 2. Add database models
git commit -m "📊 feat: Add Student MongoDB model and schema"

# 3. Implement API endpoints
git commit -m "🔌 feat: Implement CRUD API endpoints for students"

# 4. Create React UI
git commit -m "🎨 feat: Create React frontend with student list and form"

# 5. Add Docker configuration
git commit -m "🐳 devops: Add Docker and Docker Compose configuration"

# 6. Add health and about endpoints
git commit -m "✨ feat: Add /health and /about endpoints"

# 7. Setup environment variables
git commit -m "🔐 config: Setup environment variables for development and production"
```

### Pull Requests (if using GitHub)
```bash
# 1. Push feature branch
git push origin feature/student-management

# 2. Create Pull Request on GitHub
# Set base to: develop
# Set compare to: feature/student-management

# 3. After approval, merge to develop
# 4. Then merge develop to main
```

---

## 🐳 Docker Hub Deployment

### Build Images for Docker Hub

**1. Login to Docker Hub**
```bash
docker login
# Enter username and password
```

**2. Build and Tag Images**
```bash
# For Backend
docker build -t <dockerhub-username>/student-management-backend:1.0 ./backend
docker build -t <dockerhub-username>/student-management-backend:latest ./backend

# For Frontend
docker build -t <dockerhub-username>/student-management-frontend:1.0 ./frontend
docker build -t <dockerhub-username>/student-management-frontend:latest ./frontend
```

**3. Push to Docker Hub**
```bash
# Push Backend images
docker push <dockerhub-username>/student-management-backend:1.0
docker push <dockerhub-username>/student-management-backend:latest

# Push Frontend images
docker push <dockerhub-username>/student-management-frontend:1.0
docker push <dockerhub-username>/student-management-frontend:latest
```

**4. Verify on Docker Hub**
- Visit: https://hub.docker.com/r/<your-username>/student-management-backend
- Visit: https://hub.docker.com/r/<your-username>/student-management-frontend

**5. Pull and Run from Docker Hub**
```bash
# Update docker-compose.yml to use your images
# Then run:
docker-compose pull
docker-compose up
```

---

## ✅ Checklist for Submission

- [x] **Git Setup**
  - [x] Repository created
  - [x] Main/Master branch
  - [x] Develop branch
  - [x] Feature branch
  - [x] At least 5 commits with clear messages

- [x] **Backend + Frontend + Database**
  - [x] Backend (Node.js + Express)
  - [x] Frontend (React + Vite)
  - [x] Database (MongoDB)
  - [x] At least 2 API endpoints (GET + POST/PUT)

- [x] **Features**
  - [x] `/health` endpoint
  - [x] `/about` endpoint with student info
  - [x] Environment variables configured
  - [x] Real data in database (no hardcode)

- [x] **Docker**
  - [x] Backend Dockerfile
  - [x] Frontend Dockerfile
  - [x] docker-compose.yml
  - [x] .dockerignore files
  - [x] Services run successfully

- [x] **Docker Hub**
  - [x] Images built
  - [x] Images pushed to Docker Hub
  - [x] Public repositories

- [x] **Documentation**
  - [x] README.md with all instructions
  - [x] .env.example file
  - [x] Clear project structure

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Failed
```bash
# Solution: Check MongoDB is running
docker-compose up -d mongo
docker-compose logs mongo

# Verify credentials in .env match docker-compose.yml
```

### Issue: Frontend Can't Connect to Backend
```bash
# Check VITE_API_URL in .env
# In docker-compose: should be http://backend:5000
# In local dev: should be http://localhost:5000

# Verify backend is running
curl http://localhost:5000/health
```

### Issue: Port Already in Use
```bash
# Find and kill process using port
# For Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# For macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Or change ports in .env
```

### Issue: Docker Build Fails
```bash
# Clean Docker system
docker system prune -a

# Rebuild
docker-compose build --no-cache

# Restart
docker-compose up -d
```

---

## 📚 Useful Commands

```bash
# View all Docker compose services
docker-compose config

# Restart a service
docker-compose restart backend

# Scale a service (create multiple instances)
docker-compose up -d --scale backend=2

# Execute command in container
docker-compose exec backend npm install

# View resource usage
docker stats

# Remove stopped containers
docker container prune

# View network information
docker network ls
```

---

## 📖 Additional Resources

- [Node.js Documentation](https://nodejs.org/en/docs/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Vite Guide](https://vitejs.dev/)

---

## 📧 Support

If you encounter any issues, please:
1. Check the **Troubleshooting** section
2. Review the logs: `docker-compose logs -f`
3. Verify environment variables in `.env`
4. Check if all ports are available and not in use

---

## 📄 License

This project is created for educational purposes as part of the DevOps course assignment.

---

## 🙏 Author

**Lê Duy Phước** - 22CT4  
Student ID: 2151220055

---

**Last Updated**: April 2, 2026  
**Project Status**: ✅ Ready for Deployment
│   │   └── students.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml
├── .env
├── .env.example
├── .gitignore
└── README.md
```

## 🔧 Setup & Installation

### Prerequisites

- Docker & Docker Compose
- Node.js (for local development)
- MongoDB (or use Docker)

### Local Development

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd student-management
```

2. **Install Backend dependencies**
```bash
cd backend
npm install
cd ..
```

3. **Install Frontend dependencies**
```bash
cd frontend
npm install
cd ..
```

4. **Create .env file** (Update with your info)
```bash
cp .env.example .env
# Edit .env and add your student info
```

5. **Run with Docker Compose**
```bash
docker-compose up --build
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017

## 📡 API Endpoints

### Health Check
```bash
GET /health
# Response: { "status": "ok" }
```

### Student Information
```bash
GET /about
# Response:
{
  "name": "Your Name",
  "studentId": "20210001",
  "class": "CNTT-K65",
  "appName": "Student Management System"
}
```

### Students Management
```bash
# Get all students
GET /api/students

# Get student by ID
GET /api/students/:id

# Create new student
POST /api/students
Body: {
  "name": "John Doe",
  "studentId": "20210123",
  "email": "john@example.com",
  "phone": "0123456789",
  "class": "CNTT-K65",
  "gpa": 3.5
}

# Update student
PUT /api/students/:id
Body: { same as POST }

# Delete student
DELETE /api/students/:id
```

## 🐳 Docker Commands

### Build Images
```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build backend
docker-compose build frontend
```

### Run Services
```bash
# Run all services in background
docker-compose up -d

# Run with logs
docker-compose up

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## 📦 Docker Hub

### Build and Push Images

```bash
# Build backend image
docker build -t yourusername/student-management-backend:latest ./backend

# Build frontend image
docker build -t yourusername/student-management-frontend:latest ./frontend

# Push to Docker Hub
docker push yourusername/student-management-backend:latest
docker push yourusername/student-management-frontend:latest
```

## 📊 Git Commits

This project has 5+ meaningful commits:

1. Initial project setup
2. Backend API implementation
3. Frontend React UI
4. Database integration
5. Docker configuration
6. Documentation

## 🌿 Git Branches

- **main/master**: Production-ready code
- **develop**: Development branch
- **feature/\***: Feature branches

## 📝 Environment Variables

See `.env.example` for all required variables:

```env
STUDENT_NAME=Your Full Name
STUDENT_ID=20210001
STUDENT_CLASS=CNTT-K65
BACKEND_PORT=5000
FRONTEND_PORT=3000
NODE_ENV=development
```

## 🔗 Links

- **GitHub Repository**: [Your GitHub Link]
- **Docker Hub**: [Your Docker Hub Link]

## 👨‍💻 Author

**Student Information**
- Name: [Your Name]
- Student ID: 20210001
- Class: CNTT-K65

## 📄 License

ISC

---

**Last Updated**: April 2, 2026
