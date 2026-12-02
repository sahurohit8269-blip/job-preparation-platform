const resume = `
Ankur Sharma
Bhopal, India
ankur.sharma@email.com
+91 9876543210
LinkedIn: linkedin.com/in/ankursharma
GitHub: github.com/ankursharma

PROFESSIONAL SUMMARY

MERN Stack Developer with 3+ years of experience building scalable web applications.

TECHNICAL SKILLS

Languages: JavaScript, TypeScript
Frontend: React.js, Redux Toolkit, Tailwind CSS
Backend: Node.js, Express.js
Database: MongoDB, Mongoose
DevOps & Tools: Git, Docker (basic), Postman, Linux
Concepts: REST APIs, JWT Authentication, MVC Architecture

WORK EXPERIENCE

Backend Developer
TechNova Solutions | Jan 2023 - Present

- Designed and implemented RESTful APIs serving 15,000+ active users.
- Optimized MongoDB queries using indexing and aggregation pipelines.
- Built authentication and authorization system using JWT and role-based access.
- Implemented caching strategy using Redis (basic implementation).
- Led migration from monolithic structure to modular service-based architecture.

Frontend Developer
CodeWorks Pvt Ltd | July 2021 - Dec 2022

- Developed dynamic UI components using React and Redux Toolkit.
- Integrated third-party APIs including payment gateways and email services.
- Improved frontend performance by reducing bundle size by 20%.
- Collaborated with design and QA teams to deliver production-ready features.

PROJECTS

AI Resume Builder

- Built an AI-powered resume tailoring system using Node.js and Gemini API.
- Implemented PDF generation using Puppeteer.
- Stored structured resume data in MongoDB.

Real-time Chat Application

- Built using Socket.io and Node.js.
- Implemented private messaging and group chat feature.
- Designed scalable event-driven backend architecture.

EDUCATION

Bachelor of Technology in Computer Science
Rajiv Gandhi Technical University, 2021
`

const selfDescription = `
I am a MERN stack developer with around 3 years of experience mainly focused
on backend development using Node.js and MongoDB. I have worked on building
REST APIs, implementing authentication using JWT, and optimizing database
queries.

I enjoy working on system design problems and improving application
performance. Recently, I have been exploring AI integrations using Gemini
API and learning about scalable backend architecture. I have some basic
knowledge of Redis and Docker but haven't used them extensively in
production.

I am currently targeting backend developer roles where 
scalable systems and improve my expertise in distribut
performance optimization.
`

const jobDescription = `
Position: Backend Developer (Node.js)

Location: Remote / Bangalore

We are looking for a Backend Developer with strong experience in Node.js and
database design to build scalable and high-performance APIs.

Responsibilities:
- Design and develop scalable RESTful APIs using Node.js and Express.
- Optimize database performance using indexing, query optimization, and
caching strategies.
- Implement authentication and authorization mechanisms.
- Work with Redis or similar caching solutions.
- Write clean, maintainable, and testable code.
- Collaborate with frontend and DevOps teams.
- Participate in system design discussions.

Required Skills:
- 3+ years experience in backend development.
- Strong knowledge of Node.js and asynchronous programming.
- Experience with MongoDB and database optimization.
- Understanding of caching strategies (Redis preferred).
- Familiarity with Docker and basic CI/CD workflows.
`

module.exports = {
    resume,selfDescription,jobDescription
}

// const { GoogleGenAI } = require("@google/genai")
// const { z } = require("zod")
// const { zodToJsonSchema } = require("zod-to-json-schema")


// const ai = new GoogleGenAI({
//     apiKey: process.env.GOOGLE_GENAI_API_KEY
// })

// const interviewReportSchema = z.object({
//     matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
//     technicalQuestions: z.array(z.object({
//         question: z.string().describe("The technical question can be asked in the interview"),
//         intention: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
//     })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
//     behavioralQuestions: z.array(z.object({
//         question: z.string().describe("The technical question can be asked in the interview"),
//         intention: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
//     })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
//     skillGaps: z.array(z.object({
//         skill: z.string().describe("The skill which the candidate is lacking"),
//         severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
//     })).describe("List of skill gaps in the candidate's profile along with their severity"),
//     preparationPlan: z.array(z.object({
//         day: z.number().describe("The day number in the preparation plan, starting from 1"),
//         focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
//         tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
//     })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
//     title: z.string().describe("The title of the job for which the interview report is generated"),
// })

// async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
   
// const prompt = `Generate ONLY valid JSON.

// DO NOT include markdown.
// DO NOT include explanations.
// DO NOT include extra text.
// DO NOT add extra fields.

// Return EXACTLY this JSON structure:

// {
//   "matchScore": number,
//   "technicalQuestions": [
//     {
//       "question": string,
//       "intention": string,
//       "answer": string
//     }
//   ],
//   "behavioralQuestions": [
//     {
//       "question": string,
//       "intention": string,
//       "answer": string
//     }
//   ],
//   "skillGaps": [
//     {
//       "skill": string,
//       "severity": "low" | "medium" | "high"
//     }
//   ],
//   "preparationPlan": [
//     {
//       "day": number,
//       "focus": string,
//       "tasks": [string]
//     }
//   ],
//   "title": string
// }

// Generate:
// - realistic interview questions
// - practical answers
// - relevant skill gaps
// - a useful preparation plan

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}
// `

//     const response = await ai.models.generateContent({
//         model: "gemini-2.0-flash",
//         contents: prompt,
//         config: {
//             responseMimeType: "application/json",
//             responseSchema: zodToJsonSchema(interviewReportSchema),
//         }
//     })

//     return JSON.parse(response.text)
// }

// module.exports = generateInterviewReport