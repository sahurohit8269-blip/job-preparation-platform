const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z.number(),
  technicalQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    })
  ),
  behavioralQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    })
  ),
  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    })
  ),
  preparationPlan: z.array(
    z.object({
      day: z.number(),
      focus: z.string(),
      tasks: z.array(z.string()),
    })
  ),
  title: z.string(),
});

const interviewReportJsonSchema = {
  type: "OBJECT",
  properties: {
    matchScore: {
      type: "NUMBER",
    },
    technicalQuestions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          question: { type: "STRING" },
          intention: { type: "STRING" },
          answer: { type: "STRING" },
        },
        required: ["question", "intention", "answer"],
      },
    },
    behavioralQuestions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          question: { type: "STRING" },
          intention: { type: "STRING" },
          answer: { type: "STRING" },
        },
        required: ["question", "intention", "answer"],
      },
    },
    skillGaps: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          skill: { type: "STRING" },
          severity: {
            type: "STRING",
            enum: ["low", "medium", "high"],
          },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlan: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          day: { type: "NUMBER" },
          focus: { type: "STRING" },
          tasks: {
            type: "ARRAY",
            items: { type: "STRING" },
          },
        },
        required: ["day", "focus", "tasks"],
      },
    },
    title: {
      type: "STRING",
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
    "title",
  ],
};

async function generateInterviewReport({resume,selfDescription,jobDescription,}) {
  const prompt = `
        You are an expert technical interviewer.
        Generate an interview preparation report using ONLY
        the following required JSON structure.

        Rules:
        - Return only data matching the supplied schema.
        - Do not create alternative fields.
        - matchScore must be a number between 0 and 100.
        - Generate relevant technical and behavioral questions.
        - Every question must contain question, intention and answer.
        - skillGaps severity must be low, medium or high.
        - preparationPlan must contain day, focus and tasks.
        - title must describe the target job.
        - Base the report on the candidate's actual details.
        - Do not invent experience not present in the resume.

    RESUME:
       ${resume}

    SELF DESCRIPTION:
       ${selfDescription}

    JOB DESCRIPTION:
       ${jobDescription}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: interviewReportJsonSchema,
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response");
  }

  const parsedResponse = JSON.parse(response.text);

  // Validate actual output against the Zod schema.
  const validatedReport = interviewReportSchema.parse(parsedResponse);

  console.log(JSON.stringify(validatedReport, null, 2));

  return validatedReport;
}



module.exports = generateInterviewReport;