require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")
// const { resume, selfDescription, jobDescription} = require("./src/services/temp")
// const generateInterviewReport = require("./src/services/ai.service")

connectToDB()


// generateInterviewReport({
//     resume,
//     selfDescription,
//     jobDescription
// })


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})

// require("dotenv").config();

// const app = require("./src/app");
// const connectToDB = require("./src/config/database");

// const {
//     resume,
//     selfDescription,
//     jobDescription
// } = require("./src/services/temp");

// const generateInterviewReport = require("./src/services/ai.service");

// // Generate interview report
// async function main() {
//     try {
//         // Connect to MongoDB
//         await connectToDB();
//         console.log("Database connected successfully");

//         // Generate structured interview report using Gemini AI
//         const report = await generateInterviewReport({
//             resume,
//             selfDescription,
//             jobDescription
//         });

//         // Display the validated report
//         console.log("Interview report generated successfully:");
//         console.log(JSON.stringify(report, null, 2));

//     } catch (error) {
//         console.error("Error generating interview report:");

//         if (error.name === "ZodError") {
//             console.error("Schema validation failed:");
//             console.error(JSON.stringify(error.issues, null, 2));
//         } else {
//             console.error(error.message);
//         }
//     }
// }

// // Start server
// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

// // Run the AI report generation
// main();