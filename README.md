# 🎯 QuizMaster - MERN Stack Quiz Application

A full-featured online quiz application built with MERN stack. Test your knowledge across 12 subjects with 120+ questions!



## ✨ Features

**User Features:**
- Register & Login with JWT Authentication
- Browse quizzes by difficulty (Easy/Medium/Hard)
- Timed quizzes with countdown timer
- Instant score calculation
- Detailed results with answer review

**Admin Features:**
- Dashboard with platform analytics
- Create, Edit, Delete quizzes
- View all users and their results

---

## 🛠️ Tech Stack

| Frontend | React 19, Tailwind CSS, React Router, Axios, Vite |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs |

---


---

## 🚀 Installation

### Step 1: Clone Repository
```bash
git clone https://github.com/Anousha-Ahmed/quizmaster.git
cd quizmaster
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```env
MONGO_URI=mongodb://localhost:27017/quizapp
JWT_SECRET=your_secret_key_here
PORT=5000
```

### Step 3: Frontend Setup
```bash
cd frontend
npm install
```

### Step 4: Seed Database
```bash
cd backend
npm run seed
```

### Step 5: Run Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

**Open:** http://localhost:5173

---

## 🌐 Frontend Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Home Page | Public |
| `/login` | Login Page | Public |
| `/register` | Register Page | Public |
| `/dashboard` | Quiz Dashboard | Logged In Users |
| `/quiz/:id` | Quiz Taking Page | Logged In Users |
| `/result` | Results Page | Logged In Users |
| `/admin` | Admin Dashboard | Admin Only |
| `/admin/quizzes` | Quiz Management | Admin Only |

---

## 🔑 Backend API Routes

### 1. Authentication Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### 2. Quiz Routes (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quizzes` | Get all quizzes |
| GET | `/api/quizzes/:id` | Get quiz by ID |
| GET | `/api/quizzes/:id/questions` | Get quiz questions |

### 3. Result Routes (Need Login)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/results` | Submit quiz result |
| GET | `/api/results/user/:userId` | Get user results |
| GET | `/api/results/:id` | Get result by ID |

### 4. Admin Routes (Admin Only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/quizzes` | Get all quizzes |
| POST | `/api/admin/quizzes` | Create new quiz |
| PUT | `/api/admin/quizzes/:id` | Update quiz |
| DELETE | `/api/admin/quizzes/:id` | Delete quiz |
| GET | `/api/admin/users` | Get all users |
| PUT | `/api/admin/users/:id/role` | Update user role |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/quizzes/:id/analytics` | Get quiz analytics |

---

## 👑 Admin Access

### Step 1: Register a user from frontend

### Step 2: Open MongoDB shell and update user role:
```bash
mongosh
use quizapp
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

### Step 3: Login with same email

### Step 4: Access admin panel at `/admin` or click "Admin Panel" in navbar

---




## 🚀 Deployment

### Backend (Render.com)
1. Push code to GitHub
2. Create account on render.com
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Add environment variables:
   - `MONGO_URI` (MongoDB Atlas connection string)
   - `JWT_SECRET`
   - `PORT=5000`
6. Click "Deploy"

### Frontend (Vercel)
```bash
cd frontend
npm run build
```
1. Create account on vercel.com
2. Drag and drop the `dist` folder
3. Or connect GitHub repository

