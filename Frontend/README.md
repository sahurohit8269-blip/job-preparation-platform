# AI Job Preparation Platform

An AI-powered full-stack web application designed to help job seekers prepare for interviews through personalized interview questions, resume analysis, skill gap identification, and structured preparation plans.

## Features

- User registration and login with secure authentication.
- Resume upload and PDF text extraction.
- AI-powered resume and job description analysis.
- Resume and job description match score.
- Personalized technical and behavioral interview questions.
- Skill gap identification with severity levels.
- Day-wise interview preparation roadmap.
- Interview report history.
- Resume PDF generation.
- Protected routes and secure logout.

## Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- SCSS
- Context API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### AI and Additional Tools
- Google Gemini AI
- JWT Authentication
- bcryptjs
- Multer
- PDF Parse
- Puppeteer
- Zod

## How It Works

1. The user registers or logs into the platform.
2. The user uploads a resume and provides a job description and self-description.
3. The backend extracts text from the uploaded resume.
4. Gemini AI analyzes the provided information.
5. The application generates a structured interview preparation report containing:
   - Match score
   - Technical questions with suggested answers
   - Behavioral questions
   - Skill gaps
   - Personalized preparation plan
6. The generated report is stored in MongoDB for future access.

## System Architecture

The application follows a client-server architecture.

- **Frontend:** Handles user interaction, state management, and report visualization.
- **Backend:** Manages authentication, API requests, file processing, and business logic.
- **Database:** Stores user information and interview reports.
- **AI Integration:** Generates personalized interview preparation content using Gemini AI.

## Security

- JWT-based authentication using cookies.
- Password hashing using bcrypt.
- Authentication middleware for protected API routes.
- Token blacklisting during logout.
- Environment variables for sensitive credentials.
- File upload size restrictions.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sahurohit8269-blip/job-preparation-platform.git
cd job-preparation-platform
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables for MongoDB, JWT authentication, and the Gemini API.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## Future Enhancements

- AI-powered mock interviews.
- Voice-based interview practice.
- Real-time interview feedback.
- Resume improvement recommendations.
- User performance tracking.
- Cloud deployment.

## Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- REST API development and integration.
- Generative AI integration.
- Authentication and authorization.
- Database design and management.
- PDF processing and generation.
- Error handling and debugging.
