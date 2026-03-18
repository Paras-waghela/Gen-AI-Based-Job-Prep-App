# Gen AI Full Stack Job Preparation Web App

![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) ![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) ![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white) ![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white) 

A comprehensive, full-stack platform designed to supercharge a candidate's interview preparation. By leveraging the power of Google's Generative AI (Gemini), the application analyzes a candidate's uploaded resume alongside a specific target job description. It seamlessly delivers a tailored preparation plan, personalized mock questions, skill gap analysis, and optimal resume generation tailored to the target role.

## 🌟 Key Features

### Intelligent AI Analysis
- **Interview Reports:** Generates in-depth reports, including a match score mapping your skills against the job description.
- **Skill Gap Insights:** Identifies missing skills and areas of improvement based on industry standards and job requirements.
- **PDF Resume Builder:** Extracts comprehensive text from PDF uploads to feed the AI, and utilizes Puppeteer to automatically generate an updated, optimized resume.

### Advanced Interview Preparation
- **Tailored Mock Questions:** Provides custom Technical and Behavioral questions (with model answers and interviewer intentions) crafted for your unique profile.
- **Days-to-Prep Roadmap:** Formulates a personalized, day-by-day roadmap timeline to get you ready for the interview gracefully.

### User & Data Management
- **Dashboard & History:** Minimalistic and fast frontend featuring a dynamic dashboard to track, view, and manage all your past reports.
- **Secure Authentication:** Fully authenticated backend with JWTs, HTTP-only cookies, password hashing (bcrypt), and smart route protection.

### Modern User Interface
- **Fully Responsive:** Sleek design that works seamlessly with modern layouts.
- **Modular Design:** Modular SCSS architecture packed with custom design tokens.

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 19 + Vite
- **Routing:** React Router v7
- **Styling:** Modular SCSS / Sass
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast
- **Linting:** ESLint 9

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js (v5)
- **Database:** MongoDB & Mongoose
- **AI Integration:** `@google/genai` & `@google/generative-ai` (Gemini Models)
- **Authentication:** JSON Web Tokens (JWT) & `bcryptjs`
- **File Handling:** `multer` (Uploads), `pdf-parse` (Reading PDFs), `puppeteer` (Writing PDFs)
- **Validation:** `zod`

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- Google Gemini API Key

### Installation

1. **Clone the repository** *(if applicable)* or navigate to the project root.
   ```bash
   cd "Gen AI Full Stack Job Preparation Web App"
   ```

2. **Set up the Backend**
   ```bash
   cd Backend
   npm install
   ```
   - Create a `.env` file in the `Backend` directory and define your environment variables (e.g., `PORT`, `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`).
   
3. **Set up the Frontend**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application Locally

You will need two terminal windows to run both the frontend and backend servers simultaneously.

**Terminal 1: Start the Backend Server**
```bash
cd Backend
npm run dev
```
*The backend server will typically start on port 8000.*

**Terminal 2: Start the Frontend Application**
```bash
cd Frontend
npm run dev
```
*The Vite development server will start, usually on `http://localhost:5173`.*

---

## 📁 Folder Structure

```text
Gen AI Full Stack Job Preparation Web App/
├── Backend/
│   ├── src/
│   │   ├── config/       # Database & environment configurations
│   │   ├── controllers/  # Route logic handlers (auth, interview tracking)
│   │   ├── models/       # Mongoose schemas (User, InterviewReport, TokenBlacklist)
│   │   ├── routes/       # Express API routes definition
│   │   └── services/     # AI service bridging Google Gemini API prompts
│   ├── app.js            # Express app configuration
│   ├── server.js         # Backend entry point
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── components/    # Shared generic UI components
│   │   ├── features/      # Feature-driven slices
│   │   │   ├── auth/      # Login, Register, Protected Route Wrappers
│   │   │   └── interview/ # Dashboard, Report page, Home form, Hooks
│   │   ├── styles/        # Global CSS/SCSS design decisions
│   │   ├── app.routes.jsx # React Router hierarchical routing
│   │   ├── App.jsx        # Root component & Routing Context
│   │   └── main.jsx       # React entry point
│   ├── vite.config.js     # Vite tooling config
│   └── package.json
```
