const {Router} = require("express");
const authMiddleware = require("../middleware/auth.middleware.js");
const interviewController = require("../controllers/interview.controller.js");
const upload = require("../middleware/file.middleware.js");

const interviewRouter = Router();

/**
 * @route POST /api/interview
 * @description generate new interview report on the basis of the user self description, resume pdf and job description  
 * @access Private
*/
interviewRouter.post("/", 
    authMiddleware.authUser, 
    upload.single("resume"), 
    interviewController.generateInterviewReportController
)

/**
 * @route DELETE /api/interview/:interviewId
 * @description delete interview report on the basis interviewId
 * @access Private
*/
interviewRouter.delete("/report/:interviewId", 
    authMiddleware.authUser, 
    interviewController.deleteInterviewReportController
)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", 
    authMiddleware.authUser, 
    interviewController.getInterviewReportByIdController
)

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/", 
    authMiddleware.authUser, 
    interviewController.getAllInterviewReportsController
)

/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", 
    authMiddleware.authUser,  
    interviewController.generateResumePdfController
)

module.exports = interviewRouter;