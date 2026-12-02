// {
//   matchScore: 88,
//   technicalQuestions: [
//     `question":"You've mentioned optimizing MongoDB queries. Can you walk me through your process for identifying and resolving performance bottlenecks in MongoDB?",`,
//     `intention":"To assess the candidate's practical experience and depth of knowledge in database optimization, specifically with MongoDB, as required by the job description.",`,
//     'answer":"I typically start by using `db.currentOp()` or `profiling` to identify slow-running queries. Once identified, I analyze the query\'s execution plan using `explain()` to see if indexes are being used effectively or if full collection scans are occurring. I then create or optimize existing indexes to match query patterns, ensuring compound indexes are used when appropriate. For complex aggregations, I break them down and optimize each stage. I also ensure data models are efficient, minimizing redundant data and optimizing embedded documents vs. references. In some cases, denormalization for read performance or sharding for horizontal scaling might be considered, though my primary focus would be on indexing and query structure first."'
//   ],
//   'question":"You have basic experience with Redis. How would you approach designing a caching strategy using Redis for a Node.js application that needs to serve 15,000+ active users?",,,': `intention":"To evaluate the candidate's understanding of caching principles and practical application with Redis, addressing a key skill mentioned as preferred in the job description where the candidate has limited production experience.",`,
//   `answer":"For a high-traffic application, I'd focus on caching frequently accessed, read-heavy data that doesn't change often. I'd implement a 'cache-aside' pattern: the application first checks Redis, if data is present, it's returned; otherwise, it's fetched from MongoDB, then stored in Redis with an appropriate TTL. Examples include user profiles, product catalogs, or frequently accessed API responses. I'd also consider using Redis for session management and rate limiting. Key considerations would be cache invalidation strategies (e.g., publish/subscribe for real-time updates or simple TTL), choosing appropriate Redis data structures (strings for simple key-value, hashes for objects), and handling cache stampedes during spikes. Monitoring cache hit ratio would be crucial."`: 'question":"You led a migration from a monolithic to a modular service-based architecture. What were the key challenges you faced during this migration, and how did you address them to ensure a smooth transition?",',
//   `intention":"To understand the candidate's system design capabilities, problem-solving skills, and experience with architectural decisions, which is relevant for 'participate in system design discussions'.",,,`: `answer":"The main challenges included identifying service boundaries without over-fragmentation, managing data consistency across new services, ensuring smooth communication between services, and handling deployment complexities. I addressed these by first performing a domain-driven design analysis to define clear boundaries. For data consistency, we implemented idempotent operations and considered event-driven patterns where eventual consistency was acceptable. Communication was handled via RESTful APIs, with careful versioning. For deployment, we started by containerizing the new services with Docker and used a phased rollout strategy, allowing us to monitor each service's performance and stability independently before fully deprecating monolithic components. Strong collaboration with the DevOps team was critical."`,
//   'question":"Explain the Node.js Event Loop and its importance in building high-performance, non-blocking applications. Provide an example where understanding the event loop is crucial.",,,': `intention":"To assess the candidate's foundational knowledge of Node.js internals and asynchronous programming, a core requirement of the role.",`,
//   'answer":"The Node.js Event Loop is a crucial mechanism that allows Node.js to perform non-blocking I/O operations despite being single-threaded. It continuously checks the call stack for tasks, and if it\'s empty, it processes messages from the event queue. These messages are callbacks from asynchronous operations like file I/O, network requests, or timers. It\'s divided into phases (timers, pending callbacks, idle/prepare, poll, check, close callbacks). Understanding it is vital because it explains why `setTimeout` isn\'t always exact or why `setImmediate` is preferred for deferring execution to the next event loop cycle. For example, if you have a computationally intensive synchronous task, it will block the event loop, preventing any other pending I/O operations or callbacks from being processed, making the application unresponsive. Using `process.nextTick` or `setImmediate` can defer such tasks, allowing the event loop to continue processing other events and maintain responsiveness."': 'question":"Describe how you would implement robust authentication and authorization in a Node.js application, considering security best practices. What role does JWT play here?",',
//   `intention":"To assess the candidate's practical experience and understanding of security principles for authentication and authorization, which is a key responsibility.",,,`: `answer":"For authentication, I'd typically use a combination of username/password with bcrypt for password hashing and salting. For stateless authentication, JWT (JSON Web Tokens) are excellent. After a user logs in, a JWT containing user ID and roles is issued. This token is then sent with subsequent requests in the Authorization header. JWTs are signed, ensuring their integrity. For authorization, the JWT's payload (roles, permissions) is used to determine if a user has access to a specific resource or action using middleware. Best practices include using HTTPS, setting short expiration times for access tokens, using refresh tokens for long-lived sessions, storing refresh tokens securely on the server-side, and revoking tokens on logout or compromise. I'd also implement rate limiting on login attempts and validate all input to prevent common attacks."`,
//   behavioralQuestions: [
//     'question":"Can you describe a challenging technical problem you encountered during the migration from a monolithic to a modular architecture, and how you approached solving it?",',
//     `intention":"To assess problem-solving skills, resilience, and specific experience related to architectural challenges, directly tying into the candidate's resume and job responsibilities.",`,
//     `answer":"During the monolithic to modular migration, a significant challenge was maintaining data consistency across services, especially with transactions that spanned multiple domains. For instance, an order creation involved updating customer, product, and inventory data, which were now in separate services. My approach was to implement an event-driven pattern using a message queue. When an order was placed, an 'OrderCreated' event was published. Each relevant service (e.g., inventory, notifications) subscribed to this event and performed its respective update. We made these operations idempotent to handle retries and implemented compensating transactions for rollbacks if an intermediate step failed, ensuring eventual consistency. This decoupled the services and made the system more resilient."`
//   ],
//   'question":"The job requires working with Redis, where you have basic experience. How do you approach learning and integrating a new technology that is critical for a project?",,,': `intention":"To evaluate the candidate's learning agility, self-motivation, and approach to acquiring new skills, especially relevant for areas where they have limited experience but are required by the role.",`,
//   `answer":"When faced with a critical new technology like Redis, I follow a structured approach. First, I focus on understanding its core concepts, use cases, and underlying architecture through official documentation and reputable tutorials. Then, I move to hands-on experimentation, building small proof-of-concept projects to solidify my understanding of basic operations and common patterns relevant to the project's needs (e.g., caching, pub/sub). I also look for best practices and common pitfalls. For this role, I would specifically practice implementing caching strategies, session management, and rate limiting with Redis, integrating it into a mock Node.js application. Finally, I'd seek feedback or mentorship from experienced peers if available to refine my understanding and implementation."`: 'question":"How do you ensure your code is clean, maintainable, and testable, especially when collaborating with frontend and DevOps teams?",',
//   `intention":"To assess the candidate's commitment to code quality and collaboration, which are explicit requirements in the job description ('Write clean, maintainable, and testable code' and 'Collaborate with frontend and DevOps teams').",,,`: 'answer":"To ensure clean, maintainable, and testable code, I adhere to principles like SOLID, DRY, and YAGNI. I write modular functions, use meaningful variable names, and keep functions small with a single responsibility. Code reviews are essential for catching issues and sharing knowledge. For testability, I practice TDD where appropriate, focusing on unit tests for individual functions and integration tests for API endpoints. Clear API documentation (e.g., using Swagger/OpenAPI) is crucial for frontend collaboration, defining contracts and expected responses. With DevOps, I ensure applications are containerized using Docker, have proper logging and error handling, and expose metrics for monitoring, making deployment and troubleshooting smoother. Communication is key across teams to align on requirements and potential integration points."',
//   skillGaps: [
//     'skill":"Extensive production experience with Redis for advanced caching strategies and other use cases.",',
//     'severity":"medium"'
//   ],
//   'skill":"Extensive production experience with Docker, including orchestration and more complex deployment scenarios.",,,': 'severity":"medium"',
//   'skill":"Practical experience with CI/CD workflows beyond basic familiarity.",,,': 'severity":"low"',
//   'skill":"Comprehensive unit and integration testing strategies for backend services.",,,': 'severity":"low"',
//   preparationPlan: [
//     'day":1,',
//     'focus":"Node.js Fundamentals & Asynchronous Programming",',
//     'tasks":[',
//     '"Review Node.js Event Loop, Call Stack, Callback Queue, Microtask Queue.",',
//     '"Practice with Promises, Async/Await, and error handling in asynchronous code.",',
//     '"Implement a small project demonstrating non-blocking I/O."',
//     '],',
//     'day":2,',
//     'focus":"MongoDB Optimization & Advanced Queries",',
//     'tasks":[',
//     '"Deep dive into MongoDB indexing strategies (single, compound, text, geospatial).",',
//     '"Practice optimizing slow queries using `explain()` and `profiling`.",',
//     '"Work on aggregation pipelines and common use cases.",',
//     '"Review data modeling best practices for performance."',
//     '],',
//     'day":3,',
//     'focus":"Redis Caching & Data Structures (Hands-on)",',
//     'tasks":[',
//     '"Understand Redis data structures (Strings, Hashes, Lists, Sets, Sorted Sets).",',
//     '"Implement a cache-aside pattern for API responses or frequently accessed data.",',
//     '"Explore Redis for session management and rate limiting.",',
//     '"Study cache invalidation strategies and TTL management."',
//     '],',
//     'day":4,',
//     'focus":"System Design & Scalability",',
//     'tasks":[',
//     '"Review RESTful API design principles, idempotency, and versioning.",',
//     '"Study common scaling strategies for Node.js (horizontal scaling, load balancing, microservices).",',
//     '"Prepare to discuss architectural decisions (e.g., monolithic vs. microservices, database choices).",',
//     '"Practice designing a simple scalable backend system for a given requirement."',
//     '],',
//     'day":5,',
//     'focus":"Authentication, Authorization & Security",',
//     'tasks":[',
//     '"Deep dive into JWT implementation, refresh tokens, and token revocation.",',
//     '"Implement role-based access control (RBAC) middleware.",',
//     '"Review common API security vulnerabilities (OWASP Top 10) and mitigation strategies.",',
//     '"Understand secure password handling (hashing, salting) and session management."',
//     '],',
//     'day":6,',
//     'focus":"Docker & CI/CD Basics",',
//     'tasks":[',
//     '"Containerize a Node.js application using Docker and Docker Compose.",',
//     '"Understand basic Docker commands and concepts (images, containers, volumes, networks).",',
//     '"Familiarize with CI/CD concepts and basic workflows (e.g., using GitHub Actions for build/test).",',
//     '"Review how Docker aids in consistent development and deployment environments."',
//     '],',
//     'day":7,',
//     'focus":"Mock Interview & Behavioral Prep",',
//     'tasks":[',
//     '"Conduct a mock technical interview focusing on all covered topics.",',
//     '"Practice answering behavioral questions using the STAR method, focusing on collaboration, problem-solving, and learning.",',
//     '"Refine explanations for past projects and work experience.",',
//     '"Prepare questions to ask the interviewer."',
//     ']',
//     'title":"Backend Developer (Node.js) Interview Preparation Plan for Ankur Sharma"'
//   ]
// }

