const pdfParse = require("pdf-parse");
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service.js");
const interviewReportModel = require("../models/interviewReport.model.js");

/**
 * @name generateInterviewReportController
 * @description generates an interview report based on resume, selfDescription and jobDescription
 * @access Private 
*/

const generateInterviewReportController = async (req, res) => {

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const { selfDescription, jobDescription } = req.body

    const interviewReportGeneratedByAI = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    if (!interviewReportGeneratedByAI.technicalQuestions 
        || interviewReportGeneratedByAI.technicalQuestions.length === 0) {
        console.error("AI returned empty data fields.");
    }

    if (interviewReportGeneratedByAI.skillGaps) {
        interviewReportGeneratedByAI.skillGaps = interviewReportGeneratedByAI.skillGaps.map(gap => ({
            ...gap,
            severity: gap.severity.toLowerCase() 
        }));
    }

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportGeneratedByAI
    })

    res.status(201).json({ 
        message: "Interview report generated successfully.",
        interviewReport
    })
}

/**
 * @name deleteInterviewReportController
 * @description delete an interview report based on interviewId
 * @access Private 
*/

const deleteInterviewReportController = async (req, res) => {
    try {
        const { interviewId } = req.params;
        const userId = req.user.id; 
        
        const interviewReport = await interviewReportModel.findOneAndDelete({ 
            _id: interviewId, 
            user: userId 
        });

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found or unauthorized."
            });
        }

        return res.status(200).json({
            message: "Interview report deleted successfully."
        });
        
    } catch (err) {
        console.error("Delete Error:", err);
        return res.status(500).json({
            message: "Internal server error."
        });
    }
};

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}

/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = {
    generateInterviewReportController,
    deleteInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}