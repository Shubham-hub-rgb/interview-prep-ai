const mongoose = require("mongoose");

const technicalQuestions = new mongoose.Schema({
    questions: {
        type: String,
        required: [true, "Technical question is required"],
    },
    intention: {
        type: String,
        required: [true, "Intention is required"],
    },
    answer: {
        type: String,
        required: [true, "Answer is required"],
    }
},{ id:false });

const behavioralQuestions = new mongoose.Schema({
    questions: {
        type: String,
        required: [true, "Technical question is required"],
    },
    intention: {
        type: String,
        required: [true, "Intention is required"],
    },
    answer: {
        type: String,
        required: [true, "Answer is required"],
    }
}, { id:false });

const skillGaps = new mongoose.Schema({
    skills: {
        type: String,
        required: [true, "Skills is required"],
    },
    serverity: {
        type: String,
        enum: [ "low", "medium", "high" ],
        required: [true, "Severity is required"],
    }
},{ id:false });

const preparationPlan = new mongoose.Schema({
    day: {
        type: number,
        required: [true, "Day is required"]
    },
    focus: {
        type: String,
        required: [true, "focus is required"],
    },
    tasks: [{
        type: String,
        required: [true, "Focus is required"],
    }]
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, "Job description is required"],
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions: [ technicalQuestions ],
    behavioralQuestions: [ behavioralQuestions ],
    skillGaps: [ skillGaps ],
    preparationPlan: [ preparationPlan ],

}, {timestamps: true});

const interviewReportModel = mongoose.model("interviewReport", interviewReportSchema);

module.exports = interviewReportModel;