// const { GoogleGenAI } = require("@google/genai")
// const { z } = require("zod")
// const { zodToJsonSchema } = require("zod-to-json-schema")

// const ai = new GoogleGenAI({
//     apiKey: process.env.GOOGLE_GENAI_API_KEY
// })

// const interviewReportSchema = z.object({
//     matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),

//     technicalQuestions: z.array(
//         z.object({
//             question: z.string(),
//             intention: z.string(),
//             answer: z.string()
//         })
//     ),

//     behavioralQuestions: z.array(
//         z.object({
//             question: z.string(),
//             intention: z.string(),
//             answer: z.string()
//         })
//     ),

//     skillGaps: z.array(
//         z.object({
//             skill: z.string(),
//             severity: z.enum(["low", "medium", "high"])
//         })
//     ),

//     preparationPlan: z.array(
//         z.object({
//             day: z.number(),
//             focus: z.string(),
//             tasks: z.array(z.string())
//         })
//     ),

//     title: z.string()
// })

// async function generateInterviewReport({
//     resume,
//     selfDescription,
//     jobDescription
// }) {

//     try {

//         // Reduce token usage
//         resume = resume?.slice(0, 3000) || ""
//         selfDescription = selfDescription?.slice(0, 1000) || ""
//         jobDescription = jobDescription?.slice(0, 1500) || ""

