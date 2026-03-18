const { GoogleGenerativeAI, SchemaType } = require("@google/generative-ai");
const { z } = require("zod")
const puppeteer = require("puppeteer");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENAI_API_KEY);

// Define the schema using native SchemaType
const schema = {
    description: "Interview report schema",
    type: SchemaType.OBJECT,
    properties: {
        matchScore: {
            type: SchemaType.NUMBER,
            description: "A score between 0 and 100 indicating profile match",
        },
        technicalQuestions: {
            type: SchemaType.ARRAY,
            items: {
                    type: SchemaType.OBJECT,
                    properties: {
                    question: { type: SchemaType.STRING },
                    intention: { type: SchemaType.STRING },
                    answer: { type: SchemaType.STRING },
                },
                required: ["question", "intention", "answer"],
            },
        },
        behavioralQuestions: {
            type: SchemaType.ARRAY,
            items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        question: { type: SchemaType.STRING },
                        intention: { type: SchemaType.STRING },
                        answer: { type: SchemaType.STRING },
                    },
                required: ["question", "intention", "answer"],
            },
        },
        skillGaps: {
            type: SchemaType.ARRAY,
            items: {
                    type: SchemaType.OBJECT,
                    properties: {
                    skill: { type: SchemaType.STRING },
                    severity: {
                        type: SchemaType.STRING,
                        enum: ["low", "medium", "high"],
                        description: "The severity of the skill gap (must be lowercase)",
                    },
                },
                required: ["skill", "severity"],
            },
        },
        preparationPlan: {
            type: SchemaType.ARRAY,
            items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        day: { type: SchemaType.NUMBER },
                        focus: { type: SchemaType.STRING },
                        tasks: {
                            type: SchemaType.ARRAY,
                            items: { type: SchemaType.STRING },
                        },
                    },
                required: ["day", "focus", "tasks"],
            },
        },
        title: { 
            type: SchemaType.STRING, 
            description: "A concise title for the interview report, e.g., 'Full Stack Developer - TechNova Solutions'" 
        },
    },
    
    required: [
        "title",
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan",
    ],
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const model = genAI.getGenerativeModel({
        model: "gemini-3-flash-preview",
    });

    const prompt = `Analyze the candidate based on:
        Resume: ${resume}
        Self-Description: ${selfDescription}
        Job Description: ${jobDescription}
        
        Generate a comprehensive interview preparation report.`;

    const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
        },
    });

    return JSON.parse(result.response.text());
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }

    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite",
    });

    const resumePdfSchema = {
        type: SchemaType.OBJECT,
        properties: {
            html: { 
                type: SchemaType.STRING, 
                description: "The full HTML string of the professional resume" 
            }
        },
        required: ["html"]
    };

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    // const response = await models.generateContent({
    //     model: "gemini-3-flash-preview",
    //     contents: prompt,
    //     config: {
    //         responseMimeType: "application/json",
    //         responseSchema: zodToJsonSchema(resumePdfSchema),
    //     }
    // })

    const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: resumePdfSchema,
        },
    });

    const jsonContent = JSON.parse(result.response.text());

    // const jsonContent = JSON.parse(result.response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}

module.exports = { generateInterviewReport, generatePdfFromHtml, generateResumePdf };