//         const prompt = `
// Generate ONLY valid JSON.

// DO NOT include markdown.
// DO NOT include explanations.
// DO NOT include extra text.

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

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}
// `

//         const response = await ai.models.generateContent({
//             model: "gemini-2.5-flash",
//             contents: prompt,
//             config: {
//                 responseMimeType: "application/json",
//                 responseSchema: zodToJsonSchema(interviewReportSchema),
//             }
//         })

//         return JSON.parse(response.text)

//     } catch (error) {

//         console.log("AI SERVICE ERROR:", error)

//         throw new Error(
//             error.message || "Failed to generate interview report"
//         )
//     }
// }

// module.exports = generateInterviewReport

// {"candidate_name": "Ankur Sharma", "experience_years": 3, "technical_skills": ["Node.js", "Express.js", "MongoDB", "JavaScript", "TypeScript", "REST APIs", "JWT", "Redis", "Docker", "Mongoose", "Socket.io", "React.js"], "match_score": 88, "strengths": ["Strong proficiency in Node.js and MongoDB query optimization including indexing and aggregation pipelines", "Proven experience in designing scalable RESTful APIs for over 15,000 active users", "Successful track record of migrating monolithic systems to modular service-based architectures", "Proactive in exploring emerging technologies like AI integration with Gemini API"], "weaknesses": ["Limited production-level experience with Docker and CI/CD pipelines", "Caching strategies (Redis) are currently at a basic level", "Lack of extensive experience in large-scale distributed systems"], "recommendation": "Highly Recommended", "detailed_assessment": "Ankur Sharma is a strong candidate for the Backend Developer role. He meets the 3-year experience requirement and demonstrates deep technical knowledge in the core technologies requested: Node.js, Express, and MongoDB. His experience at TechNova Solutions shows he can handle system performance and architectural improvements. While he is self-aware of his 'basic' proficiency in Docker and Redis, his strong foundation in backend logic, API security, and his recent project work suggest he has the aptitude to scale up quickly in those areas. His background in both frontend and backend provides a holistic view of web development that would benefit collaborative team environments."}

// {
//   candidateName: 'Ankur Sharma',
//   position: 'Backend Developer (Node.js)',
//   overallMatch: 'Strong',
//   summary: 'Ankur Sharma is a MERN Stack Developer with over 3 years of experience, primarily focused on backend development using Node.js and MongoDB. His background strongly aligns with the requirements of the Backend Developer position, demonstrating solid expertise in designing RESTful APIs, optimizing database queries, and implementing authentication mechanisms.',
//   strengths: [
//     '3+ years of professional backend development experience using Node.js and Express.js',
//     'Proven experience in MongoDB database optimization using indexing and aggregation pipelines',
//     'Built robust authentication and authorization systems utilizing JWT and role-based access',
//     'Hands-on project experience with modern AI integrations and real-time event-driven architectures using Socket.io'
//   ],
//   areasForImprovement: [
//     'Redis and Docker knowledge is currently basic and lacks extensive production usage',
//     'Familiarity with CI/CD workflows is limited and needs further development'
//   ],
//   recommendation: 'Hire'
// }
